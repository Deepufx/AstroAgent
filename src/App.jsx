import StarBackground from "./components/StarBackground.jsx";
import Stat from "./components/Stat.jsx";
import Agent from "./components/Agent.jsx";
import Tools from "./components/Tools.jsx";
import { KB } from "./data.js";

const TIMELINE = [
  ["1957", "Sputnik 1 becomes the first artificial satellite."],
  ["1969", "Apollo 11 lands the first humans on the Moon."],
  ["1977", "Voyager 1 and 2 launch on their grand tour."],
  ["1998–2000", "ISS assembly begins; continuously crewed since November 2000."],
  ["2021", "Perseverance lands on Mars; JWST launches on 25 December."],
  ["2024", "Europa Clipper launches toward Jupiter’s icy moon."],
];

const FEATURES = [
  ["🧭", "Plan", "Breaks your question into research steps."],
  ["🔭", "Search", "Matches topics across its curated space knowledge base."],
  ["🧪", "Compute", "Runs gravity and travel-time calculations."],
  ["📝", "Brief", "Writes a concise answer with a source."],
];

export default function App() {
  return (
    <>
      <StarBackground />
      <header className="wrap">
        <nav>
          <div className="logo">✦ Astro<b>Agent</b></div>
          <div>
            <a href="#agent">Agent</a>
            <a href="#tools">Tools</a>
            <a href="#missions">Missions</a>
          </div>
        </nav>
        <div className="hero">
          <span className="pill"><i></i>Agent online · ready for research</span>
          <h1>Your autonomous <span>space research</span> assistant</h1>
          <p>Ask advanced questions about orbits, black holes, exoplanets or missions. AstroAgent plans the research, uses its tools and writes a reasoned briefing.</p>
          <a className="btn" href="#agent">Start researching</a>
          <a className="btn o" href="#tools">Space tools</a>
        </div>
        <div className="stats">
          <Stat to={8} label="Planets covered" />
          <Stat to={KB.length} label="Research topics" />
          <Stat to={3} label="Live calculators" />
          <Stat text="< 1s" label="Briefing time" />
        </div>
      </header>

      <main className="wrap">
        <Agent />
        <Tools />
        <section id="missions">
          <h2>Mission timeline</h2>
          <p className="sub">Milestones the agent knows about.</p>
          <div className="card">
            <div className="tl">
              {TIMELINE.map(([year, text]) => (
                <div key={year}><b>{year}</b><span>{text}</span></div>
              ))}
            </div>
          </div>
        </section>
        <section>
          <h2>What it does</h2>
          <p className="sub">Built like a real agent loop.</p>
          <div className="feat">
            {FEATURES.map(([ico, title, text]) => (
              <div className="card" key={title}>
                <div className="ico">{ico}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer>AstroAgent · Built with React · Facts sourced from NASA and ESA public material</footer>
    </>
  );
}
