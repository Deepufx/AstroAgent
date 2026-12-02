import { useEffect, useRef, useState } from "react";
import { SUG, search } from "../data.js";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Renders **bold**, "- " bullets and line breaks without dangerouslySetInnerHTML
function Rich({ text }) {
  return text.split("\n").map((line, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {line.replace(/^- /, "• ").split(/(\*\*.+?\*\*)/g).map((p, j) =>
        p.startsWith("**") && p.endsWith("**") ? <b key={j}>{p.slice(2, -2)}</b> : p
      )}
    </span>
  ));
}

const NO_MATCH = "I couldn’t find that topic in my knowledge base. Try a planet, moon, mission, telescope, black holes, exoplanets or the universe.";

export default function Agent() {
  const [msgs, setMsgs] = useState([
    { id: 0, role: "ai", title: "AstroAgent", text: "Hello, I’m AstroAgent. Ask me advanced questions about orbits, planets, missions, black holes and more." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const logRef = useRef(null);
  const hist = useRef([]);
  const nextId = useRef(1);

  useEffect(() => {
    fetch("/api/health").then((r) => r.json()).then((j) => setAdvanced(Boolean(j.ok))).catch(() => {});
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  const patch = (id, fn) => setMsgs((m) => m.map((x) => (x.id === id ? { ...x, ...fn(x) } : x)));

  async function ask(raw) {
    const text = raw.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);
    const meId = nextId.current++;
    const id = nextId.current++;
    const hit = search(text);
    setMsgs((m) => [...m, { id: meId, role: "me", text }, { id, role: "ai", steps: ["▸ Planning research steps…"], text: "" }]);
    const step = (s) => patch(id, (x) => ({ steps: [...x.steps, s] }));
    const fallback = () => patch(id, () => ({ title: hit ? hit.t : "No match yet", text: hit ? hit.a : NO_MATCH, source: hit?.s }));

    if (!advanced) {
      step("▸ Searching knowledge base…");
      await sleep(600);
      fallback();
      setBusy(false);
      return;
    }

    step("▸ Reasoning with Claude…");
    try {
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, history: hist.current.slice(-3) }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Request failed");
      (d.tools || []).forEach((t) => step(`▸ Tool call: ${t.name} ${JSON.stringify(t.input)}`));
      patch(id, () => ({ text: d.text, source: d.source }));
      hist.current.push({ q: text, a: d.text.slice(0, 600) });
    } catch (e) {
      step(`▸ Advanced mode failed (${e.message}), using knowledge base…`);
      fallback();
    }
    setBusy(false);
  }

  return (
    <section id="agent">
      <h2>Research agent</h2>
      <p className="sub">Ask advanced questions about orbital mechanics, astrophysics or planetary science. The agent plans, calls its tools, then writes a reasoned briefing.</p>
      <div className="card console">
        <div className={"modeb" + (advanced ? " on" : "")}>
          {advanced ? "● Advanced reasoning mode · Claude API with knowledge-base, travel and gravity tools" : "Knowledge-base mode (add ANTHROPIC_API_KEY on the server for advanced mode)"}
        </div>
        <div className="log" ref={logRef}>
          {msgs.map((m) =>
            m.role === "me" ? (
              <div key={m.id} className="msg me">{m.text}</div>
            ) : (
              <div key={m.id} className="msg ai">
                {m.title && <h4>{m.title}</h4>}
                {m.steps && <div className="steps">{m.steps.map((s, i) => <div key={i}>{s}</div>)}</div>}
                <div className="ans"><Rich text={m.text} /></div>
                {m.source && <small>Source: {m.source}</small>}
              </div>
            )
          )}
        </div>
        <div className="chips">
          {SUG.map((s) => <button key={s} className="chip" onClick={() => ask(s)}>{s}</button>)}
        </div>
        <div className="bar">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && ask(input)}
            placeholder="Ask an advanced question, e.g. why is Venus so hot?"
            aria-label="Ask AstroAgent"
          />
          <button className="btn" onClick={() => ask(input)} disabled={busy}>Research</button>
        </div>
      </div>
    </section>
  );
}
