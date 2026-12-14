
export type ComponentType =
  | "Arduino Uno"
  | "LED"
  | "Resistor"
  | "Push Button"
  | "DC Motor"
  | "Temperature Sensor"
  | "Potentiometer"
  | "Buzzer"
  | "Switch";

export type CircuitComponent = {
  id: number;
  type: ComponentType;
  x: number;
  y: number;
  value: string;
  mount?: {
    boardId: number;
    group: "top" | "bottom";
    row: number;
    col: number;
  };
};

export type Endpoint = {
  componentId?: number;
  terminalId?: string;
  breadboardId?: number;
  holeId?: string;
};

export type Wire = {
  id: number;
  from: Endpoint;
  to: Endpoint;
  color: string;
};

export type SimulationResult = {
  status: "success" | "error";
  message: string;
  voltage: number;
  resistance: number;
  current: number;
  details: string[];
};

type Edge = {
  from: string;
  to: string;
  kind: "wire" | "resistor" | "led" | "switch" | "load";
  component?: CircuitComponent;
  directed?: boolean;
};

type Branch = {
  path: Edge[];
  resistance: number;
  forwardVoltage: number;
  ledIds: number[];
  resistorIds: number[];
  current: number;
};

const ledVoltages: Record<string, number> = {
  Red: 2,
  Green: 2.2,
  Blue: 3,
  Yellow: 2.1,
  White: 3,
};

const terminalIds: Record<ComponentType, string[]> = {
  "Arduino Uno": ["5V", "GND", "3V3"],
  LED: ["A", "K"],
  Resistor: ["A", "B"],
  "Push Button": ["1", "2"],
  "DC Motor": ["positive", "negative"],
  "Temperature Sensor": ["VCC", "GND", "OUT"],
  Potentiometer: ["GND", "WIPER", "VCC"],
  Buzzer: ["positive", "negative"],
  Switch: ["1", "2"],
};

function parseResistance(value: string): number {
  const normalized = value.toLowerCase().replace(/\s/g, "").replace(",", ".");
  const match = normalized.match(/[\d.]+/);

  if (!match) return 220;

  const number = Number(match[0]);

  if (!Number.isFinite(number) || number <= 0) return 220;

  if (normalized.includes("k")) return number * 1000;
  if (normalized.includes("m")) return number * 1000000;

  return number;
}

function endpointKey(
  endpoint: Endpoint,
  components: CircuitComponent[]
): string {
  if (endpoint.componentId !== undefined) {
    const component = components.find(
      (item) => item.id === endpoint.componentId
    );

    if (component?.mount && endpoint.terminalId) {
      const offset = terminalIds[component.type].indexOf(
        endpoint.terminalId
      );

      if (offset >= 0) {
        return `board:${component.mount.boardId}:${component.mount.group}:${component.mount.row}:${component.mount.col + offset}`;
      }
    }

    return `component:${endpoint.componentId}:${endpoint.terminalId}`;
  }

  if (endpoint.breadboardId !== undefined && endpoint.holeId) {
    const [section, row, column] = endpoint.holeId.split(":");

    if (section === "top" || section === "bottom") {
      return `board:${endpoint.breadboardId}:${section}:${column}`;
    }

    if (section === "rail-positive" || section === "rail-negative") {
      return `board:${endpoint.breadboardId}:${section}`;
    }

    return `board:${endpoint.breadboardId}:${endpoint.holeId}`;
  }

  return "invalid";
}

function isClosed(component: CircuitComponent): boolean {
  const value = component.value.toLowerCase();

  if (component.type === "Switch") {
    return value.includes("closed") || value.includes("on");
  }

  if (component.type === "Push Button") {
    return value.includes("pressed") || value.includes("closed");
  }

  return false;
}

function buildEdges(
  components: CircuitComponent[],
  wires: Wire[]
): Edge[] {
  const edges: Edge[] = [];

  for (const wire of wires) {
    const from = endpointKey(wire.from, components);
    const to = endpointKey(wire.to, components);

    if (from === "invalid" || to === "invalid") continue;

    edges.push({
      from,
      to,
      kind: "wire",
    });
  }

  function addBidirectional(
    component: CircuitComponent,
    first: string,
    second: string,
    kind: Edge["kind"]
  ) {
    const a = endpointKey(
      { componentId: component.id, terminalId: first },
      components
    );

    const b = endpointKey(
      { componentId: component.id, terminalId: second },
      components
    );

    edges.push({ from: a, to: b, kind, component });
    edges.push({ from: b, to: a, kind, component });
  }

  for (const component of components) {
    switch (component.type) {
      case "Resistor":
        addBidirectional(component, "A", "B", "resistor");
        break;

      case "LED": {
        const a = endpointKey(
          { componentId: component.id, terminalId: "A" },
          components
        );

        const k = endpointKey(
          { componentId: component.id, terminalId: "K" },
          components
        );

        edges.push({
          from: a,
          to: k,
          kind: "led",
          component,
          directed: true,
        });
        break;
      }

      case "Switch":
      case "Push Button":
        if (isClosed(component)) {
          addBidirectional(component, "1", "2", "switch");
        }
        break;

      case "DC Motor":
      case "Buzzer":
        addBidirectional(
          component,
          "positive",
          "negative",
          "load"
        );
        break;

      default:
        break;
    }
  }

  return edges;
}

function findPaths(
  edges: Edge[],
  source: string,
  ground: string,
  respectDirection = true
): Edge[][] {
  const results: Edge[][] = [];

  function search(
    current: string,
    visited: Set<string>,
    path: Edge[]
  ) {
    if (current === ground) {
      results.push(path);
      return;
    }

    for (const edge of edges) {
      let next: string | null = null;

      if (edge.from === current) {
        next = edge.to;
      } else if (
        edge.to === current &&
        (!respectDirection || !edge.directed)
      ) {
        next = edge.from;
      }

      if (!next || visited.has(next)) continue;

      const nextVisited = new Set(visited);
      nextVisited.add(next);

      search(next, nextVisited, [...path, edge]);
    }
  }

  search(source, new Set([source]), []);

  return results;
}

function createBranch(path: Edge[]): Branch | null {
  const resistors = path
    .filter((edge) => edge.kind === "resistor")
    .map((edge) => edge.component)
    .filter(
      (component): component is CircuitComponent =>
        component !== undefined
    );

  const leds = path
    .filter((edge) => edge.kind === "led")
    .map((edge) => edge.component)
    .filter(
      (component): component is CircuitComponent =>
        component !== undefined
    );

  const resistance = resistors.reduce(
    (total, resistor) => total + parseResistance(resistor.value),
    0
  );

  const forwardVoltage = leds.reduce(
    (total, led) => total + (ledVoltages[led.value] ?? 2),
    0
  );

  if (leds.length === 0 || resistance <= 0 || forwardVoltage >= 5) {
    return null;
  }

  const current =
    ((5 - forwardVoltage) / resistance) * 1000;

  return {
    path,
    resistance,
    forwardVoltage,
    ledIds: leds.map((led) => led.id),
    resistorIds: resistors.map((resistor) => resistor.id),
    current,
  };
}

export function simulateCircuit(
  components: CircuitComponent[],
  wires: Wire[]
): SimulationResult {
  const error = (message: string): SimulationResult => ({
    status: "error",
    message,
    voltage: 0,
    resistance: 0,
    current: 0,
    details: [],
  });

  const arduinos = components.filter(
    (component) => component.type === "Arduino Uno"
  );

  if (arduinos.length === 0) {
    return error("Add at least one Arduino Uno to the circuit.");
  }

  const edges = buildEdges(components, wires);

  const allBranches: Branch[] = [];
  const activeLoads = new Set<string>();
  let foundPhysicalPath = false;
  let foundOutputPath = false;

  for (const arduino of arduinos) {
    const source = endpointKey(
      { componentId: arduino.id, terminalId: "5V" },
      components
    );

    const ground = endpointKey(
      { componentId: arduino.id, terminalId: "GND" },
      components
    );

    const paths = findPaths(edges, source, ground, true);

    if (paths.length === 0) {
      const physicalPaths = findPaths(
        edges,
        source,
        ground,
        false
      );

      if (physicalPaths.length > 0) {
        foundPhysicalPath = true;
      }

      continue;
    }

    for (const path of paths) {
      const hasLED = path.some((edge) => edge.kind === "led");
      const hasLoad = path.some((edge) => edge.kind === "load");

      if (!hasLED && !hasLoad) continue;

      foundOutputPath = true;

      if (hasLED) {
        const branch = createBranch(path);

        if (branch) {
          allBranches.push(branch);
        }
      }

      if (hasLoad) {
        for (const edge of path) {
          if (edge.kind === "load" && edge.component) {
            activeLoads.add(
              `${edge.component.type}:${edge.component.id}`
            );
          }
        }
      }
    }
  }

  if (allBranches.length === 0 && activeLoads.size === 0) {
    if (foundPhysicalPath) {
      return error(
        "LED polarity is reversed or a switch/button is open. Check the component connections."
      );
    }

    if (foundOutputPath) {
      return error(
        "Add a suitable current-limiting resistor to each LED branch."
      );
    }

    return error(
      "No complete circuit found. Check the connections from 5V through the components to GND."
    );
  }

  // Remove duplicate paths that contain the same LEDs and resistors.
  const uniqueBranches = new Map<string, Branch>();

  for (const branch of allBranches) {
    const key = [
      ...branch.ledIds.slice().sort((a, b) => a - b),
      "|",
      ...branch.resistorIds.slice().sort((a, b) => a - b),
    ].join(",");

    if (!uniqueBranches.has(key)) {
      uniqueBranches.set(key, branch);
    }
  }

  const branches = [...uniqueBranches.values()];

  if (branches.length > 0) {
    const activeLedIds = new Set<number>();
    const activeResistorIds = new Set<number>();

    for (const branch of branches) {
      if (branch.current <= 0) continue;

      if (branch.current > 30) {
        return error(
          `LED current is ${branch.current.toFixed(2)} mA. Increase the resistance to protect the LED.`
        );
      }

      branch.ledIds.forEach((id) => activeLedIds.add(id));
      branch.resistorIds.forEach((id) => activeResistorIds.add(id));
    }

    if (activeLedIds.size === 0) {
      return error("Insufficient voltage to turn on the LEDs.");
    }

    const totalCurrent = branches.reduce(
      (total, branch) =>
        branch.current > 0 && branch.current <= 30
          ? total + branch.current
          : total,
      0
    );

    const equivalentResistance =
      totalCurrent > 0
        ? (5 * 1000) / totalCurrent
        : 0;

    const loadNames = [...activeLoads].map((item) => {
      const [type] = item.split(":");
      return type;
    });

    return {
      status: "success",
      message: `${activeLedIds.size} LED(s) are ON. ${branches.length} valid LED branch(es) detected.`,
      voltage: 5,
      resistance: equivalentResistance,
      current: totalCurrent,
      details: [
        "Complete circuit paths detected.",
        `${arduinos.length} Arduino Uno source(s) available for analysis.`,
        `${activeLedIds.size} LED(s) have correct forward polarity.`,
        `${activeResistorIds.size} resistor(s) detected in active LED paths.`,
        `${branches.length} valid LED branch(es) detected.`,
        `Estimated combined LED current: ${totalCurrent.toFixed(2)} mA.`,
        ...(loadNames.length > 0
          ? [`Additional powered loads: ${loadNames.join(", ")}.`]
          : []),
      ],
    };
  }

  const loadNames = [...activeLoads].map((item) => {
    const [type] = item.split(":");
    return type;
  });

  return {
    status: "success",
    message: `${loadNames.join(" and ")} powered successfully.`,
    voltage: 5,
    resistance: 0,
    current: 0,
    details: [
      "Complete circuit path detected.",
      `${arduinos.length} Arduino Uno source(s) available for analysis.`,
      "Simplified educational load simulation.",
    ],
  };
}
