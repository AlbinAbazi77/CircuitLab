
"use client";

import Link from "next/link";
import { useState } from "react";
import "./components.css";

const questions = [
  {
    question: "What is the primary function of a resistor?",
    options: [
      "To generate electrical energy",
      "To limit or control current",
      "To detect temperature",
      "To store electrical charge",
    ],
    correct: 1,
    explanation:
      "A resistor opposes current flow. It is commonly used to limit current, divide voltage and protect sensitive components.",
  },
  {
    question: "Which component emits light when forward biased?",
    options: ["Capacitor", "Transistor", "LED", "Push button"],
    correct: 2,
    explanation:
      "An LED (Light Emitting Diode) converts electrical energy into light when current flows through it in the forward direction.",
  },
  {
    question: "Why is a resistor commonly connected in series with an LED?",
    options: [
      "To increase the LED voltage",
      "To limit the current through the LED",
      "To reverse the LED polarity",
      "To store energy",
    ],
    correct: 1,
    explanation:
      "The resistor limits current and protects the LED from excessive current that could damage it.",
  },
  {
    question: "What is the main function of a capacitor?",
    options: [
      "To store electrical energy in an electric field",
      "To convert electricity into mechanical motion",
      "To amplify a signal",
      "To measure distance",
    ],
    correct: 0,
    explanation:
      "A capacitor stores energy in an electric field between two conductive plates separated by an insulating dielectric.",
  },
  {
    question: "Which component can be used as an electronic switch?",
    options: ["Resistor", "Capacitor", "Transistor", "LED"],
    correct: 2,
    explanation:
      "A transistor can operate as an electronic switch, allowing a small control signal to control a larger current.",
  },
  {
    question: "What does an ultrasonic sensor such as the HC-SR04 measure?",
    options: [
      "Electrical resistance",
      "Distance",
      "Current",
      "Capacitance",
    ],
    correct: 1,
    explanation:
      "The HC-SR04 sends ultrasonic pulses and measures the time taken for the echo to return, allowing distance estimation.",
  },
  {
    question: "What is the purpose of a diode?",
    options: [
      "To allow current to flow mainly in one direction",
      "To store mechanical energy",
      "To increase resistance automatically",
      "To measure temperature",
    ],
    correct: 0,
    explanation:
      "A conventional diode conducts when forward biased and blocks most current when reverse biased, within its ratings.",
  },
  {
    question: "Which component converts electrical energy into rotational motion?",
    options: ["Photodiode", "Capacitor", "DC motor", "Resistor"],
    correct: 2,
    explanation:
      "A DC motor converts electrical energy into mechanical rotational motion through electromagnetic forces.",
  },
];

const components = [
  {
    number: "01",
    id: "resistors",
    name: "Resistors",
    category: "PASSIVE COMPONENT",
    symbol: "R",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Electronic%20component%20resistors.jpg",
    imageAlt: "A collection of electronic resistors",
    credit: "Wikimedia Commons",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Electronic_component_resistors.jpg",
    introduction:
      "A resistor is a passive electronic component designed to oppose the flow of electric current. It is one of the most frequently used components in electronic circuits.",
    working:
      "When current passes through a resistor, electrical energy is converted into heat. The amount of opposition is measured in ohms (Ω). A higher resistance generally produces a lower current for the same applied voltage.",
    specifications: [
      ["Resistance", "Measured in ohms (Ω)"],
      ["Tolerance", "Typical values: ±1%, ±5%, ±10%"],
      ["Power rating", "Common examples: ¼ W, ½ W, 1 W"],
      ["Common values", "220 Ω, 330 Ω, 1 kΩ, 10 kΩ"],
    ],
    applications: [
      "Limiting current through LEDs.",
      "Creating voltage divider circuits.",
      "Setting transistor operating conditions.",
      "Pull-up and pull-down circuits for digital inputs.",
    ],
    example:
      "A 220 Ω resistor connected in series with an LED limits the current and helps prevent damage to the LED.",
    fact:
      "The colored bands on a through-hole resistor represent its resistance value and tolerance.",
  },
  {
    number: "02",
    id: "leds",
    name: "Light Emitting Diodes (LEDs)",
    category: "SEMICONDUCTOR",
    symbol: "D",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Red%20LED.jpg",
    imageAlt: "A red through-hole LED electronic component",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Red_LED.jpg",
    introduction:
      "An LED is a semiconductor diode that emits light when electric current flows through it in the forward direction. LEDs are available in different colors, sizes and brightness levels.",
    working:
      "When an LED is forward biased, electrons and holes recombine inside the semiconductor material. This process releases energy in the form of photons, producing visible or infrared light.",
    specifications: [
      ["Forward voltage", "Often around 1.8–3.3 V, depending on LED type"],
      ["Forward current", "Common indicator LEDs often operate around 5–20 mA"],
      ["Polarity", "Anode (+) and cathode (−)"],
      ["Colors", "Red, green, blue, yellow, white and more"],
    ],
    applications: [
      "Status indicators on electronic devices.",
      "Display panels and lighting systems.",
      "Robot status and warning indicators.",
      "Optical communication and infrared sensing.",
    ],
    example:
      "A 5 V supply can power a typical red LED through a suitable series resistor. The resistor controls the current.",
    fact:
      "The longer lead of a standard through-hole LED is usually the anode. The shorter lead is usually the cathode.",
  },
  {
    number: "03",
    id: "push-buttons",
    name: "Push Buttons",
    category: "INPUT COMPONENT",
    symbol: "SW",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Push%20button%20switch.jpg",
    imageAlt: "A physical push button switch",
    credit: "Wikimedia Commons",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Push_button_switch.jpg",
    introduction:
      "A push button is a manually operated switch. It allows a user to open or close an electrical connection by pressing a button.",
    working:
      "A normally open (NO) push button keeps the circuit disconnected until pressed. A normally closed (NC) push button keeps the circuit connected until pressed. Many small tactile buttons return to their original state when released.",
    specifications: [
      ["Contact type", "Normally open (NO) or normally closed (NC)"],
      ["Operation", "Momentary or latching"],
      ["Electrical rating", "Depends on the switch model"],
      ["Connections", "Often 2 or 4 terminals on tactile buttons"],
    ],
    applications: [
      "Starting and stopping electronic systems.",
      "User input for Arduino and microcontrollers.",
      "Reset buttons on embedded devices.",
      "Control panels and industrial interfaces.",
    ],
    example:
      "A push button connected to an Arduino digital input can be used to turn an LED on while the button is pressed.",
    fact:
      "Many four-pin tactile buttons have two pairs of internally connected terminals. Understanding their pin arrangement is important when using a breadboard.",
  },
  {
    number: "04",
    id: "sensors",
    name: "Sensors",
    category: "INPUT / MEASUREMENT",
    symbol: "S",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/HC-SR04%20ultrasonic%20distance%20sensor%20module%20pcb.jpg",
    imageAlt: "HC-SR04 ultrasonic distance sensor module",
    credit: "Wikimedia Commons",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:HC-SR04_ultrasonic_distance_sensor_module_pcb.jpg",
    introduction:
      "A sensor is a device that detects a physical quantity and converts it into a signal that an electronic system can interpret. Sensors allow machines and robots to interact with their environment.",
    working:
      "Different sensors use different physical principles. A temperature sensor responds to temperature changes, while an ultrasonic sensor sends sound waves and measures the returning echo to estimate distance.",
    specifications: [
      ["Measured quantity", "Temperature, distance, light, pressure, motion"],
      ["Output type", "Analog, digital or communication protocol"],
      ["Supply voltage", "Depends on the sensor model"],
      ["Important parameters", "Range, accuracy, resolution and response time"],
    ],
    applications: [
      "Obstacle detection in mobile robots.",
      "Temperature monitoring in industrial systems.",
      "Automatic lighting and smart devices.",
      "Position and motion measurement.",
    ],
    example:
      "The HC-SR04 ultrasonic sensor can estimate the distance to an object by measuring the time between sending an ultrasonic pulse and receiving its echo.",
    fact:
      "A sensor does not always provide a direct measurement in the units you need. Its output may require calibration or signal processing.",
  },
  {
    number: "05",
    id: "capacitors",
    name: "Capacitors",
    category: "PASSIVE COMPONENT",
    symbol: "C",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Capacitors%20electrolytic.jpg",
    imageAlt: "Radial and axial electrolytic capacitors",
    credit: "Wikimedia Commons",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Capacitors_electrolytic.jpg",
    introduction:
      "A capacitor is a passive component that stores electrical energy in an electric field. It is widely used in power supplies, signal processing and electronic timing circuits.",
    working:
      "A capacitor contains two conductive plates separated by an insulating material called a dielectric. When voltage is applied, electric charge accumulates on the plates. A capacitor can later release the stored energy.",
    specifications: [
      ["Capacitance", "Measured in farads (F)"],
      ["Common values", "100 nF, 10 µF, 100 µF, 1000 µF"],
      ["Voltage rating", "Maximum specified operating voltage"],
      ["Types", "Ceramic, electrolytic, film and tantalum"],
    ],
    applications: [
      "Smoothing voltage in power supplies.",
      "Filtering unwanted electrical noise.",
      "Timing and oscillator circuits.",
      "Temporary energy storage.",
    ],
    example:
      "A capacitor connected across a DC supply can help reduce voltage fluctuations and stabilize the power delivered to an electronic circuit.",
    fact:
      "Electrolytic capacitors are usually polarized. Connecting them with reversed polarity can cause damage.",
  },
  {
    number: "06",
    id: "transistors",
    name: "Transistors",
    category: "SEMICONDUCTOR",
    symbol: "Q",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Electronic%20component%20transistors.jpg",
    imageAlt: "Different bipolar transistor packages",
    credit: "Wikimedia Commons",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Electronic_component_transistors.jpg",
    introduction:
      "A transistor is a semiconductor device used to control electrical current. It can operate as an electronic switch or as an amplifier.",
    working:
      "In a bipolar junction transistor (BJT), a small base current controls a larger collector current. In a MOSFET, the voltage applied to the gate controls the current through the device.",
    specifications: [
      ["Common types", "BJT: NPN and PNP; MOSFET: N-channel and P-channel"],
      ["Terminals", "BJT: Base, Collector, Emitter"],
      ["MOSFET terminals", "Gate, Drain, Source"],
      ["Important ratings", "Voltage, current, power and switching speed"],
    ],
    applications: [
      "Switching motors, relays and LED loads.",
      "Amplifying electronic signals.",
      "Power regulation and conversion.",
      "Digital logic and embedded electronics.",
    ],
    example:
      "An Arduino output pin can control a suitable transistor, which switches a motor powered by a separate supply. The motor current should not be drawn directly from the microcontroller pin.",
    fact:
      "A transistor can allow a low-power control signal to operate a load that requires more current than a microcontroller pin can safely provide.",
  },
  {
    number: "07",
    id: "diodes",
    name: "Diodes",
    category: "SEMICONDUCTOR",
    symbol: "D",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Diode%201N4007.jpg",
    imageAlt: "A 1N4007 rectifier diode",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Diode_1N4007.jpg",
    introduction:
      "A diode is a semiconductor component designed to conduct current primarily in one direction. It is commonly used for rectification, protection and signal processing.",
    working:
      "When forward biased, a diode can conduct current once the applied voltage is sufficient. When reverse biased, it blocks most current, provided its reverse voltage rating is not exceeded.",
    specifications: [
      ["Polarity", "Anode (+) and cathode (−)"],
      ["Forward voltage", "Depends on diode type and current"],
      ["Reverse voltage", "Maximum specified reverse voltage"],
      ["Types", "Rectifier, signal, Schottky, Zener and photodiode"],
    ],
    applications: [
      "Converting AC into DC using rectifier circuits.",
      "Protecting circuits against reverse polarity.",
      "Voltage regulation using Zener diodes.",
      "Signal detection and switching.",
    ],
    example:
      "A rectifier diode can be placed in a circuit to allow current in the intended direction while blocking reverse current.",
    fact:
      "The band printed near one end of many axial diodes identifies the cathode.",
  },
  {
    number: "08",
    id: "dc-motors",
    name: "DC Motors",
    category: "ELECTROMECHANICAL COMPONENT",
    symbol: "M",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/DC%20Motor.jpg",
    imageAlt: "A small brushed DC motor",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:DC_Motor.jpg",
    introduction:
      "A DC motor is an electromechanical device that converts electrical energy into rotational mechanical motion. It is a fundamental actuator in robotics and mechatronics.",
    working:
      "When current flows through the motor windings, a magnetic field is produced. The interaction between magnetic fields creates torque, causing the rotor and shaft to rotate.",
    specifications: [
      ["Supply voltage", "Depends on the motor model"],
      ["Speed", "Often specified in revolutions per minute (RPM)"],
      ["Torque", "Rotational force produced by the motor"],
      ["Important ratings", "Stall current, operating current and power"],
    ],
    applications: [
      "Mobile robots and robotic vehicles.",
      "Conveyor belts and small automation systems.",
      "Fans, pumps and mechanical mechanisms.",
      "Wheels and drive systems.",
    ],
    example:
      "A microcontroller can control a DC motor through an H-bridge motor driver. The driver handles the motor current and can allow speed and direction control.",
    fact:
      "A DC motor can draw a very high current when its shaft is prevented from rotating. This is known as stall current.",
  },
];

export default function ElectronicComponents() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.correct ? 1 : 0),
    0
  );

  function chooseAnswer(questionIndex: number, optionIndex: number) {
    if (submitted) return;
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: optionIndex,
    }));
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <main className="lesson-page">
      <header className="lesson-topbar">
        <Link href="/" className="brand" aria-label="CircuitLab home">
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
        </Link>

        <Link href="/" className="back-link">
          <span>←</span> Back to Home
        </Link>
      </header>

      <div className="lesson-layout">
        <aside className="lesson-sidebar">
          <span className="sidebar-label">LEARNING PATH</span>
          <div className="sidebar-course">Electronics Fundamentals</div>

          <div className="sidebar-progress">
            <div className="progress-heading">
              <span>YOUR PROGRESS</span>
              <span>02 / 08</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill components-progress" />
            </div>
          </div>

          <span className="sidebar-label topics-label">LESSON CONTENTS</span>
          <a href="#introduction" className="sidebar-link active">01. Introduction</a>
          <a href="#resistors" className="sidebar-link">02. Resistors</a>
          <a href="#leds" className="sidebar-link">03. LEDs</a>
          <a href="#push-buttons" className="sidebar-link">04. Push Buttons</a>
          <a href="#sensors" className="sidebar-link">05. Sensors</a>
          <a href="#capacitors" className="sidebar-link">06. Capacitors</a>
          <a href="#transistors" className="sidebar-link">07. Transistors</a>
          <a href="#diodes" className="sidebar-link">08. Diodes</a>
          <a href="#dc-motors" className="sidebar-link">09. DC Motors</a>
          <a href="#applications" className="sidebar-link">10. Applications</a>
          <a href="#mistakes" className="sidebar-link">11. Common Mistakes</a>
          <a href="#quiz" className="sidebar-link">12. Knowledge Check</a>

          <div className="sidebar-note">
            <span className="note-icon">✦</span>
            <strong>Learning tip</strong>
            <p>
              Learn to recognize each component physically. Understanding its
              appearance, symbol and function is an important engineering skill.
            </p>
          </div>
        </aside>

        <article className="lesson-content">
          <div className="lesson-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Learn Electronics</span>
            <span>/</span>
            <span>Electronic Components</span>
          </div>

          <section className="lesson-hero" id="introduction">
            <div className="lesson-eyebrow">
              <span>02</span>
              <span>ϟ</span>
              ELECTRONIC COMPONENTS
            </div>
            <h1>Understanding <span>Electronic Components</span></h1>
            <p className="lesson-lead">
              Explore the essential components used to build electronic
              circuits. Learn how they look, how they work, how to identify
              their symbols and where they are used in real engineering systems.
            </p>
            <div className="lesson-meta">
              <span>◷ 25–35 min</span>
              <span>▤ Beginner level</span>
              <span>✦ 8 questions</span>
            </div>
          </section>

          <section className="lesson-section">
            <div className="section-kicker">01 — OVERVIEW</div>
            <h2>What are Electronic Components?</h2>
            <p>
              Electronic components are the individual parts used to build
              electronic circuits and systems. Each component performs a
              specific function, such as controlling current, storing energy,
              detecting physical changes, switching signals or producing motion.
            </p>
            <p>
              Components are commonly classified as passive components,
              semiconductor devices, input devices and electromechanical
              components. Understanding their function is essential when
              designing, assembling and troubleshooting circuits.
            </p>

            <div className="info-panel">
              <div className="info-panel-icon">ⓘ</div>
              <div>
                <strong>Why is this important in mechatronics?</strong>
                <p>
                  A mechatronic system combines electronics, mechanics and
                  control. Sensors detect the environment, controllers process
                  information, transistors drive loads and motors create motion.
                  These components work together as one system.
                </p>
              </div>
            </div>
          </section>

          <section className="lesson-section">
            <div className="section-kicker">02 — COMPONENT CLASSIFICATION</div>
            <h2>Four Important Component Groups</h2>
            <p>
              Electronic components can be grouped according to their role
              inside a circuit.
            </p>

            <div className="concept-grid">
              <div className="concept-card">
                <div className="concept-top">
                  <span>GROUP 01</span>
                  <span className="concept-symbol">R C</span>
                </div>
                <h3>Passive Components</h3>
                <span className="concept-unit">Resistors & Capacitors</span>
                <p>
                  These components do not provide signal amplification.
                  They control, store or dissipate electrical energy.
                </p>
                <div className="concept-example">
                  <strong>Examples</strong>
                  <p>Resistors, capacitors and inductors.</p>
                </div>
              </div>

              <div className="concept-card">
                <div className="concept-top">
                  <span>GROUP 02</span>
                  <span className="concept-symbol">D Q</span>
                </div>
                <h3>Semiconductors</h3>
                <span className="concept-unit">Diodes & Transistors</span>
                <p>
                  Semiconductor devices control the movement of current and
                  are essential in switching, rectification and amplification.
                </p>
                <div className="concept-example">
                  <strong>Examples</strong>
                  <p>Diodes, LEDs, BJTs and MOSFETs.</p>
                </div>
              </div>

              <div className="concept-card">
                <div className="concept-top">
                  <span>GROUP 03</span>
                  <span className="concept-symbol">S</span>
                </div>
                <h3>Input Components</h3>
                <span className="concept-unit">Sensors & Switches</span>
                <p>
                  Input components detect physical conditions or allow a user
                  to send commands to an electronic system.
                </p>
                <div className="concept-example">
                  <strong>Examples</strong>
                  <p>Temperature sensors, ultrasonic sensors and buttons.</p>
                </div>
              </div>
            </div>

            <div className="concept-grid concept-grid-two">
              <div className="concept-card">
                <div className="concept-top">
                  <span>GROUP 04</span>
                  <span className="concept-symbol">M</span>
                </div>
                <h3>Electromechanical Components</h3>
                <span className="concept-unit">Actuators & Motors</span>
                <p>
                  These components convert electrical signals into physical
                  actions, such as rotation or movement.
                </p>
                <div className="concept-example">
                  <strong>Examples</strong>
                  <p>DC motors, servos, relays and solenoids.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="lesson-section" id="resistors">
            <div className="section-kicker">03 — PASSIVE COMPONENTS</div>
            <h2>01. Resistors</h2>
            <ComponentImage component={components[0]} />

            <p>{components[0].introduction}</p>
            <h3 className="subheading">How does it work?</h3>
            <p>{components[0].working}</p>

            <ComponentSpecifications items={components[0].specifications} />

            <h3 className="subheading">Circuit symbol</h3>
            <div className="symbol-panel">
              <svg viewBox="0 0 360 90" role="img" aria-label="Resistor circuit symbol">
                <path d="M25 45 H105 L120 25 L145 65 L170 25 L195 65 L220 25 L240 45 H335" />
                <text x="180" y="15">R</text>
              </svg>
              <span>Standard resistor symbol</span>
            </div>

            <h3 className="subheading">Practical applications</h3>
            <ComponentApplications items={components[0].applications} />

            <div className="info-panel">
              <div className="info-panel-icon">✦</div>
              <div>
                <strong>Practical example</strong>
                <p>{components[0].example}</p>
              </div>
            </div>
            <ComponentFact>{components[0].fact}</ComponentFact>
          </section>

          <section className="lesson-section" id="leds">
            <div className="section-kicker">04 — SEMICONDUCTOR COMPONENTS</div>
            <h2>02. Light Emitting Diodes (LEDs)</h2>
            <ComponentImage component={components[1]} />

            <p>{components[1].introduction}</p>
            <h3 className="subheading">How does it work?</h3>
            <p>{components[1].working}</p>

            <ComponentSpecifications items={components[1].specifications} />

            <h3 className="subheading">Circuit symbol and polarity</h3>
            <div className="symbol-panel">
              <svg viewBox="0 0 360 120" role="img" aria-label="LED circuit symbol">
                <path d="M20 60 H130 M190 60 H340" />
                <path d="M130 30 L130 90 L190 60 Z" />
                <path d="M190 30 V90" />
                <path d="M160 25 L185 5 M175 5 H185 V15" />
                <path d="M185 48 L210 28 M200 28 H210 V38" />
                <text x="125" y="112">A (+)</text>
                <text x="185" y="112">K (−)</text>
              </svg>
              <span>LED symbol with two arrows indicating emitted light</span>
            </div>

            <div className="component-facts-grid">
              <div>
                <strong>Anode (+)</strong>
                <p>Usually the longer lead on a standard through-hole LED.</p>
              </div>
              <div>
                <strong>Cathode (−)</strong>
                <p>Usually the shorter lead. The flat edge on the LED body often marks this side.</p>
              </div>
            </div>

            <h3 className="subheading">Practical applications</h3>
            <ComponentApplications items={components[1].applications} />

            <div className="info-panel">
              <div className="info-panel-icon">✦</div>
              <div>
                <strong>Practical example</strong>
                <p>{components[1].example}</p>
              </div>
            </div>
            <ComponentFact>{components[1].fact}</ComponentFact>
          </section>

          <section className="lesson-section" id="push-buttons">
            <div className="section-kicker">05 — INPUT COMPONENTS</div>
            <h2>03. Push Buttons</h2>
            <ComponentImage component={components[2]} />

            <p>{components[2].introduction}</p>
            <h3 className="subheading">How does it work?</h3>
            <p>{components[2].working}</p>

            <ComponentSpecifications items={components[2].specifications} />

            <h3 className="subheading">Two common contact states</h3>
            <div className="circuit-type-grid">
              <div className="circuit-type-card">
                <span className="type-number">TYPE 01</span>
                <h3>Normally Open (NO)</h3>
                <div className="switch-diagram">
                  <svg viewBox="0 0 260 85" role="img" aria-label="Normally open switch">
                    <path d="M15 45 H95 M165 45 H245" />
                    <circle cx="95" cy="45" r="4" />
                    <circle cx="165" cy="45" r="4" />
                    <path d="M98 43 L155 15" />
                  </svg>
                </div>
                <p>The circuit is open until the button is pressed.</p>
              </div>
              <div className="circuit-type-card">
                <span className="type-number">TYPE 02</span>
                <h3>Normally Closed (NC)</h3>
                <div className="switch-diagram">
                  <svg viewBox="0 0 260 85" role="img" aria-label="Normally closed switch">
                    <path d="M15 45 H95 M165 45 H245" />
                    <circle cx="95" cy="45" r="4" />
                    <circle cx="165" cy="45" r="4" />
                    <path d="M98 45 H162" />
                  </svg>
                </div>
                <p>The circuit is closed until the button is pressed.</p>
              </div>
            </div>

            <h3 className="subheading">Practical applications</h3>
            <ComponentApplications items={components[2].applications} />

            <div className="info-panel">
              <div className="info-panel-icon">✦</div>
              <div>
                <strong>Practical example</strong>
                <p>{components[2].example}</p>
              </div>
            </div>
            <ComponentFact>{components[2].fact}</ComponentFact>
          </section>

          <section className="lesson-section" id="sensors">
            <div className="section-kicker">06 — INPUT AND MEASUREMENT</div>
            <h2>04. Sensors</h2>
            <ComponentImage component={components[3]} />

            <p>{components[3].introduction}</p>
            <h3 className="subheading">How does it work?</h3>
            <p>{components[3].working}</p>

            <ComponentSpecifications items={components[3].specifications} />

            <h3 className="subheading">Example: HC-SR04 ultrasonic sensor</h3>
            <div className="sensor-pins">
              {[
                ["VCC", "Power supply"],
                ["TRIG", "Trigger input"],
                ["ECHO", "Echo output"],
                ["GND", "Ground"],
              ].map(([pin, description]) => (
                <div key={pin}>
                  <strong>{pin}</strong>
                  <span>{description}</span>
                </div>
              ))}
            </div>

            <div className="formula-panel">
              <span className="formula-label">DISTANCE CALCULATION</span>
              <div className="main-formula">d = (v × t) / 2</div>
              <p className="formula-note">
                Distance = speed of sound × measured time ÷ 2
              </p>
            </div>
            <p>
              The measured time represents the sound travelling to the object
              and returning to the sensor. Dividing by two gives the one-way
              distance.
            </p>

            <h3 className="subheading">Practical applications</h3>
            <ComponentApplications items={components[3].applications} />

            <div className="info-panel">
              <div className="info-panel-icon">✦</div>
              <div>
                <strong>Practical example</strong>
                <p>{components[3].example}</p>
              </div>
            </div>
            <ComponentFact>{components[3].fact}</ComponentFact>
          </section>

          <section className="lesson-section" id="capacitors">
            <div className="section-kicker">07 — PASSIVE COMPONENTS</div>
            <h2>05. Capacitors</h2>
            <ComponentImage component={components[4]} />

            <p>{components[4].introduction}</p>
            <h3 className="subheading">How does it work?</h3>
            <p>{components[4].working}</p>

            <ComponentSpecifications items={components[4].specifications} />

            <h3 className="subheading">Circuit symbol</h3>
            <div className="symbol-panel">
              <svg viewBox="0 0 360 90" role="img" aria-label="Capacitor circuit symbol">
                <path d="M20 45 H155 M205 45 H340 M155 20 V70 M205 20 V70" />
                <text x="180" y="15">C</text>
              </svg>
              <span>Non-polarized capacitor symbol</span>
            </div>

            <h3 className="subheading">Practical applications</h3>
            <ComponentApplications items={components[4].applications} />

            <div className="info-panel">
              <div className="info-panel-icon">✦</div>
              <div>
                <strong>Practical example</strong>
                <p>{components[4].example}</p>
              </div>
            </div>
            <ComponentFact>{components[4].fact}</ComponentFact>
          </section>

          <section className="lesson-section" id="transistors">
            <div className="section-kicker">08 — SEMICONDUCTOR COMPONENTS</div>
            <h2>06. Transistors</h2>
            <ComponentImage component={components[5]} />

            <p>{components[5].introduction}</p>
            <h3 className="subheading">How does it work?</h3>
            <p>{components[5].working}</p>

            <ComponentSpecifications items={components[5].specifications} />

            <h3 className="subheading">Two important transistor families</h3>
            <div className="circuit-type-grid">
              <div className="circuit-type-card">
                <span className="type-number">TYPE 01</span>
                <h3>Bipolar Junction Transistor</h3>
                <p>
                  A BJT uses a small base current to control a larger current
                  between collector and emitter.
                </p>
                <div className="transistor-terminals">
                  <span>BASE</span>
                  <span>COLLECTOR</span>
                  <span>EMITTER</span>
                </div>
              </div>
              <div className="circuit-type-card">
                <span className="type-number">TYPE 02</span>
                <h3>MOSFET</h3>
                <p>
                  A MOSFET uses voltage at its gate terminal to control current
                  between drain and source.
                </p>
                <div className="transistor-terminals">
                  <span>GATE</span>
                  <span>DRAIN</span>
                  <span>SOURCE</span>
                </div>
              </div>
            </div>

            <h3 className="subheading">Practical applications</h3>
            <ComponentApplications items={components[5].applications} />

            <div className="info-panel">
              <div className="info-panel-icon">✦</div>
              <div>
                <strong>Practical example</strong>
                <p>{components[5].example}</p>
              </div>
            </div>
            <ComponentFact>{components[5].fact}</ComponentFact>
          </section>

          <section className="lesson-section" id="diodes">
            <div className="section-kicker">09 — SEMICONDUCTOR COMPONENTS</div>
            <h2>07. Diodes</h2>
            <ComponentImage component={components[6]} />

            <p>{components[6].introduction}</p>
            <h3 className="subheading">How does it work?</h3>
            <p>{components[6].working}</p>

            <ComponentSpecifications items={components[6].specifications} />

            <h3 className="subheading">Circuit symbol</h3>
            <div className="symbol-panel">
              <svg viewBox="0 0 360 90" role="img" aria-label="Diode circuit symbol">
                <path d="M20 45 H135 M195 45 H340" />
                <path d="M135 20 L135 70 L195 45 Z" />
                <path d="M195 18 V72" />
                <text x="165" y="15">D</text>
              </svg>
              <span>Standard diode symbol</span>
            </div>

            <div className="component-facts-grid">
              <div>
                <strong>Forward bias</strong>
                <p>The diode is connected in its conducting direction.</p>
              </div>
              <div>
                <strong>Reverse bias</strong>
                <p>The diode blocks most current within its reverse voltage rating.</p>
              </div>
            </div>

            <h3 className="subheading">Practical applications</h3>
            <ComponentApplications items={components[6].applications} />

            <div className="info-panel">
              <div className="info-panel-icon">✦</div>
              <div>
                <strong>Practical example</strong>
                <p>{components[6].example}</p>
              </div>
            </div>
            <ComponentFact>{components[6].fact}</ComponentFact>
          </section>

          <section className="lesson-section" id="dc-motors">
            <div className="section-kicker">10 — ELECTROMECHANICAL COMPONENTS</div>
            <h2>08. DC Motors</h2>
            <ComponentImage component={components[7]} />

            <p>{components[7].introduction}</p>
            <h3 className="subheading">How does it work?</h3>
            <p>{components[7].working}</p>

            <ComponentSpecifications items={components[7].specifications} />

            <h3 className="subheading">Important motor parameters</h3>
            <div className="concept-grid">
              <div className="concept-card">
                <div className="concept-top">
                  <span>PARAMETER 01</span>
                  <span className="concept-symbol">RPM</span>
                </div>
                <h3>Speed</h3>
                <p>
                  Describes how fast the motor shaft rotates, usually measured
                  in revolutions per minute.
                </p>
              </div>
              <div className="concept-card">
                <div className="concept-top">
                  <span>PARAMETER 02</span>
                  <span className="concept-symbol">τ</span>
                </div>
                <h3>Torque</h3>
                <p>
                  Describes the rotational force that the motor can produce.
                  It is commonly measured in newton-metres (N·m).
                </p>
              </div>
              <div className="concept-card">
                <div className="concept-top">
                  <span>PARAMETER 03</span>
                  <span className="concept-symbol">I</span>
                </div>
                <h3>Current</h3>
                <p>
                  The electrical current required by the motor during operation.
                  Starting and stall current can be much higher than no-load current.
                </p>
              </div>
            </div>

            <h3 className="subheading">Practical applications</h3>
            <ComponentApplications items={components[7].applications} />

            <div className="info-panel">
              <div className="info-panel-icon">✦</div>
              <div>
                <strong>Practical example</strong>
                <p>{components[7].example}</p>
              </div>
            </div>
            <ComponentFact>{components[7].fact}</ComponentFact>
          </section>

          <section className="lesson-section" id="applications">
            <div className="section-kicker">11 — REAL WORLD ENGINEERING</div>
            <h2>How Components Work Together</h2>
            <p>
              Electronic components rarely work alone. In a real system, each
              component performs a specific task and communicates with the
              other parts of the circuit.
            </p>

            <h3 className="subheading">Example: Obstacle detection robot</h3>
            <div className="system-flow">
              <div>
                <span>01</span>
                <strong>Sensor</strong>
                <p>Detects an obstacle.</p>
              </div>
              <b>→</b>
              <div>
                <span>02</span>
                <strong>Controller</strong>
                <p>Processes the measurement.</p>
              </div>
              <b>→</b>
              <div>
                <span>03</span>
                <strong>Transistor / Driver</strong>
                <p>Controls motor power.</p>
              </div>
              <b>→</b>
              <div>
                <span>04</span>
                <strong>DC Motor</strong>
                <p>Changes robot movement.</p>
              </div>
            </div>

            <div className="application-list">
              <div>
                <span>01</span>
                <div>
                  <strong>Robotics</strong>
                  <p>
                    Sensors detect obstacles, transistors and motor drivers
                    control actuators, and capacitors help stabilize power.
                  </p>
                </div>
              </div>
              <div>
                <span>02</span>
                <div>
                  <strong>Industrial Automation</strong>
                  <p>
                    Sensors monitor machines, switches provide control inputs
                    and electronic circuits operate motors and relays.
                  </p>
                </div>
              </div>
              <div>
                <span>03</span>
                <div>
                  <strong>Embedded Systems</strong>
                  <p>
                    Microcontrollers read sensor signals and control LEDs,
                    displays, motors and other electronic devices.
                  </p>
                </div>
              </div>
              <div>
                <span>04</span>
                <div>
                  <strong>Power Electronics</strong>
                  <p>
                    Diodes, transistors and capacitors are used in converters,
                    power supplies and motor control circuits.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="lesson-section" id="mistakes">
            <div className="section-kicker">12 — ENGINEERING PRACTICE</div>
            <h2>Common Beginner Mistakes</h2>

            <div className="mistakes-list">
              <div>
                <span>!</span>
                <p>
                  <strong>Connecting an LED without a current-limiting resistor.</strong>
                  Excessive current can permanently damage the LED.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Ignoring component polarity.</strong>
                  LEDs, diodes and polarized capacitors must be connected correctly.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Connecting a motor directly to a microcontroller pin.</strong>
                  Motor current can exceed the safe output current of the pin.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Ignoring voltage and current ratings.</strong>
                  Every component has operating limits that must be respected.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Assuming all sensors have the same output.</strong>
                  Sensors may provide analog, digital or communication-based signals.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Forgetting to check component pinouts.</strong>
                  Always identify the terminals using the datasheet before wiring.
                </p>
              </div>
            </div>

            <div className="safety-panel">
              <strong>Electrical safety</strong>
              <p>
                Start with low-voltage, current-limited DC supplies. Check
                polarity and component ratings before powering a circuit.
                Disconnect power before changing connections. Never experiment
                with mains electricity.
              </p>
            </div>
          </section>

          <section className="lesson-section quiz-section" id="quiz">
            <div className="section-kicker">13 — TEST YOUR KNOWLEDGE</div>
            <h2>Knowledge Check</h2>
            <p>
              Test your understanding of electronic components. Select one
              answer for each question, then submit your answers to see your result.
            </p>

            <div className="quiz-header">
              <span>COMPONENTS QUIZ</span>
              <span>
                {Object.keys(answers).length} / {questions.length} ANSWERED
              </span>
            </div>

            {questions.map((question, index) => (
              <div className="quiz-question" key={index}>
                <div className="question-number">QUESTION 0{index + 1}</div>
                <h3>{question.question}</h3>

                <div className="quiz-options">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[index] === optionIndex;
                    const isCorrect = question.correct === optionIndex;
                    let optionClass = selected ? "selected" : "";

                    if (submitted && isCorrect) optionClass += " correct";
                    if (submitted && selected && !isCorrect) {
                      optionClass += " incorrect";
                    }

                    return (
                      <button
                        type="button"
                        key={optionIndex}
                        className={`quiz-option ${optionClass}`}
                        onClick={() => chooseAnswer(index, optionIndex)}
                        disabled={submitted}
                      >
                        <span className="option-letter">
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        <span>{option}</span>
                        {submitted && isCorrect && (
                          <span className="option-result">✓</span>
                        )}
                        {submitted && selected && !isCorrect && (
                          <span className="option-result">×</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="answer-explanation">
                    <strong>
                      {answers[index] === question.correct
                        ? "Correct!"
                        : "Explanation"}
                    </strong>
                    <p>{question.explanation}</p>
                  </div>
                )}
              </div>
            ))}

            {!submitted ? (
              <button
                type="button"
                className="submit-quiz"
                onClick={() => setSubmitted(true)}
                disabled={Object.keys(answers).length !== questions.length}
              >
                Submit Answers <span>→</span>
              </button>
            ) : (
              <div className="quiz-result">
                <span>YOUR RESULT</span>
                <strong>
                  {score} / {questions.length}
                </strong>
                <p>
                  {score === questions.length
                    ? "Excellent work! You have mastered the essential electronic components."
                    : score >= 5
                    ? "Good job! Review the explanations to strengthen your understanding."
                    : "Keep learning. Review the component sections and try the quiz again."}
                </p>
                <button type="button" onClick={resetQuiz}>
                  Try Again ↻
                </button>
              </div>
            )}
          </section>

          <div className="lesson-complete">
            <div>
              <span className="complete-icon">✓</span>
              <div>
                <strong>You reached the end of Lesson 02</strong>
                <p>You now know the essential components used in electronic circuits.</p>
              </div>
            </div>
            <Link href="/learn/getting-started-with-arduino">
              Continue to Next Lesson <span>→</span>
            </Link>
          </div>

          <footer className="lesson-footer">
            CIRCUITLAB <span>•</span> WHERE ENGINEERING MEETS PRACTICE
          </footer>
        </article>
      </div>
    </main>
  );
}

function ComponentImage({
  component,
}: {
  component: (typeof components)[number];
}) {
  return (
    <figure className="component-image">
      <div className="component-image-frame">
        <img src={component.image} alt={component.imageAlt} loading="lazy" />
      </div>
      <figcaption>
        <span>{component.name}</span>
        <a href={component.creditUrl} target="_blank" rel="noreferrer">
          Image source: {component.credit} ↗
        </a>
      </figcaption>
    </figure>
  );
}

function ComponentSpecifications({ items }: { items: string[][] }) {
  return (
    <>
      <h3 className="subheading">Important specifications</h3>
      <div className="specification-table">
        {items.map(([label, value]) => (
          <div key={label}>
            <strong>{label}</strong>
            <span>{value}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function ComponentApplications({ items }: { items: string[] }) {
  return (
    <div className="component-applications">
      {items.map((item, index) => (
        <div key={item}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <p>{item}</p>
        </div>
      ))}
    </div>
  );
}

function ComponentFact({ children }: { children: React.ReactNode }) {
  return (
    <div className="component-fact">
      <span>ENGINEERING FACT</span>
      <p>{children}</p>
    </div>
  );
}
