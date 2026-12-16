import { useNavigate } from "react-router-dom";
import { SantaHat, HollyDivider, EmblemGarnish } from "./decor";
import "./ChristmasHero.css";

/**
 * ChristmasHero — self-contained, replaceable hero built around
 * `/hero_christmas.png` (trophy, Christmas tree, gifts, snow & pine boughs).
 *
 * ▸ All styles live in ChristmasHero.css (every selector prefixed `ch-`).
 * ▸ Nothing outside `src/christmas/hero/` depends on this component.
 * ▸ To swap or revert the hero, toggle `USE_CHRISTMAS_HERO` in
 *   `Pages/Landingpage/landing.jsx`.
 */

const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: (i * 41 + 3) % 98,
  s: 2 + ((i * 7) % 4) * 1.1,
  d: 10 + ((i * 5) % 8),
  t: -((i * 1.9) % 14),
  w: 12 + ((i * 11) % 24),
  o: 0.35 + ((i * 13) % 4) * 0.14,
}));

const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  x: 50 + ((i * 23) % 48),
  s: 2 + (i % 3) * 1.1,
  d: 9 + (i % 6) * 1.6,
  t: -((i * 2.1) % 15),
}));

/* Subtle twinkling starlight glints aligned with IMG_0997.PNG (tree star, trophy globe, fairy lights) */
const GLINTS = [
  { id: 1, x: "89.2%", y: "15.2%", s: 26, d: "3.4s", t: "0s" },
  { id: 2, x: "75.5%", y: "24.5%", s: 20, d: "4.2s", t: "-1.1s" },
  { id: 3, x: "86.0%", y: "42.0%", s: 14, d: "3.8s", t: "-2.2s" },
  { id: 4, x: "93.0%", y: "54.0%", s: 15, d: "4.6s", t: "-0.7s" },
  { id: 5, x: "84.0%", y: "62.0%", s: 14, d: "3.6s", t: "-2.9s" },
  { id: 6, x: "4.5%",  y: "12.5%", s: 14, d: "4.0s", t: "-1.6s" },
];

const STATS = [
  ["200+", "Speakers"],
  ["50K+", "Attendees"],
  ["120+", "Awards"],
  ["30+", "Countries"],
];

export default function ChristmasHero({ emblemSrc }) {
  const navigate = useNavigate();
  const heroBgUrl = `${process.env.PUBLIC_URL}/IMG_0997.PNG`;

  return (
    <section
      className="ch-hero"
      style={{ "--ch-hero-bg": `url("${heroBgUrl}")` }}
      aria-label="WYNx Award Winning Talks — Christmas"
    >
      {/* ── Cinematic Christmas backdrop ── */}
      <div className="ch-bg" aria-hidden="true" />
      <div className="ch-scrim" aria-hidden="true" />
      <div className="ch-warm-aura" aria-hidden="true" />

      {/* ── Live animations: snowfall, golden stardust, twinkling glints ── */}
      <div className="ch-fx" aria-hidden="true">
        {FLAKES.map((f) => (
          <span
            key={f.id}
            className="ch-flake"
            style={{
              "--x": `${f.x}%`,
              "--s": `${f.s}px`,
              "--d": `${f.d}s`,
              "--t": `${f.t}s`,
              "--w": `${f.w}px`,
              "--o": f.o,
            }}
          />
        ))}
        {SPARKS.map((p) => (
          <span
            key={`s${p.id}`}
            className="ch-spark"
            style={{ "--x": `${p.x}%`, "--s": `${p.s}px`, "--d": `${p.d}s`, "--t": `${p.t}s` }}
          />
        ))}
        {GLINTS.map((g) => (
          <span
            key={g.id}
            className="ch-glint"
            style={{
              left: g.x,
              top: g.y,
              "--gs": `${g.s}px`,
              "--gd": g.d,
              "--gt": g.t,
            }}
          />
        ))}
      </div>

      {/* ── Foreground content ── */}
      <div className="ch-inner">
        <div className="ch-copy">
          <div className="ch-eyebrow ch-rise ch-rise-0">
            <span className="ch-eyebrow-star" aria-hidden="true">✦</span>
            EVERY WIN HAS A STORY TO TALK
          </div>

          <h1 className="ch-title ch-rise ch-rise-1">
            <SantaHat />
            <span className="ch-title-line">
              <span className="ch-white">WYNx</span>{" "}
              <span className="ch-gold">Award</span>
            </span>
            <br />
            <span className="ch-title-line">
              <span className="ch-gold">Winning</span>{" "}
              <span className="ch-white">Talks</span>
            </span>
          </h1>

          <div className="ch-rule ch-rise ch-rise-2" aria-hidden="true">
            <span />
            <HollyDivider />
            <span />
          </div>

          <p className="ch-sub ch-rise ch-rise-2">
            The world's most celebrated conference for breakthrough thinkers, visionary leaders, and
            award-winning speakers. Inspire. Connect. Transform.
          </p>

          <div className="ch-actions ch-rise ch-rise-3">
            <button className="ch-btn ch-btn--gold" onClick={() => navigate("/conferences")}>
              <span>Explore Talks</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button
              className="ch-btn ch-btn--ghost"
              onClick={() => document.getElementById("SpeakerSpotlights")?.scrollIntoView({ behavior: "smooth" })}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              <span>Watch Highlights</span>
            </button>
          </div>

          <div className="ch-stats ch-rise ch-rise-4">
            {STATS.map(([val, lbl]) => (
              <div className="ch-stat" key={lbl}>
                <span className="ch-stat-val">{val}</span>
                <span className="ch-stat-lbl">{lbl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 7 Years of Excellence Emblem floating in the dark emerald center-left space */}
        {emblemSrc && (
          <div className="ch-emblem-wrap ch-rise ch-rise-2">
            <div className="ch-emblem-aura" aria-hidden="true" />
            <img className="ch-emblem" src={emblemSrc} alt="Celebrating 7 Years of Excellence" />
            <EmblemGarnish />
          </div>
        )}
      </div>

      {/* Mobile-only showcase strip so the trophy, tree & gifts shine cleanly below the text */}
      <div className="ch-mobile-visual" aria-hidden="true" />
    </section>
  );
}
