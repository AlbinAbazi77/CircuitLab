
const lessons = [
  {
    number: "01",
    category: "FUNDAMENTALS",
    title: "Introduction to Electronics",
    description:
      "Understand voltage, current, resistance and the basic principles behind electronic circuits.",
    icon: "ϟ",
    href: "/learn/introduction-to-electronics",
  },
  {
    number: "02",
    category: "COMPONENTS",
    title: "Electronic Components",
    description:
      "Learn how resistors, LEDs, buttons, sensors and other essential components work.",
    icon: "⌁",
    href: "/learn/electronic-components",
  },
  {
    number: "03",
    category: "MICROCONTROLLERS",
    title: "Getting Started with Arduino",
    description:
      "Discover the Arduino board, its pins and how microcontrollers interact with circuits.",
    icon: "▤",
    href: "/learn/getting-started-with-arduino",
  },
  {
    number: "04",
    category: "PRACTICAL LEARNING",
    title: "Building Your First Circuit",
    description:
      "Put your knowledge into practice by connecting components and building a simple circuit.",
    icon: "⌘",
    href: "/learn/building-your-first-circuit",
  },
];

function CircuitIllustration() {
  return (
    <div className="hero-visual">
      <div className="visual-glow" />
      <div className="visual-grid" />

      <div className="visual-orbit visual-orbit-one" />
      <div className="visual-orbit visual-orbit-two" />

      <div className="visual-circuit visual-circuit-top">
        <span />
        <span />
        <span />
      </div>

      <div className="visual-circuit visual-circuit-bottom">
        <span />
        <span />
      </div>

      <div className="visual-board">
        <div className="visual-board-usb" />

        <div className="visual-board-top">
          <span>ARDUINO</span>
          <span>UNO</span>
        </div>

        <div className="visual-board-chip">ATMEGA328P</div>

        <div className="visual-board-port">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="visual-board-pins">
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>

      <div className="visual-floating visual-floating-one">
        <span className="visual-led-dot" />
        <div>
          <strong>LED</strong>
          <small>Output component</small>
        </div>
      </div>

      <div className="visual-floating visual-floating-two">
        <span className="visual-resistor">▥</span>
        <div>
          <strong>Resistor</strong>
          <small>220 Ω</small>
        </div>
      </div>

      <div className="visual-floating visual-floating-three">
        <span className="visual-power-icon">ϟ</span>
        <div>
          <strong>Electronics</strong>
          <small>Build and explore</small>
        </div>
      </div>

      <div className="visual-caption">
        <span className="visual-caption-dot" />
        VIRTUAL ENGINEERING LAB
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="main-header">
        <a href="#" className="brand" aria-label="CircuitLab home">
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

        <a href="/editor" className="header-button">
          Open Workspace <span>↗</span>
        </a>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            YOUR VIRTUAL ELECTRONICS LAB
          </div>

          <h1>
            Learn electronics.
            <br />
            <span>Build something real.</span>
          </h1>

          <p>
            Explore electronic components, understand how circuits work
            and turn your ideas into practical projects in one interactive
            learning environment.
          </p>

          <div className="hero-choice-label">
            CHOOSE HOW YOU WANT TO START
          </div>

          <div className="hero-buttons">
            <a href="/editor" className="primary-button">
              <span className="choice-icon">⌘</span>

              <span className="choice-text">
                <strong>Explore Workspace</strong>
                <small>Build and simulate circuits</small>
              </span>

              <span className="choice-arrow">→</span>
            </a>

            <a href="#lessons" className="secondary-button">
              <span className="choice-icon">▤</span>

              <span className="choice-text">
                <strong>Learn Electronics</strong>
                <small>Explore lessons and concepts</small>
              </span>

              <span className="choice-arrow">↓</span>
            </a>
          </div>

          <div className="hero-note">
            <span>✓</span> Learn at your own pace
            <span className="note-divider">·</span>
            <span>✓</span> Practice while you learn
          </div>
        </div>

        <CircuitIllustration />
      </section>

      <section className="stats-strip">
        <div>
          <strong>01</strong>
          <span>Virtual laboratory</span>
        </div>

        <div>
          <strong>02</strong>
          <span>Learning resources</span>
        </div>

        <div>
          <strong>03</strong>
          <span>Practical projects</span>
        </div>
      </section>

      <section className="lessons-section" id="lessons">
        <div className="lessons-heading">
          <div>
            <div className="eyebrow">LEARN AT YOUR OWN PACE</div>

            <h2>
              Understand the science.
              <br />
              <span>Master the technology.</span>
            </h2>
          </div>

          <p>
            Explore electronics step by step, from fundamental concepts
            to practical projects. New learning materials will be added
            as the library grows.
          </p>
        </div>

        <div className="lesson-grid">
          {lessons.map((lesson) => (
            <a
              href={lesson.href}
              className="lesson-card"
              key={lesson.number}
            >
              <div className="lesson-card-top">
                <span className="lesson-number">
                  {lesson.number}
                </span>

                <span className="lesson-icon">
                  {lesson.icon}
                </span>
              </div>

              <div className="lesson-category">
                {lesson.category}
              </div>

              <h3>{lesson.title}</h3>

              <p>{lesson.description}</p>

              <div className="lesson-card-bottom">
                <span />
                <span className="lesson-coming">
                  Start Learning →
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bottom-cta">
        <div className="cta-symbol">⌘</div>

        <div className="eyebrow">
          YOUR NEXT PROJECT STARTS HERE
        </div>

        <h2>
          Ready to build <span>something?</span>
        </h2>

        <p>
          Open your virtual laboratory and start experimenting
          with electronics today.
        </p>

        <a href="/editor" className="primary-button cta-button">
          Explore Workspace <span>→</span>
        </a>
      </section>

      <footer className="main-footer">
        <a href="#" className="brand">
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

        <p>Where electronics meets creativity.</p>

        <span>© 2026 CircuitLab</span>
      </footer>
    </main>
  );
}
