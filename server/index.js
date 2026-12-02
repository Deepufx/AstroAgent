import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { search, fmt, G } from "../src/data.js";

const app = express();
const PORT = process.env.PORT || 3001;
const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-5-5";
const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, "..", "dist");

app.use(express.json({ limit: "100kb" }));

const INSTR =
  "You are AstroAgent, an autonomous space research assistant. Answer advanced questions in astronomy, astrophysics, planetary science, orbital mechanics, spaceflight and cosmology with rigor: give the key physics, relevant equations and numbers, state assumptions and uncertainty, and say when current mission status may have changed since your training. Use the provided tools for arithmetic and lookups instead of guessing. Format as plain text: short bold section labels like **Answer**, **Reasoning**, **Key numbers**, with lines starting with '- ' for lists. No tables, no markdown headings, under 300 words. Finish with one line: Confidence: high, medium or low and why.";

const TOOLS = [
  {
    name: "kb_lookup",
    description: "Look up a curated fact sheet on a space topic (planet, moon, mission, telescope, black holes, exoplanets, the Sun).",
    input_schema: { type: "object", properties: { topic: { type: "string" } }, required: ["topic"] },
  },
  {
    name: "travel_time",
    description: "Straight-line travel time for a distance in km at a constant speed in km/h.",
    input_schema: { type: "object", properties: { distance_km: { type: "number" }, speed_kmh: { type: "number" } }, required: ["distance_km", "speed_kmh"] },
  },
  {
    name: "gravity_weight",
    description: "Weight in kg of a given mass on Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune or Pluto.",
    input_schema: { type: "object", properties: { mass_kg: { type: "number" }, world: { type: "string" } }, required: ["mass_kg", "world"] },
  },
];

function runTool(name, i) {
  if (name === "kb_lookup") {
    const e = search(i.topic || "");
    return e ? { title: e.t, facts: e.a, source: e.s } : { error: "no entry" };
  }
  if (name === "travel_time") return { time: fmt(i.distance_km / i.speed_kmh) };
  if (name === "gravity_weight") {
    const g = G[i.world];
    return g ? { weight_kg: +(i.mass_kg * g).toFixed(2), relative_gravity: g } : { error: "unknown world" };
  }
  return { error: "unknown tool" };
}

async function callClaude(messages) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({ model: MODEL, max_tokens: 1200, tools: TOOLS, messages }),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data?.error?.message || "API error");
  return data;
}

app.get("/api/health", (_req, res) => res.json({ ok: Boolean(process.env.ANTHROPIC_API_KEY) }));

app.post("/api/ask", async (req, res) => {
  if (!process.env.ANTHROPIC_API_KEY) return res.status(500).json({ error: "ANTHROPIC_API_KEY is not set" });
  const question = String(req.body?.question || "").slice(0, 2000);
  if (!question) return res.status(400).json({ error: "Empty question" });
  const history = Array.isArray(req.body?.history) ? req.body.history.slice(-3) : [];
  const hit = search(question);

  const past = history.map((p) => `User: ${String(p.q).slice(0, 500)}\nAstroAgent: ${String(p.a).slice(0, 600)}`).join("\n\n");
  const prompt =
    INSTR +
    "\n\n" +
    (hit ? `Reference fact sheet (${hit.t}): ${hit.a}\n\n` : "") +
    (past ? `Conversation so far:\n${past}\n\n` : "") +
    `Question: ${question}`;

  const messages = [{ role: "user", content: prompt }];
  const used = [];
  try {
    for (let turn = 0; turn < 5; turn++) {
      const data = await callClaude(messages);
      if (data.stop_reason === "tool_use") {
        messages.push({ role: "assistant", content: data.content });
        const results = [];
        for (const b of data.content.filter((b) => b.type === "tool_use")) {
          used.push({ name: b.name, input: b.input });
          results.push({ type: "tool_result", tool_use_id: b.id, content: JSON.stringify(runTool(b.name, b.input)) });
        }
        messages.push({ role: "user", content: results });
        continue;
      }
      const text = data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
      return res.json({ text, tools: used, source: hit?.s });
    }
    res.status(500).json({ error: "Too many tool rounds" });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
});

// Production: serve the built React app
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.listen(PORT, () => console.log(`AstroAgent API on http://localhost:${PORT}`));
