import { useState } from "react";
import { G, D, V, fmt } from "../data.js";

export default function Tools() {
  const [kg, setKg] = useState(70);
  const [world, setWorld] = useState("Mars");
  const [dest, setDest] = useState("The Moon");
  const [veh, setVeh] = useState("Voyager 1 · 61,000 km/h");

  const g = G[world];
  const weight = ((parseFloat(kg) || 0) * g).toFixed(1);
  const time = fmt(D[dest] / V[veh]);

  return (
    <section id="tools">
      <h2>Mission tools</h2>
      <p className="sub">Working calculators powered by real physical data.</p>
      <div className="grid2">
        <div className="card">
          <h3>⚖️ Weight on other worlds</h3>
          <div className="row">
            <input type="number" min="1" value={kg} onChange={(e) => setKg(e.target.value)} aria-label="Your weight in kg" />
            <select value={world} onChange={(e) => setWorld(e.target.value)} aria-label="World">
              {Object.keys(G).map((k) => <option key={k}>{k}</option>)}
            </select>
          </div>
          <div className="out">
            {weight} kg
            <small>Gravity on {world} is {g}× Earth’s.</small>
          </div>
        </div>
        <div className="card">
          <h3>🚀 Travel time planner</h3>
          <div className="row">
            <select value={dest} onChange={(e) => setDest(e.target.value)} aria-label="Destination">
              {Object.keys(D).map((k) => <option key={k}>{k}</option>)}
            </select>
            <select value={veh} onChange={(e) => setVeh(e.target.value)} aria-label="Vehicle">
              {Object.keys(V).map((k) => <option key={k}>{k}</option>)}
            </select>
          </div>
          <div className="out">
            {time}
            <small>One way to {dest}, flying straight at constant speed.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
