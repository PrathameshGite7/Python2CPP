export default function HomePage({ onOpenConverter, apiOnline }) {
  return (
    <div className="home">
      <div className="home-glow" aria-hidden="true" />

      <nav className="home-nav">
        <div className="brand">
          <span className="logo-mark">{`</>`}</span>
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
          Turn Normal Texts into Pure Emotional Damage{" "}
          <span className="gradient-text">High-Performance Roasting</span>
        </h2>

        <p className="hero-subtitle">
          Type a message, excuse, or bold claim and get roasted in seconds—zero politeness, 
          relentless sarcasm, and brutally honest comebacks.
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
            onClick={() => onOpenConverter("primes")}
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
              <code>{`def sum_squares(n):
    return sum(i * i for i in range(n))

print(sum_squares(100000))`}</code>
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
              <code>{`#include <iostream>

long long sum_squares(long long n) {
    long long total = 0;
    for (long long i = 0; i < n; ++i) total += i * i;
    return total;
}

int main() {
    std::cout << sum_squares(100000) << '\\n';
}`}</code>
            </pre>
          </div>
        </div>
      </main>

      <section className="features">
        <div className="feature-card">
          <h3>100% Local & Private</h3>
          <p>
            Powered by your local Ollama server. Your source code never leaves
            your computer.
          </p>
        </div>

        <div className="feature-card">
          <h3>System-Aware Output</h3>
          <p>
            Automatically reads your OS, CPU cores, SIMD features, and local
            compiler toolchain.
          </p>
        </div>

        <div className="feature-card">
          <h3>Copy & Export Ready</h3>
          <p>
            Clean C++ code stripped of markdown clutter, ready to copy or
            download as a <code>.cpp</code> file.
          </p>
        </div>
      </section>

      <section className="quick-templates">
        <p className="templates-label">Or jump straight in with a template:</p>
        <div className="template-buttons">
          <button onClick={() => onOpenConverter("Python_Prompt")}>
            Python_Prompt
          </button>
          <button onClick={() => onOpenConverter("primes")}>
            Prime Number Sieve
          </button>
          <button onClick={() => onOpenConverter("quicksort")}>
            Quicksort Algorithm
          </button>
        </div>
      </section>
    </div>
  );
}