import { useEffect, useState } from "react";
import HomePage from "./HomePage.jsx";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

const EXAMPLES = {
  lockIn: `I'm finally locking in tomorrow. 5 AM wake-up, gym, 6 hours of deep work, and zero scrolling on my phone.`,

  gymBro: `I paid for a 1-year gym membership three months ago and went twice. Basically, I'm in my bulking phase right now.`,

  textingEx: `Thinking about texting my ex "hey, hope you're doing well" at 2 AM just to be mature and check in.`,
};

export default function App() {
  const [page, setPage] = useState("home");
  const [userMessage, setUserMessage] = useState(EXAMPLES.lockIn);
  const [roastOutput, setRoastOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [apiOnline, setApiOnline] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/`)
      .then((res) => setApiOnline(res.ok))
      .catch(() => setApiOnline(false));
  }, []);

  const handleOpenConverter = (exampleKey) => {
    if (exampleKey && EXAMPLES[exampleKey]) {
      setUserMessage(EXAMPLES[exampleKey]);
      setRoastOutput("");
      setError("");
    }
    setPage("converter");
  };

  const handleRoast = async () => {
    setError("");
    setCopied(false);

    if (!userMessage.trim()) {
      setError("Type something first—I can't roast an empty box.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/convert`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ python_code: userMessage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Roast failed to load.");
      }

      setRoastOutput(data.cpp_code || "");
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot reach the server right now. Wait 30 seconds for it to wake up and try again."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!roastOutput) return;
    await navigator.clipboard.writeText(roastOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!roastOutput) return;
    const blob = new Blob([roastOutput], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "reality_check.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (page === "home") {
    return (
      <HomePage
        onOpenConverter={handleOpenConverter}
        apiOnline={apiOnline}
      />
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <button
            className="ghost-btn back-btn"
            onClick={() => setPage("home")}
          >
            &larr; Home
          </button>
          <h1>NoChill AI</h1>
          <span className="subtitle">Zero-Filter Roast Engine</span>
        </div>

        <div className="header-actions">
          <div className="examples">
            <span>Try a Roast:</span>
            <button onClick={() => setUserMessage(EXAMPLES.lockIn)}>
              5 AM Excuse
            </button>
            <button onClick={() => setUserMessage(EXAMPLES.gymBro)}>
              Gym Membership
            </button>
            <button onClick={() => setUserMessage(EXAMPLES.textingEx)}>
              2 AM Text
            </button>
          </div>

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
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <main className="workspace">
        <section className="panel">
          <div className="panel-header">
            <span className="lang-badge py">Your Excuse / Message</span>
            <button
              className="ghost-btn"
              onClick={() => {
                setUserMessage("");
                setRoastOutput("");
                setError("");
              }}
            >
              Clear
            </button>
          </div>
          <textarea
            className="code-editor"
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            placeholder="Drop your excuse, bold claim, or life update here..."
            spellCheck={true}
          />
        </section>

        <div className="convert-middle">
          <button
            className="convert-btn"
            onClick={handleRoast}
            disabled={loading}
          >
            {loading ? "Cooking..." : "Roast Me \u2192"}
          </button>
        </div>

        <section className="panel">
          <div className="panel-header">
            <span className="lang-badge cpp">Reality Check</span>
            <div className="panel-actions">
              <button
                className="ghost-btn"
                onClick={handleCopy}
                disabled={!roastOutput}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                className="ghost-btn"
                onClick={handleDownload}
                disabled={!roastOutput}
              >
                Download .txt
              </button>
            </div>
          </div>
          <pre
            className="code-output"
            style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
          >
            <code>
              {loading
                ? "Cooking up your reality check..."
                : roastOutput || "Your roast will appear here. Brace yourself."}
            </code>
          </pre>
        </section>
      </main>
    </div>
  );
}