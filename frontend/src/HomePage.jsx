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
      </main>
    </div>
  );
}