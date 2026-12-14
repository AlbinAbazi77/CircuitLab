
"use client";

import { useEffect, useRef, useState } from "react";
import "./editor.css";

type ComponentType =
  | "Arduino Uno"
  | "LED"
  | "Resistor"
  | "Push Button"
  | "DC Motor"
  | "Temperature Sensor"
  | "Potentiometer"
  | "Buzzer"
  | "Switch";

type CircuitComponent = {
  id: number;
  type: ComponentType;
  x: number;
  y: number;
  value: string;
  mount?: { boardId: number; group: "top" | "bottom"; row: number; col: number };
};

type Terminal = {
  id: string;
  label: string;
};

type Endpoint = {
  componentId?: number;
  terminalId?: string;
  breadboardId?: number;
  holeId?: string;
};

type Wire = {
  id: number;
  from: Endpoint;
  to: Endpoint;
  color: string;
};

type BreadboardSize = "mini" | "half" | "full";

type BreadboardInstance = {
  id: number;
  size: BreadboardSize;
  x: number;
  y: number;
};

const breadboardSizes: Record<
  BreadboardSize,
  { label: string; points: number; columns: number; width: number }
> = {
  mini: { label: "Mini", points: 170, columns: 17, width: 300 },
  half: { label: "Half-size", points: 400, columns: 30, width: 440 },
  full: { label: "Full-size", points: 830, columns: 63, width: 760 },
};

type SimulationResult = {
  status: "success" | "error";
  message: string;
  voltage: number;
  resistance: number;
  current: number;
  details: string[];
};

const library: {
  type: ComponentType;
  icon: string;
  category: string;
}[] = [
  { type: "Arduino Uno", icon: "▣", category: "Microcontroller" },
  { type: "LED", icon: "●", category: "Output" },
  { type: "Resistor", icon: "▱", category: "Passive" },
  { type: "Push Button", icon: "▤", category: "Input" },
  { type: "DC Motor", icon: "⚙", category: "Motor" },
  { type: "Temperature Sensor", icon: "♨", category: "Sensor" },
  { type: "Potentiometer", icon: "◉", category: "Passive" },
  { type: "Buzzer", icon: "◖", category: "Output" },
  { type: "Switch", icon: "⏻", category: "Input" },
];

const defaultValues: Record<ComponentType, string> = {
  "Arduino Uno": "ATmega328P",
  LED: "Red",
  Resistor: "220 Ω",
  "Push Button": "Normally Open",
  "DC Motor": "5V",
  "Temperature Sensor": "25 °C",
  Potentiometer: "10 kΩ",
  Buzzer: "5V",
  Switch: "Open",
};

const ledColorOptions = [
  { name: "Red", hex: "#ff3038", voltage: 2.0 },
  { name: "Green", hex: "#22c55e", voltage: 2.2 },
  { name: "Blue", hex: "#3b82f6", voltage: 3.0 },
  { name: "Yellow", hex: "#facc15", voltage: 2.1 },
  { name: "White", hex: "#f8fafc", voltage: 3.0 },
];

const terminalMap: Record<ComponentType, Terminal[]> = {
  "Arduino Uno": [
    { id: "5V", label: "5V" },
    { id: "GND", label: "GND" },
    { id: "D13", label: "D13" },
    { id: "D12", label: "D12" },
    { id: "3V3", label: "3.3V" },
  ],
  LED: [
    { id: "A", label: "+" },
    { id: "K", label: "−" },
  ],
  Resistor: [
    { id: "A", label: "A" },
    { id: "B", label: "B" },
  ],
  "Push Button": [
    { id: "1", label: "1" },
    { id: "2", label: "2" },
  ],
  "DC Motor": [
    { id: "positive", label: "+" },
    { id: "negative", label: "−" },
  ],
  "Temperature Sensor": [
    { id: "VCC", label: "VCC" },
    { id: "GND", label: "GND" },
    { id: "OUT", label: "OUT" },
  ],
  Potentiometer: [
    { id: "GND", label: "GND" },
    { id: "WIPER", label: "SIG" },
    { id: "VCC", label: "VCC" },
  ],
  Buzzer: [
    { id: "positive", label: "+" },
    { id: "negative", label: "−" },
  ],
  Switch: [
    { id: "1", label: "1" },
    { id: "2", label: "2" },
  ],
};

function renderComponentArt(type: ComponentType, value: string, active = false, compact = false) {
  const artWidth = compact ? 48 : 100;
  const artHeight = compact ? 40 : 82;
  if (type === "Potentiometer") {
    return (
      <svg viewBox="0 0 100 82" width={artWidth} height={artHeight} aria-label="Potentiometer component">
        <path d="M28 59 L28 78 M50 59 L50 78 M72 59 L72 78" stroke="#c7cdd4" strokeWidth="5" strokeLinecap="round" />
        <path d="M28 59 L28 69 M50 59 L50 69 M72 59 L72 69" stroke="#858d98" strokeWidth="2" />
        <rect x="17" y="12" width="66" height="51" rx="12" fill="#174f86" stroke="#0c3158" strokeWidth="3" />
        <circle cx="50" cy="35" r="20" fill="#286da8" stroke="#9bb8d1" strokeWidth="2" />
        <circle cx="50" cy="35" r="12" fill="#172b3d" stroke="#7e9db7" strokeWidth="2" />
        <path d="M50 35 L50 19" stroke="#e6edf4" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="35" r="3" fill="#dbe7f0" />
      </svg>
    );
  }
  if (type === "Buzzer") {
    return (
      <svg viewBox="0 0 100 82" width={artWidth} height={artHeight} aria-label="Buzzer component">
        <path d="M39 55 L34 78 M61 55 L66 78" stroke="#c7cdd4" strokeWidth="5" strokeLinecap="round" />
        <path d="M39 55 L34 78 M61 55 L66 78" stroke="#858d98" strokeWidth="2" />
        <ellipse cx="50" cy="49" rx="31" ry="10" fill="#111820" />
        <path d="M19 28 Q19 16 31 14 L69 14 Q81 16 81 28 L81 48 Q80 58 50 59 Q20 58 19 48 Z" fill="#252d36" stroke="#080d12" strokeWidth="3" />
        <ellipse cx="50" cy="28" rx="31" ry="14" fill="#303a45" stroke="#66717c" strokeWidth="2" />
        <circle cx="50" cy="28" r="9" fill="#10161c" stroke="#090d12" strokeWidth="2" />
        <circle cx="50" cy="28" r="3" fill="#59636d" />
        {active && <path d="M86 20 Q96 28 86 36 M91 13 Q106 28 91 43" fill="none" stroke="#35c995" strokeWidth="2.5" strokeLinecap="round" />}
      </svg>
    );
  }
  if (type === "Switch") {
    const closed = value.toLowerCase().includes("closed") || value.toLowerCase().includes("on");
    return (
      <svg viewBox="0 0 100 82" width={artWidth} height={artHeight} aria-label="Switch component">
        <path d="M25 55 L25 77 M75 55 L75 77" stroke="#c7cdd4" strokeWidth="5" strokeLinecap="round" />
        <rect x="12" y="18" width="76" height="43" rx="9" fill="#252d36" stroke="#090e13" strokeWidth="3" />
        <rect x="20" y="25" width="60" height="29" rx="5" fill="#101820" stroke="#56616c" strokeWidth="2" />
        <circle cx="25" cy="39" r="5" fill="#c5ccd3" stroke="#69737e" />
        <circle cx="75" cy="39" r="5" fill="#c5ccd3" stroke="#69737e" />
        <path d={closed ? "M25 39 L75 39" : "M25 39 L68 25"} stroke="#e0a84d" strokeWidth="6" strokeLinecap="round" />
        <circle cx={closed ? 75 : 68} cy={closed ? 39 : 25} r="4" fill="#f4c66e" />
      </svg>
    );
  }
  return <span>{library.find((component) => component.type === type)?.icon}</span>;
}

const wireColors = ["#ed555f", "#398cff", "#35c995", "#f2bd55"];

function getTerminalPosition(
  item: CircuitComponent,
  terminalId: string
) {
  const terminals = terminalMap[item.type];
  const index = terminals.findIndex(
    (terminal) => terminal.id === terminalId
  );

  return {
    x: item.x + 18 + index * 19,
    y: item.y + 86,
  };
}

function mountedEndpoint(item: CircuitComponent, terminalId: string): Endpoint | null {
  if (!item.mount) return null;
  const offset = terminalMap[item.type].findIndex((terminal) => terminal.id === terminalId);
  if (offset < 0) return null;
  return {
    breadboardId: item.mount.boardId,
    holeId: `${item.mount.group}:${item.mount.row}:${item.mount.col + offset}`,
  };
}

function endpointKey(endpoint: Endpoint, items: CircuitComponent[] = []) {
  if (endpoint.componentId !== undefined) {
    const item = items.find((candidate) => candidate.id === endpoint.componentId);
    if (item && endpoint.terminalId) {
      const mounted = mountedEndpoint(item, endpoint.terminalId);
      if (mounted) return endpointKey(mounted, items);
    }
    return `component:${endpoint.componentId}:${endpoint.terminalId}`;
  }

  const [section, , column] = (endpoint.holeId || "").split(":");
  if (section === "top" || section === "bottom") {
    // Five holes in the same numbered breadboard column are internally connected.
    return `breadboard:${endpoint.breadboardId}:${section}:${column}`;
  }
  if (section === "rail-positive" || section === "rail-negative") {
    // Each power rail is one continuous electrical strip in this simulator version.
    return `breadboard:${endpoint.breadboardId}:${section}`;
  }
  return `breadboard:${endpoint.breadboardId}:${endpoint.holeId}`;
}

function getEndpointPosition(
  endpoint: Endpoint,
  items: CircuitComponent[],
  breadboards: BreadboardInstance[]
) {
  if (endpoint.componentId !== undefined) {
    const item = items.find((candidate) => candidate.id === endpoint.componentId);
    if (item && endpoint.terminalId) {
      const mounted = mountedEndpoint(item, endpoint.terminalId);
      if (mounted) return getEndpointPosition(mounted, items, breadboards);
      return getTerminalPosition(item, endpoint.terminalId);
    }
  }

  const board = breadboards.find((candidate) => candidate.id === endpoint.breadboardId);
  if (!board || !endpoint.holeId) return { x: 0, y: 0 };

  const config = breadboardSizes[board.size];
  const [section, rowText, columnText] = endpoint.holeId.split(":");
  const column = Number(columnText || 0);
  const row = Number(rowText || 0);

  // Match the actual CSS grid: 24px horizontal board padding, 2px border,
  // and a 3px gap between each breadboard column.
  const columnGap = 3;
  const columnWidth =
    (config.width - columnGap * (config.columns - 1)) / config.columns;
  const x =
    board.x + 26 + column * (columnWidth + columnGap) + columnWidth / 2;

  // These offsets follow the rendered breadboard layout in editor.css:
  // header, red rail, five 15px rows with 7px gaps, center gap,
  // five lower rows, and the blue power rail.
  let y = board.y + 122.5;

  if (section === "top") y += row * 22;
  else if (section === "bottom") y += 147 + row * 22;
  else if (section === "rail-positive") y = board.y + 88;
  else if (section === "rail-negative") y = board.y + 388;

  return { x, y };
}

function simulateCircuit(
  items: CircuitComponent[],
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

  const arduinos = items.filter(
    (item) => item.type === "Arduino Uno"
  );

  const resistors = items.filter(
    (item) => item.type === "Resistor"
  );

  const leds = items.filter((item) => item.type === "LED");

  if (arduinos.length !== 1) {
    return error("Circuit must contain exactly one Arduino Uno.");
  }

  if (resistors.length !== 1) {
    return error("Add exactly one resistor to the circuit.");
  }

  if (leds.length !== 1) {
    return error("Add exactly one LED to the circuit.");
  }

  const arduino = arduinos[0];
  const resistor = resistors[0];
  const led = leds[0];

  const resistance = Number.parseFloat(
    resistor.value.replace(",", ".")
  );

  if (!Number.isFinite(resistance) || resistance <= 0) {
    return error("Enter a valid resistor value, for example 220 Ω.");
  }

  const start = endpointKey({ componentId: arduino.id, terminalId: "5V" }, items);
  const finish = endpointKey({ componentId: arduino.id, terminalId: "GND" }, items);

  type Edge = {
    to: string;
    kind: "wire" | "resistor" | "led";
  };

  const graph = new Map<string, Edge[]>();

  function addEdge(
    from: string,
    to: string,
    kind: Edge["kind"]
  ) {
    if (!graph.has(from)) {
      graph.set(from, []);
    }

    graph.get(from)!.push({ to, kind });
  }

  // Physical wires conduct in both directions.
  for (const wire of wires) {
    const from = endpointKey(wire.from, items);
    const to = endpointKey(wire.to, items);

    addEdge(from, to, "wire");
    addEdge(to, from, "wire");
  }

  // Resistor conducts in both directions.
  addEdge(endpointKey({ componentId: resistor.id, terminalId: "A" }, items), endpointKey({ componentId: resistor.id, terminalId: "B" }, items), "resistor");
  addEdge(endpointKey({ componentId: resistor.id, terminalId: "B" }, items), endpointKey({ componentId: resistor.id, terminalId: "A" }, items), "resistor");

  // LED conducts from anode (+) to cathode (-).
  addEdge(endpointKey({ componentId: led.id, terminalId: "A" }, items), endpointKey({ componentId: led.id, terminalId: "K" }, items), "led");

  type SearchState = {
    node: string;
    resistorCount: number;
    ledCount: number;
  };

  const queue: SearchState[] = [
    {
      node: start,
      resistorCount: 0,
      ledCount: 0,
    },
  ];

  const visited = new Set<string>();
  let circuitFound = false;

  while (queue.length > 0) {
    const current = queue.shift()!;

    const stateKey =
      `${current.node}|${current.resistorCount}|${current.ledCount}`;

    if (visited.has(stateKey)) continue;

    visited.add(stateKey);

    if (
      current.node === finish &&
      current.resistorCount === 1 &&
      current.ledCount === 1
    ) {
      circuitFound = true;
      break;
    }

    for (const edge of graph.get(current.node) || []) {
      const nextResistor =
        current.resistorCount +
        (edge.kind === "resistor" ? 1 : 0);

      const nextLed =
        current.ledCount + (edge.kind === "led" ? 1 : 0);

      if (nextResistor > 1 || nextLed > 1) continue;

      queue.push({
        node: edge.to,
        resistorCount: nextResistor,
        ledCount: nextLed,
      });
    }
  }

  if (!circuitFound) {
    // Check if any physical path exists without considering LED direction.
    const undirectedGraph = new Map<string, string[]>();

    for (const [node, edges] of graph) {
      for (const edge of edges) {
        if (!undirectedGraph.has(node)) {
          undirectedGraph.set(node, []);
        }

        if (!undirectedGraph.has(edge.to)) {
          undirectedGraph.set(edge.to, []);
        }

        undirectedGraph.get(node)!.push(edge.to);
        undirectedGraph.get(edge.to)!.push(node);
      }
    }

    const reverseQueue = [start];
    const visitedNodes = new Set<string>();
    let physicalPathExists = false;

    while (reverseQueue.length > 0) {
      const node = reverseQueue.shift()!;

      if (visitedNodes.has(node)) continue;

      visitedNodes.add(node);

      if (node === finish) {
        physicalPathExists = true;
        break;
      }

      for (const next of undirectedGraph.get(node) || []) {
        reverseQueue.push(next);
      }
    }

    if (physicalPathExists) {
      return error(
        "LED polarity is reversed or the circuit direction is incorrect."
      );
    }

    return error(
      "No complete circuit found. Check the wires from 5V through the resistor and LED to GND."
    );
  }

  // Simplified LED electrical model; forward voltage depends on LED color.
  const sourceVoltage = 5;
  const selectedLedColor =
    ledColorOptions.find((color) => color.name.toLowerCase() === led.value.toLowerCase()) ??
    ledColorOptions[0];
  const ledVoltage = selectedLedColor.voltage;
  const current =
    ((sourceVoltage - ledVoltage) / resistance) * 1000;

  return {
    status: "success",
    message: "Circuit completed successfully! LED is ON.",
    voltage: sourceVoltage,
    resistance,
    current,
    details: [
      "Arduino 5V connected.",
      "Resistor connected.",
      `${selectedLedColor.name} LED polarity is correct.`,
      "LED cathode connected to GND.",
    ],
  };
}

export default function EditorPage() {
  const workspaceRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const [renderedWirePositions, setRenderedWirePositions] = useState<Record<string, { x: number; y: number }>>({});

  const [items, setItems] = useState<CircuitComponent[]>([]);
  const [wires, setWires] = useState<Wire[]>([]);
  const [selectedWire, setSelectedWire] = useState<number | null>(null);
  const [breadboards, setBreadboards] = useState<BreadboardInstance[]>([]);
  const [breadboardSize, setBreadboardSize] = useState<BreadboardSize>("half");
  const [nextBreadboardId, setNextBreadboardId] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);

  const [nextId, setNextId] = useState(1);
  const [nextWireId, setNextWireId] = useState(1);

  const [projectName, setProjectName] =
    useState("My First Circuit");

  const [simulation, setSimulation] = useState(false);
  const [simulationResult, setSimulationResult] =
    useState<SimulationResult | null>(null);

  const [search, setSearch] = useState("");
  const [connectMode, setConnectMode] = useState(false);
  const [placingType, setPlacingType] = useState<ComponentType | null>(null);

  const [firstConnection, setFirstConnection] =
    useState<Endpoint | null>(null);

  const [wireColor, setWireColor] = useState(wireColors[0]);
  const [workspaceZoom, setWorkspaceZoom] = useState(1);

  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;

    const worldRect = world.getBoundingClientRect();
    const scale = workspaceZoom || 1;
    const nextPositions: Record<string, { x: number; y: number }> = {};

    const centerInWorld = (element: Element | null) => {
      if (!element) return null;
      const rect = element.getBoundingClientRect();
      return {
        x: (rect.left + rect.width / 2 - worldRect.left) / scale,
        y: (rect.top + rect.height / 2 - worldRect.top) / scale,
      };
    };

    const findTerminal = (componentId: number, terminalId: string) => {
      const nodes = world.querySelectorAll<HTMLElement>("[data-wire-component-id]");
      for (const node of Array.from(nodes)) {
        if (node.dataset.wireComponentId === String(componentId) && node.dataset.wireTerminalId === terminalId) return node;
      }
      return null;
    };

    const findHole = (boardId: number, holeId: string) => {
      const nodes = world.querySelectorAll<HTMLElement>("[data-wire-board-id]");
      for (const node of Array.from(nodes)) {
        if (node.dataset.wireBoardId === String(boardId) && node.dataset.wireHoleId === holeId) return node;
      }
      return null;
    };

    const keyFor = (endpoint: Endpoint) => endpoint.componentId !== undefined
      ? `component:${endpoint.componentId}:${endpoint.terminalId}`
      : `board:${endpoint.breadboardId}:${endpoint.holeId}`;

    for (const wire of wires) {
      const endpoints = [wire.from, wire.to];
      for (const endpoint of endpoints) {
        const key = keyFor(endpoint);
        if (nextPositions[key]) continue;
        const element = endpoint.componentId !== undefined
          ? findTerminal(endpoint.componentId, endpoint.terminalId || "")
          : findHole(endpoint.breadboardId || 0, endpoint.holeId || "");
        const position = centerInWorld(element);
        if (position) nextPositions[key] = position;
      }
    }

    setRenderedWirePositions(nextPositions);
  }, [items, wires, breadboards, workspaceZoom]);

  const selectedItem = items.find(
    (item) => item.id === selected
  );

  function addComponent(
    type: ComponentType,
    x = 220,
    y = 150
  ) {
    const newItem: CircuitComponent = {
      id: nextId,
      type,
      x,
      y,
      value: defaultValues[type],
    };

    setItems((current) => [...current, newItem]);
    setSelected(nextId);
    setNextId((current) => current + 1);
    setSimulationResult(null);
    setSimulation(false);
  }

  function addBreadboard(
    size: BreadboardSize,
    x?: number,
    y?: number
  ) {
    const config = breadboardSizes[size];
    const workspace = workspaceRef.current;
    const boardWidth = config.width;
    const boardHeight = size === "full" ? 350 : size === "half" ? 320 : 285;
    const centeredX = workspace
      ? Math.max(12, (workspace.clientWidth / workspaceZoom - boardWidth) / 2)
      : 40;
    const centeredY = workspace
      ? Math.max(12, (workspace.clientHeight / workspaceZoom - boardHeight) / 2)
      : 40;

    const newBreadboard: BreadboardInstance = {
      id: nextBreadboardId,
      size,
      x: x ?? centeredX,
      y: y ?? centeredY,
    };

    setBreadboards((current) => [...current, newBreadboard]);
    setNextBreadboardId((current) => current + 1);
  }

  function handleDrop(
    event: React.DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();

    const raw = event.dataTransfer.getData("component");

    if (!raw || !workspaceRef.current) return;

    const bounds =
      workspaceRef.current.getBoundingClientRect();

    const scrollLeft = workspaceRef.current.scrollLeft / workspaceZoom;
    const scrollTop = workspaceRef.current.scrollTop / workspaceZoom;
    const pointerX = (event.clientX - bounds.left) / workspaceZoom + scrollLeft;
    const pointerY = (event.clientY - bounds.top) / workspaceZoom + scrollTop;

    if (raw.startsWith("existing-breadboard:")) {
      const id = Number(raw.split(":")[1]);
      const grabX = Number(event.dataTransfer.getData("breadboard-grab-x")) || 0;
      const grabY = Number(event.dataTransfer.getData("breadboard-grab-y")) || 0;
      const x = pointerX - grabX / workspaceZoom;
      const y = pointerY - grabY / workspaceZoom;
      const worldWidth = Math.max(workspaceRef.current.clientWidth, workspaceRef.current.scrollWidth) / workspaceZoom;
      const worldHeight = Math.max(workspaceRef.current.clientHeight, workspaceRef.current.scrollHeight) / workspaceZoom;

      setBreadboards((current) =>
        current.map((board) =>
          board.id === id
            ? {
                ...board,
                x: Math.max(8, Math.min(x, worldWidth - breadboardSizes[board.size].width - 8)),
                y: Math.max(8, Math.min(y, worldHeight - 150 - 8)),
              }
            : board
        )
      );
      return;
    }

    const x = Math.max(10, pointerX - 45);
    const y = Math.max(10, pointerY - 40);

    if (raw.startsWith("breadboard:")) {
      const size = raw.split(":")[1] as BreadboardSize;
      if (size in breadboardSizes) addBreadboard(size, x, y);
      return;
    }

    if (raw.startsWith("existing:")) {
      const id = Number(raw.split(":")[1]);

      setItems((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                x: Math.min(x, bounds.width - 120),
                y: Math.min(y, bounds.height - 110),
              }
            : item
        )
      );

      setSelected(id);
      return;
    }

    addComponent(raw as ComponentType, x, y);
  }

  function connectEndpoints(currentEndpoint: Endpoint) {
    if (firstConnection === null) {
      setFirstConnection(currentEndpoint);
      if (currentEndpoint.componentId !== undefined) {
        setSelected(currentEndpoint.componentId);
      }
      return;
    }

    const firstKey = endpointKey(firstConnection, items);
    const currentKey = endpointKey(currentEndpoint, items);

    if (firstKey === currentKey) {
      setFirstConnection(null);
      return;
    }

    const alreadyConnected = wires.some(
      (wire) =>
        (endpointKey(wire.from, items) === firstKey && endpointKey(wire.to, items) === currentKey) ||
        (endpointKey(wire.to, items) === firstKey && endpointKey(wire.from, items) === currentKey)
    );

    if (alreadyConnected) {
      alert("These points are already connected.");
      setFirstConnection(null);
      return;
    }

    const newWire: Wire = {
      id: nextWireId,
      from: firstConnection,
      to: currentEndpoint,
      color: wireColor,
    };

    setWires((current) => [...current, newWire]);
    setSelectedWire(null);
    setNextWireId((current) => current + 1);
    setFirstConnection(null);
    if (currentEndpoint.componentId !== undefined) {
      setSelected(currentEndpoint.componentId);
    }
    setSimulationResult(null);
    setSimulation(false);
  }

  function connectTerminals(componentId: number, terminalId: string) {
    connectEndpoints({ componentId, terminalId });
  }

  function placeComponentOnBreadboard(boardId: number, holeId: string) {
    if (!placingType) return;
    const [group, rowText, colText] = holeId.split(":");
    const board = breadboards.find((candidate) => candidate.id === boardId);
    if (!board || (group !== "top" && group !== "bottom")) return;
    const row = Number(rowText);
    const col = Number(colText);
    const config = breadboardSizes[board.size];
    const pinCount = terminalMap[placingType].length;
    if (!Number.isInteger(col) || col < 0 || col + pinCount - 1 >= config.columns) {
      alert(`Choose a hole with ${pinCount} neighboring columns available to the right.`);
      return;
    }
    const firstHole = getEndpointPosition({ breadboardId: boardId, holeId }, items, breadboards);
    const newItem: CircuitComponent = {
      id: nextId,
      type: placingType,
      x: firstHole.x - 18,
      y: firstHole.y - 86,
      value: defaultValues[placingType],
      mount: { boardId, group, row, col },
    };
    setItems((current) => [...current, newItem]);
    setSelected(nextId);
    setNextId((current) => current + 1);
    setPlacingType(null);
    setSimulationResult(null);
    setSimulation(false);
  }

  function connectBreadboardHole(boardId: number, holeId: string) {
    if (placingType) {
      placeComponentOnBreadboard(boardId, holeId);
      return;
    }
    if (!connectMode) return;
    connectEndpoints({ breadboardId: boardId, holeId });
  }

  function updateValue(value: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === selected
          ? { ...item, value }
          : item
      )
    );

    setSimulationResult(null);
    setSimulation(false);
  }

  function deleteSelected() {
    if (selected === null) return;

    setItems((current) =>
      current.filter((item) => item.id !== selected)
    );

    setWires((current) =>
      current.filter(
        (wire) =>
          wire.from.componentId !== selected &&
          wire.to.componentId !== selected
      )
    );

    setSelected(null);
    setSelectedWire(null);
    setFirstConnection(null);
    setSimulationResult(null);
    setSimulation(false);
  }

  function deleteSelectedWire() {
    if (selectedWire === null) return;
    setWires((current) => current.filter((wire) => wire.id !== selectedWire));
    setSelectedWire(null);
    setSimulationResult(null);
    setSimulation(false);
  }

  function saveProject() {
    localStorage.setItem(
      "circuitlab-project-v2",
      JSON.stringify({
        projectName,
        items,
        wires,
        breadboards,
      })
    );

    alert("Project saved successfully!");
  }

  function loadProject() {
    const saved = localStorage.getItem(
      "circuitlab-project-v2"
    );

    if (!saved) {
      alert("No project saved in the new format.");
      return;
    }

    try {
      const data = JSON.parse(saved);

      const savedItems: CircuitComponent[] =
        data.items || [];

      const savedWires: Wire[] =
        data.wires || [];

      const savedBreadboards: BreadboardInstance[] =
        data.breadboards || [];

      setProjectName(
        data.projectName || "My First Circuit"
      );

      setItems(savedItems);
      setWires(savedWires);
      setBreadboards(savedBreadboards);
      setNextBreadboardId(
        Math.max(0, ...savedBreadboards.map((board) => board.id)) + 1
      );

      setNextId(
        Math.max(
          0,
          ...savedItems.map((item) => item.id)
        ) + 1
      );

      setNextWireId(
        Math.max(
          0,
          ...savedWires.map((wire) => wire.id)
        ) + 1
      );

      setSelected(null);
      setSelectedWire(null);
      setFirstConnection(null);
      setConnectMode(false);
      setPlacingType(null);
      setSimulation(false);
      setSimulationResult(null);
    } catch {
      alert("Could not load this project.");
    }
  }

  function clearWorkspace() {
    setItems([]);
    setWires([]);
    setSelectedWire(null);
    setBreadboards([]);
    setNextBreadboardId(1);
    setSelected(null);
    setFirstConnection(null);
    setConnectMode(false);
    setPlacingType(null);
    setSimulation(false);
    setSimulationResult(null);
  }

  function runSimulation() {
    const result = simulateCircuit(items, wires);

    setSimulationResult(result);
    setSimulation(result.status === "success");
  }

  const filteredLibrary = library.filter((item) =>
    item.type.toLowerCase().includes(search.toLowerCase())
  );

  // Keep the SVG drawing surface in the same coordinate system as the workspace.
  // The old 100% height depended on a parent with a definite height, but the
  // workspace world is mostly absolutely positioned and may collapse vertically.
  const wireLayerWidth = Math.max(
    1600,
    ...breadboards.map((board) => board.x + breadboardSizes[board.size].width + 160),
    ...items.map((item) => item.x + 220)
  );
  const wireLayerHeight = Math.max(
    900,
    ...breadboards.map((board) => board.y + 420),
    ...items.map((item) => item.y + 220)
  );

  return (
    <main className="editor-page">
      <header className="editor-header">
        <a href="/" className="brand" aria-label="CircuitLab home">
          <span className="brand-symbol">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M13 10H27V16H21V24H27V30H13V24H19V16H13V10Z" />
              <path d="M7 13V27M33 13V27M7 20H13M27 20H33" />
              <circle cx="7" cy="10" r="2" />
              <circle cx="7" cy="30" r="2" />
              <circle cx="33" cy="10" r="2" />
              <circle cx="33" cy="30" r="2" />
            </svg>
          </span>
          <span className="brand-name">
            Circuit<span>Lab</span>
          </span>
        </a>

        <div className="editor-project-name">
          <input
            value={projectName}
            onChange={(event) =>
              setProjectName(event.target.value)
            }
            aria-label="Project name"
          />
          <small>Electronic Design Workspace</small>
        </div>

        <div className="editor-header-actions">
          <button
            className="editor-secondary-btn"
            onClick={loadProject}
          >
            Open
          </button>

          <button
            className="editor-secondary-btn"
            onClick={saveProject}
          >
            Save
          </button>

        </div>
      </header>

      <div className="editor-toolbar">
        <span>PROJECT / WORKSPACE</span>

        <div>
          <span className="connection-status">
            <i />
            {simulation
              ? "Simulation running"
              : "Ready to build"}
          </span>

          <a href="/">← Back to Home</a>
        </div>
      </div>

      <section className="editor-layout">
        <aside className="editor-sidebar">
          <div className="sidebar-heading">
            <h2>Components</h2>
            <span>{library.length}</span>
          </div>

          <div className="component-search">
            <span>⌕</span>

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search components..."
            />
          </div>

          <p className="library-label">
            COMPONENT LIBRARY
          </p>

          <div className="library-list">
            {filteredLibrary.map((component) => (
              <div
                key={component.type}
                className="library-component"
                draggable
                onDragStart={(event) =>
                  event.dataTransfer.setData(
                    "component",
                    component.type
                  )
                }
                onClick={() => {
                  if (component.type !== "Arduino Uno" && breadboards.length > 0) {
                    setConnectMode(false);
                    setFirstConnection(null);
                    setPlacingType(component.type);
                  } else {
                    addComponent(component.type);
                  }
                }}
              >
                <div
                  className={`library-icon icon-${component.type.replaceAll(" ", "-")}`}
                >
                  {component.type === "Potentiometer" || component.type === "Buzzer" || component.type === "Switch"
                    ? renderComponentArt(component.type, defaultValues[component.type], false, true)
                    : component.icon}
                </div>

                <div className="library-info">
                  <strong>{component.type}</strong>
                  <small>{component.category}</small>
                </div>

                <span className="library-add">+</span>
              </div>
            ))}
          </div>

          <div className="sidebar-tip">
            <span>✦</span>

            <div>
              <strong>Quick tip</strong>
              <p>
                Click a component when a breadboard is present, then click a row of neighboring holes to mount it. Arduino can be dragged into the workspace.
              </p>
            </div>
          </div>
        </aside>

        <section className="workspace-section">
          <div className="workspace-toolbar">
            <div>
              <strong>Design Workspace</strong>

              <small>
                {placingType
                  ? `Placement mode: click a breadboard hole to place the ${placingType}.`
                  : connectMode
                    ? firstConnection
                      ? "First point selected. Choose the second point."
                      : "Select a component pin or breadboard hole."
                    : "Place components and connect their terminals."}
              </small>
            </div>

            <div className="workspace-tools">
              <div className="workspace-zoom-controls" aria-label="Workspace zoom controls">
                <button
                  type="button"
                  onClick={() => setWorkspaceZoom((current) => Math.max(0.5, Math.round((current - 0.1) * 10) / 10))}
                  disabled={workspaceZoom <= 0.5}
                  title="Zoom out"
                  aria-label="Zoom out"
                >−</button>
                <span>{Math.round(workspaceZoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => setWorkspaceZoom((current) => Math.min(1.8, Math.round((current + 0.1) * 10) / 10))}
                  disabled={workspaceZoom >= 1.8}
                  title="Zoom in"
                  aria-label="Zoom in"
                >+</button>
                <button
                  type="button"
                  onClick={() => { setWorkspaceZoom(1); if (workspaceRef.current) { workspaceRef.current.scrollTo({ left: 0, top: 0 }); } }}
                  title="Reset zoom"
                >Reset</button>
              </div>
              <select
                className="breadboard-size-select"
                value={breadboardSize}
                onChange={(event) =>
                  setBreadboardSize(event.target.value as BreadboardSize)
                }
                aria-label="Breadboard size"
              >
                <option value="mini">Mini - 170 points</option>
                <option value="half">Half-size - 400 points</option>
                <option value="full">Full-size - 830 points</option>
              </select>

              <button onClick={() => addBreadboard(breadboardSize)}>
                + Add Breadboard
              </button>

              <button
                className={
                  connectMode ? "connect-active" : ""
                }
                onClick={() => {
                  setConnectMode((current) => !current);
                  setFirstConnection(null);
                }}
              >
                {connectMode
                  ? "✕ Cancel Wiring"
                  : "⌁ Connect Pins"}
              </button>

              <button
                onClick={() => {
                  setWires((current) => current.slice(0, -1));
                  setSelectedWire(null);
                  setSimulationResult(null);
                  setSimulation(false);
                }}
                disabled={wires.length === 0}
              >
                Undo Wire
              </button>

              <button onClick={clearWorkspace}>
                Clear workspace
              </button>
            </div>
          </div>

          <div
            className={`workspace-canvas ${
              connectMode ? "wiring-mode" : ""
            }`}
            ref={workspaceRef}
            onDragOver={(event) =>
              event.preventDefault()
            }
            onDrop={handleDrop}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelected(null);
                setFirstConnection(null);
              }
            }}
          >
            <div className="canvas-grid" />
            <div className="workspace-world" ref={worldRef} style={{ zoom: workspaceZoom }}>
            <svg
              className="wire-layer"
              width={wireLayerWidth}
              height={wireLayerHeight}
              viewBox={`0 0 ${wireLayerWidth} ${wireLayerHeight}`}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                display: "block",
                width: `${wireLayerWidth}px`,
                height: `${wireLayerHeight}px`,
                overflow: "visible",
                zIndex: 4,
                pointerEvents: "none",
              }}
            >
              {wires.map((wire) => {
                const endpointKeyForPosition = (endpoint: Endpoint) => endpoint.componentId !== undefined
                  ? `component:${endpoint.componentId}:${endpoint.terminalId}`
                  : `board:${endpoint.breadboardId}:${endpoint.holeId}`;
                const start = renderedWirePositions[endpointKeyForPosition(wire.from)];
                const end = renderedWirePositions[endpointKeyForPosition(wire.to)];
                if (!start || !end) return null;

                if (
                  (wire.from.componentId !== undefined && !items.some((item) => item.id === wire.from.componentId)) ||
                  (wire.to.componentId !== undefined && !items.some((item) => item.id === wire.to.componentId)) ||
                  (wire.from.breadboardId !== undefined && !breadboards.some((board) => board.id === wire.from.breadboardId)) ||
                  (wire.to.breadboardId !== undefined && !breadboards.some((board) => board.id === wire.to.breadboardId))
                ) return null;

                const middle = (start.x + end.x) / 2;

                const isWireSelected = selectedWire === wire.id;
                const wirePath = `M ${start.x} ${start.y} C ${middle} ${start.y}, ${middle} ${end.y}, ${end.x} ${end.y}`;

                return (
                  <g
                    key={wire.id}
                    className={`wire-group ${isWireSelected ? "wire-selected" : ""}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedWire(wire.id);
                      setSelected(null);
                      setFirstConnection(null);
                    }}
                    role="button"
                    aria-label={`Select wire ${wire.id}`}
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedWire(wire.id);
                        setSelected(null);
                      }
                    }}
                  >
                    <path d={wirePath} className="wire-hit-area" />
                    {isWireSelected && (
                      <path d={wirePath} className="wire-selection-glow" />
                    )}
                    <path
                      d={wirePath}
                      stroke={wire.color}
                      strokeWidth={isWireSelected ? "5" : "4"}
                      fill="none"
                      strokeLinecap="round"
                      className="circuit-wire"
                    />
                    <circle cx={start.x} cy={start.y} r={isWireSelected ? "5" : "4"} fill={wire.color} />
                    <circle cx={end.x} cy={end.y} r={isWireSelected ? "5" : "4"} fill={wire.color} />
                  </g>
                );
              })}
            </svg>

            {breadboards.map((board) => {
              const config = breadboardSizes[board.size];
              const holeRows = (group: "top" | "bottom") =>
                Array.from({ length: 5 }, (_, row) => (
                  <div
                    className="breadboard-row"
                    key={`${group}-${row}`}
                    data-row-label={group === "top" ? "ABCDE"[row] : "FGHIJ"[row]}
                    style={{ gridTemplateColumns: `repeat(${config.columns}, minmax(0, 1fr))` }}
                  >
                    {Array.from({ length: config.columns }, (_, col) => (
                      <button
                        type="button"
                        key={col}
                        className={`breadboard-hole ${firstConnection?.breadboardId === board.id && firstConnection?.holeId === `${group}:${row}:${col}` ? "breadboard-hole-active" : ""}`}
                        data-wire-board-id={board.id}
                        data-wire-hole-id={`${group}:${row}:${col}`}
                        data-column-label={group === "top" && row === 0 && (col % 5 === 0 || col === config.columns - 1) ? col + 1 : undefined}
                        title={`${group.toUpperCase()}${"ABCDE"[row]}${col + 1} · ${group} row ${row + 1}, column ${col + 1}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          connectBreadboardHole(board.id, `${group}:${row}:${col}`);
                        }}
                        aria-label={`Breadboard ${group} row ${row + 1}, column ${col + 1}`}
                      />
                    ))}
                  </div>
                ));

              const railHoles = (rail: "positive" | "negative") =>
                Array.from({ length: config.columns }, (_, index) => (
                  <button
                    type="button"
                    key={`${rail}-${index}`}
                    className="breadboard-rail-hole"
                    title={`${rail} power rail, point ${index + 1}`}
                    data-wire-board-id={board.id}
                    data-wire-hole-id={`rail-${rail}:0:${index}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      connectBreadboardHole(board.id, `rail-${rail}:${0}:${index}`);
                    }}
                    aria-label={`${rail} power rail point ${index + 1}`}
                  >{rail === "positive" ? "+" : "−"}</button>
                ));

              return (
                <div
                  key={board.id}
                  className={`breadboard-visual breadboard-${board.size}`}
                  draggable
                  onDragStart={(event) => {
                    const rect = event.currentTarget.getBoundingClientRect();
                    event.dataTransfer.setData("component", `existing-breadboard:${board.id}`);
                    event.dataTransfer.setData("breadboard-grab-x", String(event.clientX - rect.left));
                    event.dataTransfer.setData("breadboard-grab-y", String(event.clientY - rect.top));
                    event.dataTransfer.effectAllowed = "move";
                  }}
                  onClick={(event) => event.stopPropagation()}
                  style={{ left: board.x, top: board.y, width: config.width }}
                  title="Drag to move this breadboard"
                >
                  <div className="breadboard-brand">
                    <span>CIRCUITLAB</span>
                    <span>{config.label.toUpperCase()} · {config.points} POINTS</span>
                  </div>

                  <div
                    className="breadboard-power-rail rail-red"
                    style={{ gridTemplateColumns: `repeat(${config.columns}, minmax(0, 1fr))` }}
                  >
                    {railHoles("positive")}
                  </div>

                  <div className="breadboard-holes">
                    {holeRows("top")}
                  </div>

                  <div className="breadboard-gap" />

                  <div className="breadboard-holes">
                    {holeRows("bottom")}
                  </div>

                  <div
                    className="breadboard-power-rail rail-blue"
                    style={{ gridTemplateColumns: `repeat(${config.columns}, minmax(0, 1fr))` }}
                  >
                    {railHoles("negative")}
                  </div>

                  <div className="breadboard-point-count">
                    {config.points} tie points · Drag to move
                  </div>
                </div>
              );
            })}

            {items.map((item) => {
              const terminals = terminalMap[item.type];
              const mountedFirstTerminal = item.mount
                ? mountedEndpoint(item, terminals[0].id)
                : null;
              const mountedPosition = mountedFirstTerminal
                ? getEndpointPosition(mountedFirstTerminal, items, breadboards)
                : null;
              const visualX = mountedPosition ? mountedPosition.x - 18 : item.x;
              const visualY = mountedPosition ? mountedPosition.y - 35 : item.y;
              const mountedBoard = item.mount
                ? breadboards.find((board) => board.id === item.mount?.boardId)
                : null;
              const mountedPitch = mountedBoard
                ? (breadboardSizes[mountedBoard.size].width + 3) / breadboardSizes[mountedBoard.size].columns
                : 19;

              return (
                <div
                  key={item.id}
                  draggable={!connectMode && !item.mount}
                  onDragStart={(event) => {
                    event.dataTransfer.setData(
                      "component",
                      `existing:${item.id}`
                    );
                  }}
                  onClick={(event) => {
                    event.stopPropagation();

                    if (!connectMode) {
                      setSelected(item.id);
                    }
                  }}
                  className={`placed-component placed-${item.type.replaceAll(" ", "-")} ${item.mount ? "component-mounted" : ""} ${
                    selected === item.id
                      ? "component-selected"
                      : ""
                  }`}
                  style={{
                    left: visualX,
                    top: visualY,
                  }}
                >
                  <span
                    className="placed-symbol"
                    style={
                      item.type === "LED"
                        ? {
                            color:
                              ledColorOptions.find((color) => color.name === item.value)?.hex ??
                              ledColorOptions[0].hex,
                            textShadow: simulation
                              ? `0 0 5px #ffffff, 0 0 12px ${ledColorOptions.find((color) => color.name === item.value)?.hex ?? ledColorOptions[0].hex}, 0 0 24px ${ledColorOptions.find((color) => color.name === item.value)?.hex ?? ledColorOptions[0].hex}`
                              : "none",
                            filter: simulation
                              ? `drop-shadow(0 0 7px ${ledColorOptions.find((color) => color.name === item.value)?.hex ?? ledColorOptions[0].hex})`
                              : "none",
                            transform: simulation ? "scale(1.18)" : "scale(1)",
                          }
                        : undefined
                    }
                  >
                    {item.type === "Potentiometer" || item.type === "Buzzer" || item.type === "Switch"
                      ? renderComponentArt(item.type, item.value, simulation)
                      : library.find((component) => component.type === item.type)?.icon}
                  </span>

                  <strong>{item.type}</strong>
                  <small>{item.value}</small>

                  <div className="terminal-row">
                    {terminals.map((terminal, index) => {
                      const active =
                        firstConnection?.componentId === item.id &&
                        firstConnection?.terminalId === terminal.id;

                      return (
                        <button
                          key={terminal.id}
                          style={item.mount ? { left: index * mountedPitch } : undefined}
                          className={`terminal-pin ${
                            active ? "terminal-active" : ""
                          }`}
                          data-wire-component-id={item.id}
                          data-wire-terminal-id={terminal.id}
                          title={`${item.type} - ${terminal.label}`}
                          onClick={(event) => {
                            event.stopPropagation();

                            if (connectMode) {
                              connectTerminals(
                                item.id,
                                terminal.id
                              );
                            } else {
                              setSelected(item.id);
                            }
                          }}
                        >
                          {terminal.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {items.length === 0 && (
              <div className="empty-workspace">
                <div className="empty-workspace-icon">
                  ⌁
                </div>

                <h3>Your workspace is empty</h3>

                <p>
                  Drag a component here or click one from
                  the library.
                </p>
              </div>
            )}

            {placingType && (
              <div className="wiring-instructions placement-instructions">
                <strong>＋ Place {placingType}</strong>
                <span>Click a breadboard hole. The component legs will occupy neighboring columns and connect electrically to those holes.</span>
                <button type="button" onClick={() => setPlacingType(null)}>Cancel</button>
              </div>
            )}

            {connectMode && (
              <div className="wiring-instructions">
                <strong>⌁ Pin connection mode</strong>

                <span>
                  {firstConnection
                    ? "Choose another component pin or breadboard hole."
                    : "Click a component pin or a breadboard hole."}
                </span>
              </div>
            )}

            {simulation && (
              <div className="simulation-message">
                <span>●</span> Simulation mode is active

                <small>
                  Circuit calculations completed.
                </small>
              </div>
            )}
            </div>
          </div>

          <div className="wire-color-toolbar">
            <span>WIRE COLOR</span>

            {wireColors.map((color) => (
              <button
                key={color}
                className={`wire-color-option ${
                  wireColor === color
                    ? "wire-color-selected"
                    : ""
                }`}
                style={{ background: color }}
                onClick={() => setWireColor(color)}
              />
            ))}

            <button
              type="button"
              className="delete-wire-btn"
              onClick={deleteSelectedWire}
              disabled={selectedWire === null}
              title={selectedWire === null ? "Select a wire first" : "Delete selected wire"}
            >
              ✕ Delete Selected Wire
            </button>

            <span className="wire-count">
              {wires.length} connection(s)
            </span>

           <button
  type="button"
  className={simulation ? "stop-btn toolbar-simulate-btn" : "simulate-btn toolbar-simulate-btn"}
  onClick={() => {
    if (simulation) {
      setSimulation(false);
    } else {
      runSimulation();
    }
  }}
>
  {simulation ? "Stop Simulation" : "Run Simulation"}
</button>
          </div>

          {simulationResult && (
            <div
              className={`simulation-results ${
                simulationResult.status === "success"
                  ? "simulation-success"
                  : "simulation-error"
              }`}
            >
              <div className="simulation-results-header">
                <strong>
                  {simulationResult.status === "success"
                    ? "✓ Simulation Successful"
                    : "✕ Simulation Failed"}
                </strong>

                <button
                  onClick={() => {
                    setSimulationResult(null);
                    setSimulation(false);
                  }}
                >
                  Close
                </button>
              </div>

              <p>{simulationResult.message}</p>

              {simulationResult.status === "success" && (
                <>
                  <div className="simulation-metrics">
                    <div>
                      <small>Voltage</small>
                      <strong>
                        {simulationResult.voltage.toFixed(2)} V
                      </strong>
                    </div>

                    <div>
                      <small>Resistance</small>
                      <strong>
                        {simulationResult.resistance} Ω
                      </strong>
                    </div>

                    <div>
                      <small>Current</small>
                      <strong>
                        {simulationResult.current.toFixed(2)} mA
                      </strong>
                    </div>
                  </div>

                  <div className="simulation-details">
                    {simulationResult.details.map(
                      (detail, index) => (
                        <span key={index}>
                          ✓ {detail}
                        </span>
                      )
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          <div className="workspace-footer">
            <span>{items.length} component(s) placed</span>
            <span>{wires.length} pin connection(s)</span>
          </div>
        </section>

        <aside className="properties-sidebar">
          <div className="properties-heading">
            <h2>Properties</h2>
            <span>⚙</span>
          </div>

          {selectedItem ? (
            <div className="property-content">
              <div className="property-preview">
                <span>
                  {selectedItem.type === "Potentiometer" || selectedItem.type === "Buzzer" || selectedItem.type === "Switch"
                    ? renderComponentArt(selectedItem.type, selectedItem.value, simulation)
                    : library.find((component) => component.type === selectedItem.type)?.icon}
                </span>
              </div>

              <p className="property-label">
                COMPONENT TYPE
              </p>

              <strong className="property-name">
                {selectedItem.type}
              </strong>

              <div className="property-divider" />

              <label
                className="property-label"
                htmlFor="component-value"
              >
                COMPONENT VALUE
              </label>

              {selectedItem.type === "LED" ? (
                <select
                  id="component-value"
                  className="property-input"
                  value={selectedItem.value}
                  onChange={(event) => updateValue(event.target.value)}
                >
                  {ledColorOptions.map((color) => (
                    <option key={color.name} value={color.name}>
                      {color.name} LED
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="component-value"
                  className="property-input"
                  value={selectedItem.value}
                  onChange={(event) => updateValue(event.target.value)}
                />
              )}

              <div className="property-divider" />

              <p className="property-label">TERMINALS</p>

              <div className="terminal-properties">
                {terminalMap[selectedItem.type].map(
                  (terminal) => (
                    <span key={terminal.id}>
                      {terminal.label}
                    </span>
                  )
                )}
              </div>

              <div className="property-divider" />

              <p className="property-label">
                CONNECTIONS
              </p>

              <strong className="property-name">
                {
                  wires.filter(
                    (wire) =>
                      wire.from.componentId === selectedItem.id ||
                      wire.to.componentId === selectedItem.id
                  ).length
                }{" "}
                wire(s)
              </strong>

              <button
                className="delete-component"
                onClick={deleteSelected}
              >
                Delete component
              </button>
            </div>
          ) : (
            <div className="no-selection">
              <span>⌖</span>

              <strong>No component selected</strong>

              <p>
                Select a component in your workspace to
                edit its properties.
              </p>
            </div>
          )}
        </aside>
      </section>
    </main>
  );
}
