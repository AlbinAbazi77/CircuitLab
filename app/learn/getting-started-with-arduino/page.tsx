
"use client";

import Link from "next/link";
import { useState } from "react";
import "../introduction-to-electronics/lesson.css";

const questions = [
  {
    question: "What is the main purpose of a microcontroller?",
    options: [
      "To store electrical energy",
      "To process inputs and control outputs",
      "To increase the voltage of a circuit",
      "To replace every electronic component",
    ],
    correct: 1,
    explanation:
      "A microcontroller is a programmable integrated circuit that processes input signals and controls outputs according to its program.",
  },
  {
    question: "Which Arduino function runs once when the board starts?",
    options: ["loop()", "digitalWrite()", "setup()", "pinMode()"],
    correct: 2,
    explanation:
      "setup() runs once after the Arduino is powered on or reset. It is commonly used to configure pins and initialize communication.",
  },
  {
    question: "What does pinMode(13, OUTPUT) do?",
    options: [
      "Reads an analog signal",
      "Configures pin 13 as an output",
      "Turns pin 13 into a power supply",
      "Connects pin 13 to ground",
    ],
    correct: 1,
    explanation:
      "pinMode() configures a digital pin. OUTPUT allows the Arduino to control an external device through that pin.",
  },
  {
    question: "What is the typical operating voltage of an Arduino Uno R3 logic system?",
    options: ["1.5 V", "3.3 V", "5 V", "24 V"],
    correct: 2,
    explanation:
      "The classic Arduino Uno R3 uses 5 V logic. Always check the exact board specifications before connecting external hardware.",
  },
  {
    question: "What happens when digitalWrite(13, HIGH) is executed on a configured output pin?",
    options: [
      "The pin is set to a HIGH logic level",
      "The pin becomes an analog input",
      "The Arduino switches off",
      "The pin is disconnected",
    ],
    correct: 0,
    explanation:
      "digitalWrite(pin, HIGH) sets a configured digital output to its HIGH logic level. On a standard Uno R3, this is approximately 5 V.",
  },
];

const boardParts = [
  {
    number: "01",
    title: "Microcontroller",
    description:
      "The main programmable chip that executes the instructions in your Arduino sketch.",
  },
  {
    number: "02",
    title: "Digital Pins",
    description:
      "Pins 0–13 can read digital signals or control outputs such as LEDs and digital modules.",
  },
  {
    number: "03",
    title: "Analog Inputs",
    description:
      "Pins A0–A5 measure analog voltage levels using the board's analog-to-digital converter.",
  },
  {
    number: "04",
    title: "USB Connector",
    description:
      "Connects the board to a computer for uploading programs and serial communication.",
  },
  {
    number: "05",
    title: "Power Section",
    description:
      "Provides power connections such as 5V, 3.3V, GND and VIN.",
  },
  {
    number: "06",
    title: "Reset Button",
    description:
      "Restarts the microcontroller and runs the uploaded program again from the beginning.",
  },
];

export default function GettingStartedWithArduino() {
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
          <div className="sidebar-course">Microcontrollers & Arduino</div>

          <div className="sidebar-progress">
            <div className="progress-heading">
              <span>YOUR PROGRESS</span>
              <span>03 / 08</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" />
            </div>
          </div>

          <span className="sidebar-label topics-label">LESSON CONTENTS</span>
          <a href="#introduction" className="sidebar-link active">01. Introduction</a>
          <a href="#microcontrollers" className="sidebar-link">02. Microcontrollers</a>
          <a href="#arduino" className="sidebar-link">03. Arduino Uno</a>
          <a href="#digital-pins" className="sidebar-link">04. Digital Pins</a>
          <a href="#analog-pins" className="sidebar-link">05. Analog Pins</a>
          <a href="#power-pins" className="sidebar-link">06. Power & Communication</a>
          <a href="#components" className="sidebar-link">07. Connecting Components</a>
          <a href="#first-circuit" className="sidebar-link">08. First Arduino Circuit</a>
          <a href="#mistakes" className="sidebar-link">09. Common Mistakes</a>
          <a href="#quiz" className="sidebar-link">10. Knowledge Check</a>

          <div className="sidebar-note">
            <span className="note-icon">✦</span>
            <strong>Learning tip</strong>
            <p>
              Start with simple circuits. Learn what each pin does before
              connecting more complex components.
            </p>
          </div>
        </aside>

        <article className="lesson-content">
          <div className="lesson-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Learn Electronics</span>
            <span>/</span>
            <span>Microcontrollers</span>
          </div>

          <section className="lesson-hero" id="introduction">
            <div className="lesson-eyebrow">
              <span>03</span>
              <span>▤</span>
              MICROCONTROLLERS
            </div>

            <h1>Getting Started with <span>Arduino</span></h1>

            <p className="lesson-lead">
              Discover the Arduino board, understand its pins and learn how
              microcontrollers interact with electronic circuits to control
              real-world devices.
            </p>

            <div className="lesson-meta">
              <span>◷ 20–25 min</span>
              <span>▤ Beginner level</span>
              <span>✦ 5 questions</span>
            </div>
          </section>

          <section className="lesson-section">
            <div className="section-kicker">01 — OVERVIEW</div>
            <h2>What is Arduino?</h2>

            <p>
              Arduino is an open-source electronics platform built around
              programmable microcontroller boards and a development
              environment. It allows engineers, students and makers to build
              interactive electronic projects.
            </p>

            <p>
              An Arduino board can receive information from sensors, process
              that information using a program and control outputs such as
              LEDs, displays, motors and other electronic devices.
            </p>

            <div className="info-panel">
              <div className="info-panel-icon">ⓘ</div>
              <div>
                <strong>Why is Arduino important in mechatronics?</strong>
                <p>
                  Arduino provides a practical way to connect programming
                  with electronics and mechanical systems. It is widely used
                  for learning embedded systems, prototyping and automation
                  experiments.
                </p>
              </div>
            </div>
          </section>

          <section className="lesson-section" id="microcontrollers">
            <div className="section-kicker">02 — THE CORE TECHNOLOGY</div>
            <h2>Understanding Microcontrollers</h2>

            <p>
              A microcontroller is a compact integrated circuit containing
              a processor, memory and input/output peripherals. It executes
              instructions stored in its program memory and interacts with
              external hardware.
            </p>

            <div className="concept-grid">
              <div className="concept-card">
                <div className="concept-top">
                  <span>01 / PROCESSING</span>
                  <span className="concept-symbol">CPU</span>
                </div>
                <h3>Processor</h3>
                <span className="concept-unit">Central Processing Unit</span>
                <p>
                  Executes instructions, performs calculations and makes
                  decisions based on the program.
                </p>
                <div className="concept-example">
                  <strong>Example</strong>
                  <p>Checks whether a sensor reading is above a set limit.</p>
                </div>
              </div>

              <div className="concept-card">
                <div className="concept-top">
                  <span>02 / MEMORY</span>
                  <span className="concept-symbol">MEM</span>
                </div>
                <h3>Memory</h3>
                <span className="concept-unit">Program and Data Storage</span>
                <p>
                  Stores program instructions and temporary information
                  required while the microcontroller operates.
                </p>
                <div className="concept-example">
                  <strong>Example</strong>
                  <p>Stores the instructions that control an LED.</p>
                </div>
              </div>

              <div className="concept-card">
                <div className="concept-top">
                  <span>03 / INTERFACING</span>
                  <span className="concept-symbol">I/O</span>
                </div>
                <h3>Input / Output</h3>
                <span className="concept-unit">External Connections</span>
                <p>
                  Allows the microcontroller to receive signals and control
                  connected electronic devices.
                </p>
                <div className="concept-example">
                  <strong>Example</strong>
                  <p>Reads a button and switches an LED on or off.</p>
                </div>
              </div>
            </div>

            <h3 className="subheading">The basic operating cycle</h3>
            <p>
              A typical microcontroller system follows a simple process:
              collect information, process it and produce an output.
            </p>

            <div className="relationship-diagram">
              <div className="relationship-item voltage-item">
                <strong>IN</strong>
                <span>Input</span>
              </div>
              <span className="relationship-arrow">→</span>
              <div className="relationship-item current-item">
                <strong>CPU</strong>
                <span>Process</span>
              </div>
              <span className="relationship-arrow">→</span>
              <div className="relationship-item resistance-item">
                <strong>OUT</strong>
                <span>Output</span>
              </div>
            </div>

            <p className="diagram-caption">
              Input → Processing → Output: the basic principle of an embedded
              control system.
            </p>
          </section>

          <section className="lesson-section" id="arduino">
            <div className="section-kicker">03 — BOARD OVERVIEW</div>
            <h2>Getting to Know Arduino Uno R3</h2>

            <p>
              The Arduino Uno R3 is a popular development board based on the
              ATmega328P microcontroller. It provides digital and analog
              connections that make it suitable for learning electronics
              and building prototypes.
            </p>

            <img
              className="lesson-component-image"
              src="/images/arduino/arduino-uno-r3.jpg"
              alt="Arduino Uno development board"
              loading="lazy"
            />

            <p className="diagram-caption">
              Arduino Uno R3 development board. Board layouts may vary
              slightly between manufacturers.
            </p>

            <div className="circuit-elements-grid">
              {boardParts.map((part) => (
                <div className="element-card" key={part.number}>
                  <div className="element-symbol">{part.number}</div>
                  <h3>{part.title}</h3>
                  <p>{part.description}</p>
                </div>
              ))}
            </div>

            <div className="warning-panel">
              <strong>Important specification</strong>
              <p>
                The classic Arduino Uno R3 uses the ATmega328P and operates
                with 5 V logic. Do not assume every board sold as an Arduino
                has identical specifications.
              </p>
            </div>
          </section>

          <section className="lesson-section" id="digital-pins">
            <div className="section-kicker">04 — DIGITAL INPUT AND OUTPUT</div>
            <h2>Understanding Digital Pins</h2>

            <p>
              The Arduino Uno R3 has 14 digital pins, numbered 0 through 13.
              These pins can be configured as inputs or outputs.
            </p>

            <img
              className="lesson-component-image"
              src="/images/arduino/arduino-uno-pinout.png"
              alt="Arduino Uno pinout diagram"
              loading="lazy"
            />

            <h3 className="subheading">Digital input</h3>
            <p>
              An input pin reads a digital signal. The signal is interpreted
              as either LOW or HIGH. A push button is a common example of a
              digital input device.
            </p>

            <h3 className="subheading">Digital output</h3>
            <p>
              An output pin sends a digital logic level to control an external
              circuit. It can be used to control an LED through a suitable
              current-limiting resistor.
            </p>

            <div className="formula-panel">
              <span className="formula-label">DIGITAL LOGIC LEVELS — UNO R3</span>
              <div className="formula-variations">
                <span>LOW ≈ 0 V</span>
                <span>HIGH ≈ 5 V</span>
              </div>
            </div>

            <h3 className="subheading">Configuring a pin</h3>

            <div className="calculation-panel">
              <div className="calculation-step">
                <span>SET THE PIN AS OUTPUT</span>
                <div className="calculation-equation">
                  pinMode(13, OUTPUT);
                </div>
                <p>Configures digital pin 13 as an output.</p>
              </div>
              <div className="calculation-step">
                <span>SET THE OUTPUT HIGH</span>
                <div className="calculation-equation">
                  digitalWrite(13, HIGH);
                </div>
                <p>Sets the pin to a HIGH logic level.</p>
              </div>
              <div className="calculation-step">
                <span>SET THE OUTPUT LOW</span>
                <div className="calculation-equation">
                  digitalWrite(13, LOW);
                </div>
                <p>Sets the pin to a LOW logic level.</p>
              </div>
            </div>

            <div className="info-panel">
              <div className="info-panel-icon">ⓘ</div>
              <div>
                <strong>PWM-capable pins</strong>
                <p>
                  On the Uno R3, pins 3, 5, 6, 9, 10 and 11 support PWM
                  output. PWM can be used for effects such as controlling
                  LED brightness or motor speed through a suitable driver.
                </p>
              </div>
            </div>
          </section>

          <section className="lesson-section" id="analog-pins">
            <div className="section-kicker">05 — ANALOG SIGNALS</div>
            <h2>Understanding Analog Pins</h2>

            <p>
              The Arduino Uno R3 provides six analog input pins, A0 through
              A5. They can measure an analog voltage and convert it into a
              digital number using the built-in analog-to-digital converter.
            </p>

            <img
              className="lesson-component-image"
             src="/images/arduino/arduino-uno-pinout.png"
              alt="Arduino Uno analog input pins"
              loading="lazy"
            />

            <p>
              With the standard 10-bit ADC and the default reference
              configuration, readings range from 0 to 1023. The input voltage
              range is normally 0 to approximately 5 V on an Uno R3.
            </p>

            <div className="formula-panel">
              <span className="formula-label">ANALOG READ EXAMPLE</span>
              <div className="main-formula">0 – 1023</div>
              <div className="formula-variations">
                <span>0 ≈ 0 V</span>
                <span>1023 ≈ 5 V</span>
              </div>
            </div>

            <h3 className="subheading">Example: reading a light sensor</h3>
            <p>
              An LDR circuit can produce a changing voltage depending on
              the amount of light. Arduino reads that voltage using
              analogRead().
            </p>

            <div className="calculation-panel">
              <div className="calculation-step">
                <span>READ ANALOG PIN A0</span>
                <div className="calculation-equation">
                  int sensorValue = analogRead(A0);
                </div>
              </div>
              <div className="calculation-step">
                <span>PRINT THE READING</span>
                <div className="calculation-equation">
                  Serial.println(sensorValue);
                </div>
              </div>
              <div className="calculation-result">
                <span>POSSIBLE READING</span>
                <strong>0 – 1023</strong>
                <p>
                  The value changes with the measured voltage. The exact
                  relationship between light and reading depends on the
                  sensor circuit.
                </p>
              </div>
            </div>

            <div className="warning-panel">
              <strong>Voltage limit</strong>
              <p>
                Do not apply a voltage outside the permitted input range.
                For a standard Uno R3 configuration, analog inputs should
                remain between GND and the selected analog reference,
                normally 5 V.
              </p>
            </div>
          </section>

          <section className="lesson-section" id="power-pins">
            <div className="section-kicker">06 — POWER AND COMMUNICATION</div>
            <h2>Power Pins and Communication Pins</h2>

            <p>
              In addition to digital and analog connections, Arduino Uno
              provides power pins and communication interfaces.
            </p>

            <div className="circuit-elements-grid">
              <div className="element-card">
                <div className="element-symbol">5V</div>
                <h3>5V</h3>
                <p>Provides a regulated 5 V output from the board's power system.</p>
              </div>
              <div className="element-card">
                <div className="element-symbol">3V3</div>
                <h3>3.3V</h3>
                <p>Provides a 3.3 V supply for compatible low-voltage modules.</p>
              </div>
              <div className="element-card">
                <div className="element-symbol">GND</div>
                <h3>Ground</h3>
                <p>Provides the common electrical reference for the circuit.</p>
              </div>
              <div className="element-card">
                <div className="element-symbol">VIN</div>
                <h3>VIN</h3>
                <p>External input voltage connection when powering the board through the VIN path.</p>
              </div>
            </div>

            <h3 className="subheading">Serial communication</h3>
            <p>
              The Uno R3 includes UART serial communication through digital
              pins 0 (RX) and 1 (TX). These pins are also connected to the
              USB serial interface on the classic board.
            </p>

            <div className="info-panel">
              <div className="info-panel-icon">⌁</div>
              <div>
                <strong>RX and TX</strong>
                <p>
                  RX receives serial data, while TX transmits serial data.
                  These connections are useful for communicating with
                  computers and compatible electronic modules.
                </p>
              </div>
            </div>

            <div className="warning-panel">
              <strong>Power supply caution</strong>
              <p>
                Check the board documentation and the requirements of every
                connected module. Never connect a motor directly to an
                Arduino power pin or digital output.
              </p>
            </div>
          </section>

          <section className="lesson-section" id="components">
            <div className="section-kicker">07 — HARDWARE INTERACTION</div>
            <h2>How Arduino Interacts with Components</h2>

            <p>
              Arduino does not work alone. It becomes part of a larger
              electronic system by receiving signals from inputs and
              controlling outputs.
            </p>

            <div className="circuit-elements-grid">
              <div className="element-card">
                <div className="element-symbol">IN</div>
                <h3>Sensors</h3>
                <p>Provide information about temperature, distance, light or motion.</p>
              </div>
              <div className="element-card">
                <div className="element-symbol">CTRL</div>
                <h3>Arduino</h3>
                <p>Processes sensor information and decides what action to perform.</p>
              </div>
              <div className="element-card">
                <div className="element-symbol">OUT</div>
                <h3>Actuators</h3>
                <p>Convert electrical control signals into physical actions such as movement.</p>
              </div>
            </div>

            <h3 className="subheading">Example: automatic fan control</h3>
            <p>
              A temperature sensor measures the environment. Arduino reads
              the measurement and controls a motor driver to switch a fan
              on when the temperature exceeds a programmed threshold.
            </p>

            <div className="relationship-diagram">
              <div className="relationship-item voltage-item">
                <strong>°C</strong>
                <span>Sensor</span>
              </div>
              <span className="relationship-arrow">→</span>
              <div className="relationship-item current-item">
                <strong>MCU</strong>
                <span>Arduino</span>
              </div>
              <span className="relationship-arrow">→</span>
              <div className="relationship-item resistance-item">
                <strong>DC</strong>
                <span>Motor</span>
              </div>
            </div>

            <p className="diagram-caption">
              A simplified control system: sensor → controller → actuator.
            </p>
          </section>

          <section className="lesson-section" id="first-circuit">
            <div className="section-kicker">08 — FIRST PRACTICAL PROJECT</div>
            <h2>Build Your First Arduino Circuit</h2>

            <p>
              A classic first project is the blinking LED. Arduino turns
              an LED on, waits for one second, turns it off and waits again.
            </p>

            <img
              className="lesson-component-image"
             src="/images/arduino/arduino-led-circuit.svg"
              alt="Arduino Uno LED blink circuit"
              loading="lazy"
            />

            <h3 className="subheading">Components required</h3>

            <div className="application-list">
              <div>
                <span>01</span>
                <div>
                  <strong>Arduino Uno R3</strong>
                  <p>The programmable controller.</p>
                </div>
              </div>
              <div>
                <span>02</span>
                <div>
                  <strong>LED</strong>
                  <p>The visual output component.</p>
                </div>
              </div>
              <div>
                <span>03</span>
                <div>
                  <strong>220 Ω resistor</strong>
                  <p>Limits the current through the LED.</p>
                </div>
              </div>
              <div>
                <span>04</span>
                <div>
                  <strong>Breadboard and jumper wires</strong>
                  <p>Allow the components to be connected without soldering.</p>
                </div>
              </div>
            </div>

            <h3 className="subheading">Arduino code</h3>

            <div className="calculation-panel">
              <div className="calculation-step">
                <span>BLINK LED PROGRAM</span>
                <pre className="arduino-code">{`const int ledPin = 13;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000);

  digitalWrite(ledPin, LOW);
  delay(1000);
}`}</pre>
              </div>
            </div>

            <h3 className="subheading">How does the code work?</h3>

            <div className="application-list">
              <div>
                <span>01</span>
                <div>
                  <strong>const int ledPin = 13;</strong>
                  <p>Creates a constant that identifies the LED output pin.</p>
                </div>
              </div>
              <div>
                <span>02</span>
                <div>
                  <strong>setup()</strong>
                  <p>Runs once and configures the selected pin as an output.</p>
                </div>
              </div>
              <div>
                <span>03</span>
                <div>
                  <strong>digitalWrite(ledPin, HIGH)</strong>
                  <p>Sets the output pin to a HIGH logic level.</p>
                </div>
              </div>
              <div>
                <span>04</span>
                <div>
                  <strong>delay(1000)</strong>
                  <p>Pauses the program for approximately 1000 milliseconds.</p>
                </div>
              </div>
              <div>
                <span>05</span>
                <div>
                  <strong>digitalWrite(ledPin, LOW)</strong>
                  <p>Sets the output pin to a LOW logic level and turns the LED off.</p>
                </div>
              </div>
              <div>
                <span>06</span>
                <div>
                  <strong>loop()</strong>
                  <p>Repeats the instructions continuously while the board is running.</p>
                </div>
              </div>
            </div>

            <div className="info-panel">
              <div className="info-panel-icon">ⓘ</div>
              <div>
                <strong>Using the built-in LED</strong>
                <p>
                  On the classic Uno R3, the built-in LED is connected to
                  digital pin 13. You can use it for this first software
                  demonstration without adding an external LED.
                </p>
              </div>
            </div>
          </section>

          <section className="lesson-section" id="mistakes">
            <div className="section-kicker">09 — ENGINEERING PRACTICE</div>
            <h2>Common Arduino Mistakes</h2>

            <div className="mistakes-list">
              <div>
                <span>!</span>
                <p>
                  <strong>Connecting a motor directly to an Arduino pin.</strong>
                  Motors require a suitable driver circuit because they draw
                  more current than a digital pin can safely provide.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Forgetting the common ground.</strong>
                  External circuits generally need a shared ground reference
                  when communicating with Arduino.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Applying excessive voltage to an input.</strong>
                  Input pins must stay within the board's permitted electrical
                  limits.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Using the wrong pin configuration.</strong>
                  A pin configured as INPUT cannot be expected to drive an
                  external output device.
                </p>
              </div>
              <div>
                <span>!</span>
                <p>
                  <strong>Ignoring current-limiting resistors.</strong>
                  LEDs and other components must be connected using
                  appropriate circuit protection.
                </p>
              </div>
            </div>

            <div className="safety-panel">
              <strong>Electrical safety</strong>
              <p>
                Start with low-voltage circuits. Disconnect power before
                changing wiring. Check component datasheets and use a
                suitable motor driver or transistor circuit when controlling
                motors and other higher-current loads.
              </p>
            </div>
          </section>

          <section className="lesson-section quiz-section" id="quiz">
            <div className="section-kicker">10 — TEST YOUR KNOWLEDGE</div>
            <h2>Knowledge Check</h2>

            <p>
              Test what you have learned about microcontrollers and Arduino.
              Select one answer for each question and submit your answers
              to see your result.
            </p>

            <div className="quiz-header">
              <span>ARDUINO FUNDAMENTALS QUIZ</span>
              <span>
                {Object.keys(answers).length} / {questions.length} ANSWERED
              </span>
            </div>

            {questions.map((question, index) => (
              <div className="quiz-question" key={index}>
                <div className="question-number">
                  QUESTION 0{index + 1}
                </div>

                <h3>{question.question}</h3>

                <div className="quiz-options">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[index] === optionIndex;
                    const isCorrect = question.correct === optionIndex;

                    let optionClass = selected ? "selected" : "";

                    if (submitted && isCorrect) {
                      optionClass += " correct";
                    }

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
                    ? "Excellent work! You have mastered the Arduino fundamentals."
                    : score >= 3
                    ? "Good job! Review the explanations to strengthen your knowledge."
                    : "Keep learning. Review the lesson and try the quiz again."}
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
                <strong>You reached the end of Lesson 03</strong>
                <p>You are ready to explore practical Arduino projects.</p>
              </div>
            </div>

            <Link href="/learn/building-your-first-circuit">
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
