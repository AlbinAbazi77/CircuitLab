
"use client";

import Link from "next/link";
import { useState } from "react";
import "../introduction-to-electronics/lesson.css";

const questions = [
  {
    question: "What is required for a basic electrical circuit to work?",
    options: [
      "An open path",
      "A closed conductive path",
      "Only a resistor",
      "Only a battery",
    ],
    correct: 1,
    explanation:
      "A basic circuit needs a complete, closed path for electric current to flow.",
  },
  {
    question: "What is the main purpose of a breadboard?",
    options: [
      "To generate electricity",
      "To measure voltage",
      "To build circuits without soldering",
      "To store electrical energy",
    ],
    correct: 2,
    explanation:
      "A breadboard allows you to connect electronic components without soldering.",
  },
  {
    question: "Why do we use a resistor with an LED?",
    options: [
      "To increase the LED voltage",
      "To limit the current",
      "To reverse the LED polarity",
      "To store current",
    ],
    correct: 1,
    explanation:
      "A resistor limits current and helps protect the LED from excessive current.",
  },
  {
    question: "Which LED leg is the anode?",
    options: [
      "The shorter leg",
      "The flat side",
      "The longer leg",
      "Both legs",
    ],
    correct: 2,
    explanation:
      "The longer leg is normally the anode (+), while the shorter leg is the cathode (-).",
  },
  {
    question: "Which Arduino function sets a pin as an output?",
    options: [
      "digitalWrite()",
      "analogRead()",
      "pinMode()",
      "delay()",
    ],
    correct: 2,
    explanation:
      "pinMode(pin, OUTPUT) configures a digital pin as an output.",
  },
  {
    question: "What happens when an LED is connected with reversed polarity?",
    options: [
      "It becomes brighter",
      "It normally does not light up",
      "It changes color",
      "It increases the supply voltage",
    ],
    correct: 1,
    explanation:
      "An LED is a polarized component. It normally blocks current when connected in reverse.",
  },
  {
    question: "What does digitalWrite(13, HIGH) do?",
    options: [
      "Reads analog voltage",
      "Turns digital pin 13 HIGH",
      "Turns off the Arduino",
      "Measures current",
    ],
    correct: 1,
    explanation:
      "digitalWrite(13, HIGH) sets digital pin 13 to its HIGH logic state.",
  },
  {
    question: "What is the purpose of a traffic light project?",
    options: [
      "To practice controlling multiple outputs",
      "To measure temperature",
      "To store data",
      "To generate AC power",
    ],
    correct: 0,
    explanation:
      "A traffic light project helps you practice controlling multiple LEDs in a sequence.",
  },
];

const arduinoCode = `const int ledPin = 13;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000);

  digitalWrite(ledPin, LOW);
  delay(1000);
}`;

const trafficCode = `const int redLED = 8;
const int yellowLED = 9;
const int greenLED = 10;

void setup() {
  pinMode(redLED, OUTPUT);
  pinMode(yellowLED, OUTPUT);
  pinMode(greenLED, OUTPUT);
}

void loop() {
  digitalWrite(redLED, HIGH);
  delay(3000);
  digitalWrite(redLED, LOW);

  digitalWrite(greenLED, HIGH);
  delay(3000);
  digitalWrite(greenLED, LOW);

  digitalWrite(yellowLED, HIGH);
  delay(1000);
  digitalWrite(yellowLED, LOW);
}`;

export default function BuildingYourFirstCircuit() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const score = answers.reduce(
    (total, answer, index) =>
      total + (answer === questions[index].correct ? 1 : 0),
    0
  );

  const completed = answers.filter(
    (answer) => answer !== undefined
  ).length;

  function selectAnswer(questionIndex: number, optionIndex: number) {
    if (submitted) return;

    setAnswers((previous) => {
      const updated = [...previous];
      updated[questionIndex] = optionIndex;
      return updated;
    });
  }

  function submitQuiz() {
    if (completed === questions.length) {
      setSubmitted(true);
    }
  }

  function restartQuiz() {
    setAnswers([]);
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

        <span className="lesson-topbar-label">
          ELECTRONICS LEARNING PATH
        </span>

        <Link href="/editor" className="lesson-workspace-link">
          Open Workspace ↗
        </Link>
      </header>

      <div className="lesson-layout">
        <aside className="lesson-sidebar">
          <div className="lesson-sidebar-heading">
            YOUR LEARNING PATH
          </div>

          <div className="lesson-progress-info">
            <span>Lesson 04 of 08</span>
            <span>50%</span>
          </div>

          <div className="lesson-progress-track">
            <div
              className="lesson-progress-fill"
              style={{ width: "50%" }}
            />
          </div>

          <nav className="lesson-nav">
            <Link href="/learn/introduction-to-electronics">
              <span>01</span>
              Introduction to Electronics
            </Link>

            <Link href="/learn/electronic-components">
              <span>02</span>
              Electronic Components
            </Link>

            <Link href="/learn/getting-started-with-arduino">
              <span>03</span>
              Getting Started with Arduino
            </Link>

            <a href="#top" className="active">
              <span>04</span>
              Building Your First Circuit
            </a>

            <div className="lesson-nav-upcoming">
              <span>05</span>
              Sensors & Measurements
            </div>

            <div className="lesson-nav-upcoming">
              <span>06</span>
              Motors & Actuators
            </div>

            <div className="lesson-nav-upcoming">
              <span>07</span>
              Programming Fundamentals
            </div>

            <div className="lesson-nav-upcoming">
              <span>08</span>
              Final Projects
            </div>
          </nav>

          <div className="lesson-sidebar-bottom">
            <span>LEARNING BY DOING</span>
            <p>
              Understand the theory. Build the circuit. Experiment.
            </p>
            <Link href="/editor">
              Explore Workspace →
            </Link>
          </div>
        </aside>

        <article className="lesson-content" id="top">
          <div className="lesson-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Learn Electronics</span>
            <span>/</span>
            <span>Lesson 04</span>
          </div>

          <section className="lesson-hero">
            <div className="lesson-hero-tag">
              <span>04</span> PRACTICAL LEARNING
            </div>

            <h1>Building Your First Circuit</h1>

            <p>
              Move from understanding electronic components to building
              real circuits. Learn how connections work, explore the
              breadboard and put your knowledge into practice.
            </p>

            <div className="lesson-hero-meta">
              <span>◷ 35–45 MIN</span>
              <span>▤ THEORY + PRACTICE</span>
              <span>⌘ BEGINNER</span>
            </div>
          </section>

          {/* SECTION 01 */}
          <section className="lesson-section" id="introduction">
            <div className="lesson-section-heading">
              <span>01</span>
              <div>
                <div className="lesson-eyebrow">THE FUNDAMENTALS</div>
                <h2>Understanding an Electrical Circuit</h2>
              </div>
            </div>

            <p>
              An electrical circuit is a complete path that allows electric
              current to flow from a power source, through connected
              components and back to the source.
            </p>

            <div className="lesson-concept-grid">
              <div className="lesson-concept-card">
                <span className="lesson-concept-icon">⚡</span>
                <h3>Power Source</h3>
                <p>
                  Provides the electrical energy needed to operate a
                  circuit, such as a battery or regulated power supply.
                </p>
              </div>

              <div className="lesson-concept-card">
                <span className="lesson-concept-icon">⌁</span>
                <h3>Conductors</h3>
                <p>
                  Wires and conductive paths connect components and allow
                  electric current to flow.
                </p>
              </div>

              <div className="lesson-concept-card">
                <span className="lesson-concept-icon">◉</span>
                <h3>Load</h3>
                <p>
                  A component that uses electrical energy, such as an LED,
                  motor or buzzer.
                </p>
              </div>
            </div>

            <h3>Open Circuit vs. Closed Circuit</h3>

            <p>
              A closed circuit has a complete conductive path. An open
              circuit contains a break, so current cannot flow through the
              intended path.
            </p>

            <div className="lesson-two-column">
              <div className="lesson-info-card">
                <span className="lesson-status-badge">
                  CLOSED CIRCUIT
                </span>
                <div className="lesson-circuit-symbol">
                  + ─── 💡 ─── −
                </div>
                <h3>Complete Connection</h3>
                <p>
                  The path is complete, allowing current to flow and the
                  connected load to operate.
                </p>
              </div>

              <div className="lesson-info-card">
                <span className="lesson-status-badge warning">
                  OPEN CIRCUIT
                </span>
                <div className="lesson-circuit-symbol">
                  + ── / ── 💡 ── −
                </div>
                <h3>Broken Connection</h3>
                <p>
                  The path is interrupted. Current cannot flow through the
                  intended circuit.
                </p>
              </div>
            </div>

            <div className="lesson-note">
              <strong>Important principle</strong>
              A voltage source creates an electrical potential difference.
              Current flows when a suitable closed path is available.
            </div>
          </section>

          {/* SECTION 02 */}
          <section className="lesson-section" id="breadboard">
            <div className="lesson-section-heading">
              <span>02</span>
              <div>
                <div className="lesson-eyebrow">
                  YOUR BUILDING PLATFORM
                </div>
                <h2>Understanding the Breadboard</h2>
              </div>
            </div>

            <p>
              A breadboard is a reusable prototyping board that allows
              electronic components to be connected without soldering.
              It is commonly used for testing circuits and learning
              electronics.
            </p>

            <img
              className="lesson-component-image"
              src="/images/arduino/breadboard-connections.svg"
              alt="Breadboard internal rows and power rail connections"
              loading="lazy"
            />

            <div className="lesson-concept-grid">
              <div className="lesson-concept-card">
                <h3>Terminal Strips</h3>
                <p>
                  On a typical solderless breadboard, groups of five holes
                  on each side of the center gap are electrically connected.
                </p>
              </div>

              <div className="lesson-concept-card">
                <h3>Power Rails</h3>
                <p>
                  Long side rails are commonly used to distribute positive
                  voltage and ground across the board.
                </p>
              </div>

              <div className="lesson-concept-card">
                <h3>Center Channel</h3>
                <p>
                  The center gap separates the two terminal strips and
                  allows many dual-inline package components to fit across
                  the board.
                </p>
              </div>
            </div>

            <div className="lesson-note">
              <strong>Remember</strong>
              Breadboard layouts can vary. Always check the connection
              pattern of your specific board. Some power rails are split
              in the middle and need an additional jumper wire.
            </div>
          </section>

          {/* SECTION 03 */}
          <section className="lesson-section" id="first-led">
            <div className="lesson-section-heading">
              <span>03</span>
              <div>
                <div className="lesson-eyebrow">GUIDED BUILD</div>
                <h2>Building Your First LED Circuit</h2>
              </div>
            </div>

            <p>
              Let's build a simple LED circuit using a 5V power source,
              a resistor and an LED. This is one of the most important
              beginner electronics experiments.
            </p>

            <img
              className="lesson-component-image"
              src="/images/arduino/arduino-led-circuit.svg"
              alt="LED and resistor circuit connected to a power source"
              loading="lazy"
            />

            <h3>Components Required</h3>

            <div className="lesson-concept-grid">
              <div className="lesson-concept-card">
                <span className="lesson-concept-icon">🔴</span>
                <h3>LED</h3>
                <p>
                  Produces light when current flows in the correct direction.
                </p>
              </div>

              <div className="lesson-concept-card">
                <span className="lesson-concept-icon">▱</span>
                <h3>220Ω Resistor</h3>
                <p>
                  Limits current to help protect the LED.
                </p>
              </div>

              <div className="lesson-concept-card">
                <span className="lesson-concept-icon">▦</span>
                <h3>Breadboard</h3>
                <p>
                  Allows us to connect the circuit without soldering.
                </p>
              </div>

              <div className="lesson-concept-card">
                <span className="lesson-concept-icon">🔋</span>
                <h3>5V Supply</h3>
                <p>
                  Provides the voltage needed to power the circuit.
                </p>
              </div>
            </div>

            <h3>Understanding LED Polarity</h3>

            <p>
              An LED is a polarized component. It must be connected in
              the correct direction to operate normally.
            </p>

            <div className="lesson-two-column">
              <div className="lesson-info-card">
                <span className="lesson-status-badge">
                  ANODE (+)
                </span>
                <h3>Longer Leg</h3>
                <p>The positive terminal of the LED.</p>
              </div>

              <div className="lesson-info-card">
                <span className="lesson-status-badge warning">
                  CATHODE (−)
                </span>
                <h3>Shorter Leg</h3>
                <p>The negative terminal of the LED.</p>
              </div>
            </div>

            <h3>Step-by-Step Construction</h3>

            <ol className="lesson-steps">
              <li>
                <strong>Place the LED.</strong>
                Insert its legs into separate connected breadboard rows,
                keeping the anode and cathode apart.
              </li>
              <li>
                <strong>Connect the resistor.</strong>
                Connect a 220Ω resistor in series with the LED.
              </li>
              <li>
                <strong>Connect the power source.</strong>
                Connect the positive supply through the resistor to the
                LED anode.
              </li>
              <li>
                <strong>Complete the circuit.</strong>
                Connect the LED cathode to the supply ground.
              </li>
              <li>
                <strong>Test the circuit.</strong>
                Apply the appropriate 5V supply and observe the LED.
              </li>
            </ol>

            <div className="lesson-formula-card">
              <div className="lesson-eyebrow">
                PRACTICAL CALCULATION
              </div>
              <h3>Calculate the LED Current</h3>
              <p>
                Assume a 5V supply, a red LED with a 2V forward voltage
                and a 220Ω resistor.
              </p>
              <div className="lesson-formula">
                I = (V<sub>s</sub> − V<sub>f</sub>) / R
              </div>
              <div className="lesson-formula">
                I = (5 − 2) / 220
              </div>
              <div className="lesson-result">
                <span>Calculated current</span>
                <strong>13.6 mA</strong>
              </div>
              <p>
                This is a simplified calculation. Actual LED current depends
                on the component characteristics and supply voltage.
              </p>
            </div>
          </section>

          {/* SECTION 04 */}
          <section className="lesson-section" id="arduino">
            <div className="lesson-section-heading">
              <span>04</span>
              <div>
                <div className="lesson-eyebrow">
                  MICROCONTROLLER PRACTICE
                </div>
                <h2>Building an Arduino LED Circuit</h2>
              </div>
            </div>

            <p>
              Arduino allows us to control electronic components using
              programs. Instead of simply connecting an LED to a power
              source, we can control when it turns on and off.
            </p>

            <img
              className="lesson-component-image"
              src="/images/arduino/arduino-uno-r3.jpg"
              alt="Arduino Uno R3 development board"
              loading="lazy"
            />

            <h3>Understanding the Code</h3>

            <div className="lesson-code-card">
              <div className="lesson-code-header">
                <span>ARDUINO IDE</span>
                <span>BLINK.ino</span>
              </div>
              <pre>
                <code>{arduinoCode}</code>
              </pre>
            </div>

            <div className="lesson-concept-grid">
              <div className="lesson-concept-card">
                <h3>pinMode()</h3>
                <p>Configures a pin as INPUT or OUTPUT.</p>
              </div>

              <div className="lesson-concept-card">
                <h3>digitalWrite()</h3>
                <p>Sets a digital output to HIGH or LOW.</p>
              </div>

              <div className="lesson-concept-card">
                <h3>delay()</h3>
                <p>
                  Pauses the program for a specified number of milliseconds.
                </p>
              </div>
            </div>

            <div className="lesson-note">
              <strong>Hardware note</strong>
              This example uses the Uno R3 built-in LED on pin 13.
              For an external LED, use a suitable series resistor and
              connect it to a correctly configured output pin.
            </div>
          </section>

          {/* SECTION 05 */}
          <section className="lesson-section" id="experiments">
            <div className="lesson-section-heading">
              <span>05</span>
              <div>
                <div className="lesson-eyebrow">
                  LEARN BY EXPERIMENTING
                </div>
                <h2>Practical Experiments</h2>
              </div>
            </div>

            <p>
              Once your first circuit works, experiment with different
              components and connections. Small changes help you understand
              how electronic circuits behave.
            </p>

            <div className="lesson-experiment-list">
              <div className="lesson-experiment">
                <span>01</span>
                <div>
                  <h3>Change LED Brightness</h3>
                  <p>
                    Compare different resistor values and observe how
                    the current and LED brightness change.
                  </p>
                  <span>LED · Resistors · Power Supply</span>
                </div>
              </div>

              <div className="lesson-experiment">
                <span>02</span>
                <div>
                  <h3>Control an LED with a Button</h3>
                  <p>
                    Use a push button as an input to control an LED.
                  </p>
                  <span>Arduino · LED · Push Button</span>
                </div>
              </div>

              <div className="lesson-experiment">
                <span>03</span>
                <div>
                  <h3>Connect Multiple LEDs</h3>
                  <p>
                    Build a circuit with multiple LEDs and understand
                    how individual current-limiting resistors are used.
                  </p>
                  <span>LEDs · Resistors · Breadboard</span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 06 */}
          <section className="lesson-section" id="troubleshooting">
            <div className="lesson-section-heading">
              <span>06</span>
              <div>
                <div className="lesson-eyebrow">DEBUG YOUR CIRCUIT</div>
                <h2>Troubleshooting & Safety</h2>
              </div>
            </div>

            <div className="lesson-concept-grid">
              <div className="lesson-concept-card">
                <h3>LED Does Not Turn On</h3>
                <p>
                  Check LED polarity, resistor connections, breadboard
                  rows and the power supply.
                </p>
              </div>

              <div className="lesson-concept-card">
                <h3>Incorrect Connections</h3>
                <p>
                  Make sure component legs are placed in the intended
                  electrically connected rows.
                </p>
              </div>

              <div className="lesson-concept-card">
                <h3>Short Circuits</h3>
                <p>
                  Check that positive and ground are not accidentally
                  connected directly together.
                </p>
              </div>
            </div>

            <div className="lesson-note warning">
              <strong>Electrical Safety</strong>
              Always disconnect power before changing wiring. Start with
              low-voltage, current-limited supplies. Never connect a
              breadboard circuit directly to mains electricity.
            </div>
          </section>

          {/* SECTION 07 */}
          <section className="lesson-section" id="challenge">
            <div className="lesson-section-heading">
              <span>07</span>
              <div>
                <div className="lesson-eyebrow">
                  FINAL PRACTICAL CHALLENGE
                </div>
                <h2>Build a Traffic Light</h2>
              </div>
            </div>

            <img
              className="lesson-component-image"
              src="/images/arduino/traffic-light-circuit.svg"
              alt="Arduino traffic light circuit with red yellow and green LEDs"
              loading="lazy"
            />

            <p>
              Your final challenge is to build a simple traffic light
              system using an Arduino Uno and three LEDs.
            </p>

            <h3>Required Components</h3>

            <ul className="lesson-bullet-list">
              <li>1 × Arduino Uno</li>
              <li>1 × Red LED</li>
              <li>1 × Yellow LED</li>
              <li>1 × Green LED</li>
              <li>3 × Current-limiting resistors</li>
              <li>1 × Breadboard</li>
              <li>Jumper wires</li>
            </ul>

            <h3>Example Arduino Program</h3>

            <div className="lesson-code-card">
              <div className="lesson-code-header">
                <span>ARDUINO IDE</span>
                <span>TRAFFIC_LIGHT.ino</span>
              </div>
              <pre>
                <code>{trafficCode}</code>
              </pre>
            </div>

            <div className="lesson-note">
              <strong>Your mission</strong>
              Build the circuit, upload the program and make the three
              lights operate in sequence. Use one suitable resistor for
              each external LED.
            </div>

            <Link href="/editor" className="lesson-primary-button">
              Open CircuitLab Workspace ↗
            </Link>
          </section>

          {/* SECTION 08 */}
          <section className="lesson-section" id="quiz">
            <div className="lesson-section-heading">
              <span>08</span>
              <div>
                <div className="lesson-eyebrow">
                  TEST YOUR KNOWLEDGE
                </div>
                <h2>Knowledge Check</h2>
              </div>
            </div>

            <p>
              Answer all eight questions to check your understanding
              of circuit construction and practical electronics.
            </p>

            <div className="lesson-quiz">
              <div className="lesson-quiz-header">
                <span>LESSON 04 QUIZ</span>
                <span>
                  {completed} / {questions.length} ANSWERED
                </span>
              </div>

              <div className="lesson-quiz-progress">
                <div
                  style={{
                    width: `${(completed / questions.length) * 100}%`,
                  }}
                />
              </div>

              {questions.map((question, questionIndex) => (
                <div
                  className="lesson-question"
                  key={questionIndex}
                >
                  <h3>
                    {String(questionIndex + 1).padStart(2, "0")}.{" "}
                    {question.question}
                  </h3>

                  <div className="lesson-options">
                    {question.options.map((option, optionIndex) => {
                      const selected =
                        answers[questionIndex] === optionIndex;

                      const correct =
                        question.correct === optionIndex;

                      let className = "lesson-option";

                      if (selected) className += " selected";
                      if (submitted && correct) className += " correct";

                      if (submitted && selected && !correct) {
                        className += " incorrect";
                      }

                      return (
                        <button
                          type="button"
                          key={optionIndex}
                          className={className}
                          onClick={() =>
                            selectAnswer(questionIndex, optionIndex)
                          }
                          disabled={submitted}
                        >
                          <span>
                            {String.fromCharCode(65 + optionIndex)}
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="lesson-explanation">
                      <strong>
                        {answers[questionIndex] === question.correct
                          ? "Correct!"
                          : "Not quite."}
                      </strong>
                      <p>{question.explanation}</p>
                    </div>
                  )}
                </div>
              ))}

              {!submitted ? (
                <button
                  type="button"
                  className="lesson-primary-button"
                  onClick={submitQuiz}
                  disabled={completed !== questions.length}
                >
                  Submit Answers →
                </button>
              ) : (
                <div className="lesson-quiz-result">
                  <span>YOUR RESULT</span>
                  <strong>
                    {score} / {questions.length}
                  </strong>
                  <p>
                    {score === questions.length
                      ? "Excellent! You have mastered this lesson."
                      : score >= 6
                      ? "Great work! You have a good understanding of circuit building."
                      : "Keep practicing! Review the lesson and try again."}
                  </p>

                  <button
                    type="button"
                    className="lesson-primary-button"
                    onClick={restartQuiz}
                  >
                    Try Again ↻
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* COMPLETION */}
          <footer className="lesson-completion">
            <div className="lesson-completion-icon">✓</div>

            <div>
              <div className="lesson-eyebrow">
                LESSON 04 COMPLETE
              </div>

              <h2>Ready to Build More?</h2>

              <p>
                You have explored circuit fundamentals and learned
                how to build your first electronic projects.
                Keep experimenting and developing your skills.
              </p>
            </div>

            <Link href="/editor" className="lesson-primary-button">
              Explore Workspace ↗
            </Link>
          </footer>

          <div className="lesson-footer">
            <Link href="/">← Back to Learning Library</Link>
            <span>
              CIRCUITLAB · WHERE ENGINEERING MEETS INTELLIGENCE
            </span>
          </div>
        </article>
      </div>
    </main>
  );
}
