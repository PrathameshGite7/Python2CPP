export default function HomePage({ onOpenConverter, apiOnline }) {
  return (
    <div className="home">
      <div className="home-glow" aria-hidden="true" />

      <nav className="home-nav">
        <div className="brand">
          <span className="logo-mark" aria-hidden="true">
            🔥
          </span>
          <h1>RoastBox</h1>
        </div>

        <div className="home-nav-right">
          <div className="status">
            <span
              className={`dot ${
                apiOnline === true
                  ? "online"
                  : apiOnline === false
                  ? "offline"
                  : ""
              }`}
            />
            {apiOnline === true
              ? "API Online"
              : apiOnline === false
              ? "API Offline"
              : "Checking..."}
          </div>

          <button
            className="nav-cta"
            onClick={() => onOpenConverter()}
          >
            Enter Roast Zone
          </button>
        </div>
      </nav>

      <main className="hero">
        <span className="hero-pill">Zero Filter AI • Maximum Sarcasm</span>

        <h2 className="hero-title">
          Turn Normal Texts into{" "}
          <span className="gradient-text">Pure Emotional Damage</span>
        </h2>

        <p className="hero-subtitle">
          Drop an excuse, bold claim, or questionable life update and get
          roasted in seconds—zero politeness, relentless sarcasm, and brutally
          honest comebacks.
        </p>

        <div className="hero-actions">
          <button
            className="primary-cta"
            onClick={() => onOpenConverter()}
          >
            Roast Me Now &rarr;
          </button>
          <button
            className="secondary-cta"
            onClick={() => onOpenConverter("gymBro")}
          >
            Try Savage Demo
          </button>
        </div>

        <div className="preview-card">
          <div className="preview-pane">
            <div className="preview-bar">
              <span className="lang-badge py">You</span>
              <span className="preview-file">your_excuse.txt</span>
            </div>
            <pre className="preview-code">
              <code>{`I'm finally locking in tomorrow.
5 AM wake-up, gym, 6 hours of deep work,
and zero scrolling on my phone.`}</code>
            </pre>
          </div>

          <div className="preview-arrow" aria-hidden="true">
            &rarr;
          </div>

          <div className="preview-pane">
            <div className="preview-bar">
              <span className="lang-badge cpp">RoastBox</span>
              <span className="preview-file">reality_check.txt</span>
            </div>
            <pre className="preview-code">
              <code>{`Your snooze button is about to set a new
world record. Set your alarm for 11:30 AM,
close the productivity reels, and stop
lying to both of us.`}</code>
            </pre>
          </div>
        </div>
      </main>

      <section className="features">
        <div className="feature-card">
          <h3>Zero Sugarcoating</h3>
          <p>
            No robotic apologies or polite AI fluff. Every reply targets your
            excuses with sharp, context-aware sarcasm.
          </p>
        </div>

        <div className="feature-card">
          <h3>Actually Useful Too</h3>
          <p>
            Ask about code, life advice, or bad decisions—RoastBox drags your
            logic first and still gives you a real answer.
          </p>
        </div>

        <div className="feature-card">
          <h3>Copy &amp; Share Ready</h3>
          <p>
            One-click copy or download your reality check as a <code>.txt</code>{" "}
            file to drop straight into the group chat.
          </p>
        </div>
      </section>

      <section className="quick-templates">
        <p className="templates-label">
          Or jump straight in with a classic excuse:
        </p>
        <div className="template-buttons">
          <button onClick={() => onOpenConverter("lockIn")}>
            5 AM Lock-In Excuse
          </button>
          <button onClick={() => onOpenConverter("gymBro")}>
            Gym Membership Lie
          </button>
          <button onClick={() => onOpenConverter("textingEx")}>
            2 AM Text to Ex
          </button>
        </div>
      </section>
    </div>
  );
}