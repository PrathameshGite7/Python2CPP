import { useEffect, useState } from "react";
import HomePage from "./HomePage.jsx";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

const EXAMPLES = {
  Python_Prompt: `Write a Python function named add() that takes two numbers as input, calculates their sum, and returns the result. Then convert the Python function into equivalent C++ code.`,

  primes: `def count_primes(limit):
    sieve = [True] * (limit + 1)
    sieve[0] = sieve[1] = False
    p = 2
    while p * p <= limit:
        if sieve[p]:
            for i in range(p * p, limit + 1, p):
                sieve[i] = False
        p += 1
    return sum(sieve)

print(count_primes(100000))`,

  quicksort: `def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    mid = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + mid + quicksort(right)

print(quicksort([33, 10, 55, 71, 29, 3, 18]))`,
};

export default function App() {
  const [page, setPage] = useState("home");
  const [pythonCode, setPythonCode] = useState(EXAMPLES.Python_Prompt);
  const [cppCode, setCppCode] = useState("");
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
      setPythonCode(EXAMPLES[exampleKey]);
      setCppCode("");
      setError("");
    }
    setPage("converter");
  };

  const handleConvert = async () => {
    setError("");
    setCopied(false);

    if (!pythonCode.trim()) {
      setError("Please enter Python code before converting.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/convert`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ python_code: pythonCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Conversion failed.");
      }

      setCppCode(data.cpp_code || "");
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot reach backend at http://localhost:8000. Make sure FastAPI is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const { selectionStart, selectionEnd } = e.target;
      const updated =
        pythonCode.substring(0, selectionStart) +
        "    " +
        pythonCode.substring(selectionEnd);
      setPythonCode(updated);
      requestAnimationFrame(() => {
        e.target.selectionStart = e.target.selectionEnd = selectionStart + 4;
      });
    }
  };

  const handleCopy = async () => {
    if (!cppCode) return;
    await navigator.clipboard.writeText(cppCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!cppCode) return;
    const blob = new Blob([cppCode], { type: "text/x-c++src" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "converted.cpp";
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
          <h1>Python &rarr; C++</h1>
          <span className="subtitle">Local LLM Transpiler</span>
        </div>

        <div className="header-actions">
          <div className="examples">
            <span>Examples:</span>
            <button onClick={() => setPythonCode(EXAMPLES.Python_Prompt)}>
              Python_Prompt
            </button>
            <button onClick={() => setPythonCode(EXAMPLES.primes)}>
              Prime Sieve
            </button>
            <button onClick={() => setPythonCode(EXAMPLES.quicksort)}>
              Quicksort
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
            <span className="lang-badge py">Prompt/Python code</span>
            <button
              className="ghost-btn"
              onClick={() => {
                setPythonCode("");
                setCppCode("");
                setError("");
              }}
            >
              Clear
            </button>
          </div>
          <textarea
            className="code-editor"
            value={pythonCode}
            onChange={(e) => setPythonCode(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Paste or write your Python code here..."
            spellCheck={false}
          />
        </section>

        <div className="convert-middle">
          <button
            className="convert-btn"
            onClick={handleConvert}
            disabled={loading}
          >
            {loading ? "Converting..." : "Convert \u2192"}
          </button>
        </div>

        <section className="panel">
          <div className="panel-header">
            <span className="lang-badge cpp">C++</span>
            <div className="panel-actions">
              <button
                className="ghost-btn"
                onClick={handleCopy}
                disabled={!cppCode}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                className="ghost-btn"
                onClick={handleDownload}
                disabled={!cppCode}
              >
                Download .cpp
              </button>
            </div>
          </div>
          <pre className="code-output">
            <code>
              {loading
                ? "// Translating Python to C++..."
                : cppCode || "// Converted C++ code will appear here"}
            </code>
          </pre>
        </section>
      </main>
    </div>
  );
}