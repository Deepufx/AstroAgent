export const KB=[
{k:["mars","red planet","perseverance","olympus"],t:"Mars",a:"Mars is about 6,779 km across, with a day (sol) of roughly 24 h 37 min and a year of 687 Earth days. Its thin carbon-dioxide atmosphere and iron-oxide dust give it a red color. Olympus Mons, about 22 km high, is the tallest known volcano in the solar system. NASA’s Perseverance rover landed in Jezero Crater in February 2021 to search for signs of ancient life.",s:"NASA Mars Exploration"},
{k:["moon","lunar","apollo","luna"],t:"The Moon",a:"The Moon orbits Earth at an average distance of 384,400 km and has about one-sixth of Earth’s surface gravity. Apollo 11 landed the first humans there in July 1969. The Artemis program aims to return crews to the lunar surface.",s:"NASA Artemis / Apollo archives"},
{k:["artemis","sls","orion"],t:"Artemis program",a:"Artemis is NASA’s program to return humans to the Moon and build a sustained presence there. Artemis I flew uncrewed around the Moon in 2022. Schedules for later missions have shifted, so check NASA’s site for the latest status.",s:"NASA Artemis"},
{k:["jupiter","great red spot","gas giant"],t:"Jupiter",a:"Jupiter is the largest planet, about 11 times Earth’s diameter, and holds more than twice the mass of all other planets combined. The Great Red Spot is a storm larger than Earth that has raged for centuries. It has more than 90 known moons, including Io, Europa, Ganymede and Callisto.",s:"NASA Jupiter overview"},
{k:["saturn","rings","titan","enceladus","cassini"],t:"Saturn",a:"Saturn’s ring system is made mostly of water ice. The planet is less dense than water on average. Its moon Titan has a thick atmosphere and methane lakes, while Enceladus vents water plumes from a subsurface ocean. The Cassini mission explored the system until 2017.",s:"NASA Cassini mission"},
{k:["europa","ocean","clipper","life"],t:"Europa",a:"Europa, a moon of Jupiter, has an ice shell over a global salty ocean, making it a top target in the search for habitable environments. NASA’s Europa Clipper launched in October 2024 and is due to arrive at Jupiter around 2030 to study the moon through many flybys.",s:"NASA Europa Clipper"},
{k:["iss","space station","orbit","astronaut"],t:"International Space Station",a:"The ISS orbits about 400 km above Earth at roughly 28,000 km/h, completing an orbit about every 90 minutes. It has been continuously occupied since November 2000 and serves as a microgravity research laboratory run by several space agencies.",s:"NASA ISS facts"},
{k:["jwst","webb","telescope","infrared","hubble"],t:"James Webb Space Telescope",a:"JWST launched on 25 December 2021 and operates near the Sun–Earth L2 point, about 1.5 million km from Earth. Its 6.5-meter segmented mirror observes in infrared, letting it see through dust and detect some of the earliest galaxies.",s:"NASA / ESA / CSA Webb"},
{k:["black hole","blackhole","event horizon","sagittarius","m87"],t:"Black holes",a:"A black hole is a region where gravity is so strong that nothing, not even light, can escape beyond the event horizon. The Milky Way’s central black hole, Sagittarius A*, has roughly 4 million solar masses. The Event Horizon Telescope imaged M87* in 2019 and Sagittarius A* in 2022.",s:"Event Horizon Telescope / NASA"},
{k:["voyager","interstellar","heliopause"],t:"Voyager probes",a:"Voyager 1 and 2 launched in 1977. Voyager 1 crossed into interstellar space in 2012 and Voyager 2 followed in 2018. Voyager 1 is now far more than 160 astronomical units from the Sun, the most distant human-made object.",s:"NASA Voyager mission"},
{k:["exoplanet","trappist","proxima","habitable","kepler","tess"],t:"Exoplanets",a:"Well over 5,000 exoplanets have been confirmed. The TRAPPIST-1 system, about 40 light-years away, hosts seven rocky planets, and Proxima Centauri b orbits the nearest star to the Sun. Missions like Kepler, TESS and JWST find and characterize them.",s:"NASA Exoplanet Archive"},
{k:["sun","solar","star","sunlight"],t:"The Sun",a:"The Sun holds about 99.8% of the solar system’s mass and is roughly 1.39 million km across. Its core reaches about 15 million °C. Sunlight takes about 8 minutes 20 seconds to reach Earth.",s:"NASA Sun science"},
{k:["light year","lightyear","distance","far"],t:"The light-year",a:"A light-year is the distance light travels in a year, about 9.46 trillion km. The nearest star system, Alpha Centauri, is about 4.2 light-years away.",s:"NASA / IAU"},
{k:["universe","dark matter","dark energy","big bang","age"],t:"The universe",a:"The universe is about 13.8 billion years old. Ordinary matter makes up only about 5% of its content, with around 27% dark matter and 68% dark energy.",s:"ESA Planck mission"},
{k:["venus"],t:"Venus",a:"Venus has a crushing CO2 atmosphere, surface pressure about 90 times Earth’s, and temperatures near 465 °C, hotter than Mercury. It rotates backwards and very slowly.",s:"NASA Venus overview"},
{k:["mercury"],t:"Mercury",a:"Mercury is the smallest planet and closest to the Sun, with a year of 88 Earth days. Despite the heat on its day side, ice has been detected in permanently shadowed polar craters.",s:"NASA MESSENGER"},
{k:["neptune","uranus","ice giant"],t:"Ice giants",a:"Uranus and Neptune are ice giants. Uranus spins on its side with an axial tilt of about 98°. Neptune has the fastest winds in the solar system, exceeding 2,000 km/h. Only Voyager 2 has visited them, in 1986 and 1989.",s:"NASA Voyager 2"},
{k:["pluto","dwarf","kuiper","new horizons"],t:"Pluto",a:"Pluto is a dwarf planet in the Kuiper Belt. NASA’s New Horizons flew past it in July 2015, revealing a nitrogen-ice heart-shaped plain and mountains of water ice.",s:"NASA New Horizons"},
{k:["earth","home","planet earth"],t:"Earth",a:"Earth is the only known world with life and liquid surface water. It orbits at about 150 million km from the Sun, one astronomical unit, and has a 23.4° axial tilt that drives the seasons.",s:"NASA Earth science"}];

export const SUG=["Derive the escape velocity of Mars","How does a Hohmann transfer to Mars work?","Why is Venus hotter than Mercury?","Compare Europa and Enceladus for habitability","How long would Voyager 1 take to reach Proxima Centauri?"];
export const G={"Moon":.166,"Mercury":.38,"Venus":.91,"Mars":.38,"Jupiter":2.53,"Saturn":1.07,"Uranus":.89,"Neptune":1.14,"Pluto":.063};
export const D={"The Moon":384400,"Mars (average)":225e6,"Jupiter (average)":778e6,"Saturn (average)":1.43e9,"Neptune (average)":4.5e9,"Proxima Centauri":4.0175e13};
export const V={"Commercial jet · 900 km/h":900,"Apollo spacecraft · 39,000 km/h":39000,"Voyager 1 · 61,000 km/h":61000,"Parker Solar Probe · 692,000 km/h":692000,"Light speed · 1.08 billion km/h":1.079e9};

export function search(text) {
  const t = String(text).toLowerCase();
  let best = null, score = 0;
  for (const e of KB) {
    let n = 0;
    for (const k of e.k) if (t.includes(k)) n += k.length;
    if (n > score) { score = n; best = e; }
  }
  return best;
}

export function fmt(h) {
  if (h < 1) return (h * 60).toFixed(1) + " minutes";
  if (h < 48) return h.toFixed(1) + " hours";
  const d = h / 24;
  if (d < 730) return d.toFixed(1) + " days";
  const y = d / 365.25;
  return y < 1e6 ? y.toLocaleString(undefined, { maximumFractionDigits: 1 }) + " years" : y.toExponential(2) + " years";
}
