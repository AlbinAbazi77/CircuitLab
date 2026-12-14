
"use client";

import Link from "next/link";
import { useState } from "react";
import "./lesson.css";

const questions = [
  {
    question: "What does voltage represent in an electrical circuit?",
    options: [
      "The flow of electric charge",
      "The electrical potential difference between two points",
      "The opposition to current flow",
      "The amount of electrical power",
    ],
    correct: 1,
    explanation:
      "Voltage is the electrical potential difference between two points. It provides the energy per unit charge that drives current through a circuit.",
  },
  {
    question: "Which unit is used to measure electric current?",
    options: ["Volt (V)", "Ohm (Ω)", "Ampere (A)", "Watt (W)"],
    correct: 2,
    explanation:
      "Electric current is measured in amperes (A). One ampere represents one coulomb of charge passing a point each second.",
  },
  {
    question: "A 5 V supply is connected across a 220 Ω resistor. What is the current?",
    options: ["0.1 A", "0.0227 A", "2.2 A", "220 A"],
    correct: 1,
    explanation:
      "Using Ohm's Law: I = V / R = 5 / 220 ≈ 0.0227 A, or 22.7 mA.",
  },
  {
    question: "What happens to total resistance when resistors are connected in series?",
    options: [
      "It decreases",
      "It becomes zero",
      "The resistances add together",
      "It stays equal to the smallest resistor",
    ],
    correct: 2,
    explanation:
      "In a series circuit, total resistance is the sum of all individual resistances: Rtotal = R1 + R2 + ...",
  },
  {
    question: "Which instrument is used to measure voltage?",
    options: ["Ammeter", "Voltmeter", "Thermometer", "Oscillator"],
    correct: 1,
    explanation:
      "A voltmeter measures the potential difference between two points. It is connected in parallel with the component being measured.",
  },
];

const concepts = [
  {
    number: "01",
    title: "Voltage",
    symbol: "V",
    unit: "Volt (V)",
    description:
      "Voltage is the electrical potential difference between two points. It represents the energy available to move electric charge through a circuit.",
    example: "A 9 V battery provides a potential difference of 9 volts between its terminals.",
  },
  {
    number: "02",
    title: "Current",
    symbol: "I",
    unit: "Ampere (A)",
    description:
      "Current is the rate at which electric charge flows through a conductor. In a typical metal wire, this flow is carried by electrons.",
    example: "A current of 0.02 A is equal to 20 milliamperes (mA).",
  },
  {
    number: "03",
    title: "Resistance",
    symbol: "R",
    unit: "Ohm (Ω)",
    description:
      "Resistance describes how strongly a component opposes the flow of electric current. Resistors are used to control current and divide voltage.",
    example: "A 220 Ω resistor limits the current flowing through an LED.",
  },
];

export default function IntroductionToElectronics() {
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
              <span>01 / 08</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" />
            </div>
          </div>

          <span className="sidebar-label topics-label">LESSON CONTENTS</span>
          <a href="#introduction" className="sidebar-link active">01. Introduction</a>
          <a href="#fundamentals" className="sidebar-link">02. Core Concepts</a>
          <a href="#ohms-law" className="sidebar-link">03. Ohm&apos;s Law</a>
          <a href="#circuit-elements" className="sidebar-link">04. Circuit Elements</a>
          <a href="#circuit-types" className="sidebar-link">05. Circuit Types</a>
          <a href="#applications" className="sidebar-link">06. Applications</a>
          <a href="#mistakes" className="sidebar-link">07. Common Mistakes</a>
          <a href="#quiz" className="sidebar-link">08. Knowledge Check</a>

          <div className="sidebar-note">
            <span className="note-icon">✦</span>
            <strong>Learning tip</strong>
            <p>Take your time. Understanding the fundamentals makes every advanced topic easier.</p>
          </div>
        </aside>

        <article className="lesson-content">
          <div className="lesson-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Learn Electronics</span>
            <span>/</span>
            <span>Fundamentals</span>
          </div>

          <section className="lesson-hero" id="introduction">
            <div className="lesson-eyebrow">
              <span>01</span>
              <span>ϟ</span>
              ELECTRONICS FUNDAMENTALS
            </div>
            <h1>Introduction to <span>Electronics</span></h1>
            <p className="lesson-lead">
              Discover the principles behind electronic circuits. Learn how
              voltage, current and resistance work together to make modern
              electronic systems possible.
            </p>
            <div className="lesson-meta">
              <span>◷ 15–20 min</span>
              <span>▤ Beginner level</span>
              <span>✦ 5 questions</span>
            </div>
          </section>

          <section className="lesson-section">
            <div className="section-kicker">01 — OVERVIEW</div>
            <h2>What is Electronics?</h2>
            <p>
              Electronics is the branch of science and engineering concerned
              with controlling the movement of electrical charge through
              components and circuits. It allows us to process information,
              control machines, measure physical quantities and communicate
              with the world around us.
            </p>
            <p>
              Electronic systems are built from components such as resistors,
              capacitors, diodes, transistors, sensors and integrated circuits.
              These components work together to perform specific functions.
            </p>

            <div className="info-panel">
              <div className="info-panel-icon">ⓘ</div>
              <div>
                <strong>Why is this important?</strong>
                <p>
                  Electronics is a foundation of mechatronics. Robots,
                  automation systems, motor controllers and embedded devices
                  all depend on electronic circuits.
                </p>
              </div>
            </div>
          </section>

          <section className="lesson-section" id="fundamentals">
            <div className="section-kicker">02 — THE THREE FUNDAMENTALS</div>
            <h2>Voltage, Current &amp; Resistance</h2>
            <p>
              Almost every basic electrical circuit can be understood by
              studying three fundamental quantities.
            </p>

            <div className="concept-grid">
              {concepts.map((concept) => (
                <div className="concept-card" key={concept.number}>
                  <div className="concept-top">
                    <span>{concept.number} / FUNDAMENTAL</span>
                    <span className="concept-symbol">{concept.symbol}</span>
                  </div>
                  <h3>{concept.title}</h3>
                  <span className="concept-unit">{concept.unit}</span>
                  <p>{concept.description}</p>
                  <div className="concept-example">
                    <strong>Example</strong>
                    <p>{concept.example}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="subheading">How are they related?</h3>
            <p>
              Voltage drives current through a circuit, while resistance
              limits how much current can flow. Their relationship is described
              by Ohm&apos;s Law.
            </p>

            <div className="relationship-diagram">
              <div className="relationship-item voltage-item">
                <strong>V</strong>
                <span>Voltage</span>
              </div>
              <span className="relationship-arrow">→</span>
              <div className="relationship-item current-item">
                <strong>I</strong>
                <span>Current</span>
              </div>
              <span className="relationship-arrow">←</span>
              <div className="relationship-item resistance-item">
                <strong>R</strong>
                <span>Resistance</span>
              </div>
            </div>
            <p className="diagram-caption">
              Voltage, current and resistance are connected through Ohm&apos;s Law.
            </p>
          </section>

          <section className="lesson-section" id="ohms-law">
            <div className="section-kicker">03 — ESSENTIAL FORMULA</div>
            <h2>Understanding Ohm&apos;s Law</h2>
            <p>
              Ohm&apos;s Law describes the relationship between voltage,
              current and resistance in an ohmic conductor under constant
              physical conditions.
            </p>

            <div className="formula-panel">
              <span className="formula-label">OHM&apos;S LAW</span>
              <div className="main-formula">V = I × R</div>
              <div className="formula-variations">
                <span>I = V / R</span>
                <span>R = V / I</span>
              </div>
            </div>

            <div className="formula-definitions">
              <div><strong>V</strong><span>Voltage (Volts)</span></div>
              <div><strong>I</strong><span>Current (Amperes)</span></div>
              <div><strong>R</strong><span>Resistance (Ohms)</span></div>
            </div>

            <h3 className="subheading">Worked example: LED circuit</h3>
            <p>
              Imagine connecting an LED and a 220 Ω resistor to a 5 V DC
              supply. For this simplified calculation, assume the LED forward
              voltage is 2 V.
            </p>

            <div className="calculation-panel">
              <div className="calculation-step">
                <span>GIVEN VALUES</span>
                <p>Supply voltage = 5 V</p>
                <p>LED forward voltage = 2 V</p>
                <p>Resistor = 220 Ω</p>
              </div>
              <div className="calculation-step">
                <span>STEP 01 — RESISTOR VOLTAGE</span>
                <div className="calculation-equation">V<sub>R</sub> = 5 − 2 = 3 V</div>
              </div>
              <div className="calculation-step">
                <span>STEP 02 — APPLY OHM&apos;S LAW</span>
                <div className="calculation-equation">I = 3 / 220</div>
              </div>
              <div className="calculation-result">
                <span>CALCULATED CURRENT</span>
                <strong>13.6 mA</strong>
                <p>The estimated current through the LED is approximately 13.6 milliamperes.</p>
              </div>
            </div>

            <div className="warning-panel">
              <strong>Engineering note</strong>
              <p>
                Always check the LED&apos;s datasheet and the resistor&apos;s
                power rating. This calculation assumes a constant LED forward
                voltage; the actual value varies with the LED and operating
                current.
              </p>
            </div>
          </section>

          <section className="lesson-section" id="circuit-elements">
            <div className="section-kicker">04 — CIRCUIT STRUCTURE</div>
            <h2>Basic Electronic Circuit Elements</h2>
            <p>
              A basic circuit needs a source of electrical energy, a
              conducting path and a load. Additional components can control,
              protect or modify the circuit.
            </p>

            <div className="circuit-elements-grid">
              <div className="element-card">
                <div className="element-symbol battery-symbol">＋ −</div>
                <h3>Power Source</h3>
                <p>Provides electrical energy, for example a battery or DC power supply.</p>
              </div>
              <div className="element-card">
                <div className="element-symbol resistor-symbol">▱</div>
                <h3>Resistor</h3>
                <p>Limits current and creates a voltage drop in a circuit.</p>
              </div>
              <div className="element-card">
                <div className="element-symbol led-symbol">↗</div>
                <h3>LED</h3>
                <p>A semiconductor diode that emits light when forward biased.</p>
              </div>
              <div className="element-card">
                <div className="element-symbol switch-symbol">○</div>
                <h3>Switch</h3>
                <p>Opens or closes a circuit to control current flow.</p>
              </div>
            </div>

            <h3 className="subheading">A simple closed circuit</h3>
            <p>
              In this example, a DC supply powers an LED through a current
              limiting resistor. The circuit must form a complete path for
              current to flow.
            </p>

            <div className="simple-circuit">
              <div className="circuit-rail">
                <span className="circuit-node">+</span>
                <span className="circuit-wire" />
                <span className="circuit-component resistor-component">220 Ω</span>
                <span className="circuit-wire" />
                <span className="circuit-component led-component">LED</span>
                <span className="circuit-wire" />
                <span className="circuit-node">−</span>
              </div>
              <div className="circuit-bottom">
                <span>5 V DC SUPPLY</span>
                <span>Current limiting resistor</span>
                <span>Light output</span>
              </div>
            </div>
            <p className="diagram-caption">
              Simplified functional diagram. The actual circuit must connect
              the LED with the correct polarity.
            </p>
          </section>

          <section className="lesson-section" id="circuit-types">
            <div className="section-kicker">05 — CIRCUIT CONFIGURATIONS</div>
            <h2>Series and Parallel Circuits</h2>
            <p>
              Components can be connected in different configurations. The
              arrangement determines how voltage and current are distributed.
            </p>

            <div className="circuit-type-grid">
              <div className="circuit-type-card">
                <span className="type-number">TYPE 01</span>
                <h3>Series Circuit</h3>
                <p>Components are connected along one path for current.</p>
                <div className="mini-series">
                  <span>+</span><i /><b>R1</b><i /><b>R2</b><i /><span>−</span>
                </div>
                <div className="type-facts">
                  <p><strong>Current:</strong> The same through each component.</p>
                  <p><strong>Voltage:</strong> Divided across components.</p>
                  <p><strong>Resistance:</strong> R<sub>T</sub> = R1 + R2 + ...</p>
                </div>
              </div>

              <div className="circuit-type-card">
                <span className="type-number">TYPE 02</span>
                <h3>Parallel Circuit</h3>
                <p>Components are connected across the same two nodes.</p>
                <div className="mini-parallel">
                  <div className="parallel-side" />
                  <div className="parallel-branch"><i /><b>R1</b><i /></div>
                  <div className="parallel-branch"><i /><b>R2</b><i /></div>
                  <div className="parallel-side" />
                </div>
                <div className="type-facts">
                  <p><strong>Current:</strong> Divides between branches.</p>
                  <p><strong>Voltage:</strong> The same across each branch.</p>
                  <p><strong>Resistance:</strong> 1/R<sub>T</sub> = 1/R1 + 1/R2 + ...</p>
                </div>
              </div>
            </div>

            <div className="info-panel">
              <div className="info-panel-icon">⌁</div>
              <div>
                <strong>Where are they used?</strong>
                <p>
                  Series connections are common in simple LED circuits and
                  voltage dividers. Parallel connections are widely used in
                  building electrical systems and electronic power
                  distribution.
                </p>
              </div>
            </div>
          </section>

          <section className="lesson-section" id="applications">
            <div className="section-kicker">06 — REAL WORLD ENGINEERING</div>
            <h2>Where is Electronics Used?</h2>
            <p>
              Electronic principles are present in nearly every modern
              technology. They are especially important in mechatronics,
              where electrical and mechanical systems work together.
            </p>

            <div className="application-list">
              <div><span>01</span><div><strong>Robotics</strong><p>Electronic circuits control sensors, actuators and robot controllers.</p></div></div>
              <div><span>02</span><div><strong>Industrial Automation</strong><p>Control panels, PLCs and electronic interfaces coordinate machines.</p></div></div>
              <div><span>03</span><div><strong>Embedded Systems</strong><p>Microcontrollers process signals and control connected hardware.</p></div></div>
              <div><span>04</span><div><strong>Measurement Systems</strong><p>Sensors and signal conditioning circuits measure temperature, pressure and motion.</p></div></div>
            </div>
          </section>

          <section className="lesson-section" id="mistakes">
            <div className="section-kicker">07 — ENGINEERING PRACTICE</div>
            <h2>Common Beginner Mistakes</h2>
            <div className="mistakes-list">
              <div><span>!</span><p><strong>Connecting an LED directly to a power supply.</strong> A current-limiting resistor is normally required to prevent excessive current.</p></div>
              <div><span>!</span><p><strong>Confusing voltage with current.</strong> Voltage is potential difference; current is the rate of charge flow.</p></div>
              <div><span>!</span><p><strong>Ignoring component polarity.</strong> LEDs, diodes and electrolytic capacitors must be connected with correct polarity.</p></div>
              <div><span>!</span><p><strong>Measuring current incorrectly.</strong> An ammeter is connected in series, not directly across a power source.</p></div>
              <div><span>!</span><p><strong>Forgetting power ratings.</strong> Components can overheat if their voltage, current or power limits are exceeded.</p></div>
            </div>
            <div className="safety-panel">
              <strong>Electrical safety</strong>
              <p>
                Begin experiments with low-voltage, current-limited DC supplies.
                Never experiment with mains electricity. Disconnect power before
                changing circuit connections.
              </p>
            </div>
          </section>

          <section className="lesson-section quiz-section" id="quiz">
            <div className="section-kicker">08 — TEST YOUR KNOWLEDGE</div>
            <h2>Knowledge Check</h2>
            <p>
              Test what you have learned. Select one answer for each question,
              then submit your answers to see your result.
            </p>

            <div className="quiz-header">
              <span>FUNDAMENTALS QUIZ</span>
              <span>{Object.keys(answers).length} / {questions.length} ANSWERED</span>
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
                    if (submitted && selected && !isCorrect) optionClass += " incorrect";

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
                        {submitted && isCorrect && <span className="option-result">✓</span>}
                        {submitted && selected && !isCorrect && <span className="option-result">×</span>}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="answer-explanation">
                    <strong>{answers[index] === question.correct ? "Correct!" : "Explanation"}</strong>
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
                <strong>{score} / {questions.length}</strong>
                <p>
                  {score === questions.length
                    ? "Excellent work! You have mastered this lesson."
                    : score >= 3
                    ? "Good job! Review the explanations to strengthen your understanding."
                    : "Keep learning. Review the lesson and try the quiz again."}
                </p>
                <button type="button" onClick={resetQuiz}>Try Again ↻</button>
              </div>
            )}
          </section>

          <div className="lesson-complete">
            <div>
              <span className="complete-icon">✓</span>
              <div>
                <strong>You reached the end of Lesson 01</strong>
                <p>Continue building your electronics knowledge.</p>
              </div>
            </div>
            <Link href="/learn/electronic-components">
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
