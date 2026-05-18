import { useEffect, useState } from "react";

const API_BASE = "http://127.0.0.1:8000/api";

const examples = [
  'navigate {"url":"https://example.com"}',
  "show",
  'extract {"selector":"h1"}',
  'click {"selector":"a"}',
  'capture {"selector":"body"}',
  "screenshot",
];

function createSessionId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }
  return `session-${Date.now()}`;
}

function parseInput(value, sessionId) {
  const trimmed = value.trim();
  if (!trimmed) {
    throw new Error("Enter a command first.");
  }

  const firstSpace = trimmed.indexOf(" ");
  const command = firstSpace === -1 ? trimmed : trimmed.slice(0, firstSpace);
  const rawPayload = firstSpace === -1 ? "" : trimmed.slice(firstSpace + 1).trim();
  const payload = rawPayload ? JSON.parse(rawPayload) : {};

  return {
    session_id: sessionId,
    command,
    ...payload,
  };
}

function formatData(data) {
  if (!data) {
    return "";
  }

  if (data.base64) {
    return "[image/png returned below]";
  }

  if (typeof data === "string") {
    return data;
  }

  return JSON.stringify(data, null, 2);
}

export default function App() {
  const [sessionId, setSessionId] = useState(() => createSessionId());
  const [command, setCommand] = useState(examples[0]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory([
      {
        id: "welcome",
        type: "system",
        command: "help",
        content: "Session created. Run a command from the examples to start browsing.",
      },
    ]);
  }, [sessionId]);

  async function runCommand(event) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const payload = parseInput(command, sessionId);
      const response = await fetch(`${API_BASE}/execute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.detail || result.error || "Command failed");
      }

      setHistory((current) => [
        ...current,
        {
          id: `${Date.now()}-cmd`,
          type: "command",
          command,
          content: formatData(result.data),
          image: result.data?.base64 ? `data:${result.data.mime};base64,${result.data.base64}` : "",
        },
      ]);
      setCommand("");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function resetSession() {
    setBusy(true);
    setError("");

    try {
      await fetch(`${API_BASE}/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId }),
      });
    } finally {
      setSessionId(createSessionId());
      setCommand(examples[0]);
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Web Scraper CLI</p>
        <h1>Drive Playwright from a terminal-style prompt.</h1>
        <p className="intro">
          Send commands to the FastAPI backend, inspect HTML, capture nodes, and preview screenshots from the same
          browser session.
        </p>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="label">Session</span>
            <code>{sessionId}</code>
          </div>
          <button type="button" onClick={resetSession} disabled={busy}>
            Reset
          </button>
        </div>

        <div className="examples">
          {examples.map((example) => (
            <button key={example} type="button" onClick={() => setCommand(example)} disabled={busy}>
              {example}
            </button>
          ))}
        </div>

        <form className="composer" onSubmit={runCommand}>
          <label htmlFor="command-input">Command</label>
          <textarea
            id="command-input"
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            placeholder='extract {"selector":"h1"}'
            rows={3}
          />
          <div className="composer-actions">
            <span>Use JSON after the first space for arguments.</span>
            <button type="submit" disabled={busy}>
              {busy ? "Running..." : "Run"}
            </button>
          </div>
        </form>

        {error ? <p className="error">{error}</p> : null}
      </section>

      <section className="terminal">
        {history.map((entry) => (
          <article key={entry.id} className={`entry entry-${entry.type}`}>
            <div className="entry-command">{entry.type === "system" ? "$ system" : `$ ${entry.command}`}</div>
            <pre>{entry.content}</pre>
            {entry.image ? <img src={entry.image} alt="Screenshot returned from backend" /> : null}
          </article>
        ))}
      </section>
    </main>
  );
}
