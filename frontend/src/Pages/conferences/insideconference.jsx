import { useParams, useNavigate } from "react-router-dom";
import { getConferenceByRegionAndId } from "./globaldata";
import "./insideconference.css";
import Navbar from "../NewNavbar/Navbar";
import Footer from "../Footer/footer";
import { ALL_PACKAGES } from "../../data/packages";

const REGION = "north-america";
const categoryLabels = {
  "women-leadership": "Women Leadership",
  wellness: "Wellness",
  "ai-stem": "AI & STEM",
  business: "Business",
};

const SESSION_ICONS = ["◈", "◆", "▲", "●", "◉", "★", "◇", "▶"];

const renderBadge = (badge) => {
  if (!badge.includes("WYNx")) return badge;
  const parts = badge.split("WYNx");
  return (
    <>
      {parts[0]}WYN<span style={{ fontSize: "0.70em", verticalAlign: "middle" }}>x</span>{parts[1]}
    </>
  );
};

export default function WynxEventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const conf = getConferenceByRegionAndId(REGION, id);

  if (!conf)
    return (
      <div className="wynx-page">
        <Navbar />
        <div className="wynx-ed-notfound">
          <h2>Conference not found.</h2>
          <button
            className="wynx-ed-back-btn"
            onClick={() => navigate("/conferences")}
          >
            ← Back to Events
          </button>
        </div>
        <Footer />
      </div>
    );

  const paragraphs = conf.description
    ? conf.description.split("\n\n").filter(Boolean)
    : [];

  return (
    <div className="wynx-page">
      <Navbar />

      {/* ── HERO ── */}
      <section className="wynx-ed-hero">
        <div className="wynx-ed-hero__orb" />
        <div className="wynx-ed-hero__img-wrap">
          <img src={conf.image} alt={conf.title} className="wynx-ed-hero__img" />
          <div className="wynx-ed-hero__overlay" />
        </div>
        <div className="wynx-ed-hero__accent-bar" />

        <div className="wynx-ed-hero__content">
          <div className="wynx-ed-hero__top-row">
            <div className="wynx-ed-hero__title-block">
              <div className="wynx-ed-hero__eyebrow">
                <span className="wynx-ed-hero__eyebrow-line" />
                <span className="wynx-ed-hero__cat">{categoryLabels[conf.category]}</span>
              </div>
              <h1 className="wynx-ed-hero__title">{conf.title}</h1>
              <div className="wynx-ed-hero__meta">
                <div className="wynx-ed-hero__meta-item">
                  <span className="wynx-ed-hero__meta-label">📅 Date</span>
                  <span className="wynx-ed-hero__meta-value">{conf.date}</span>
                </div>
                <div className="wynx-ed-hero__meta-div" />
                <div className="wynx-ed-hero__meta-item">
                  <span className="wynx-ed-hero__meta-label">📍 Location</span>
                  <span className="wynx-ed-hero__meta-value">{conf.location}</span>
                </div>
                <div className="wynx-ed-hero__meta-div" />
                <div className="wynx-ed-hero__meta-item">
                  <span className="wynx-ed-hero__meta-label">🏷️ Category</span>
                  <span className="wynx-ed-hero__meta-value">{categoryLabels[conf.category]}</span>
                </div>
              </div>
            </div>

            <div className="wynx-ed-cta-card">
              <p className="wynx-ed-cta-card__label">Secure your spot</p>
              <h3 className="wynx-ed-cta-card__title">{conf.title}</h3>
              <div className="wynx-ed-cta-card__details">
                <div className="wynx-ed-cta-card__row">
                  <span className="wynx-ed-cta-card__row-label">📅 Date</span>
                  <span className="wynx-ed-cta-card__row-val">{conf.date}</span>
                </div>
                <div className="wynx-ed-cta-card__row">
                  <span className="wynx-ed-cta-card__row-label">📍 Venue</span>
                  <span className="wynx-ed-cta-card__row-val">{conf.location}</span>
                </div>
                <div className="wynx-ed-cta-card__row">
                  <span className="wynx-ed-cta-card__row-label">🏷️ Category</span>
                  <span className="wynx-ed-cta-card__row-val">{categoryLabels[conf.category]}</span>
                </div>
              </div>
              <button className="wynx-ed-cta-card__btn" onClick={() => navigate("/awardsnomination")}>
                Register Now
              </button>
              <button
                className="wynx-ed-cta-card__btn wynx-ed-cta-card__btn--outline"
                onClick={() => navigate("/conferences")}
              >
                ← Browse All Events
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── BODY ── */}
      <div className="wynx-ed-body">
        <div className="wynx-ed-body__inner">

          {/* ── ABOUT ── */}
          <section className="wynx-ed-section">
            <h2 className="wynx-ed-section__heading">About This Conference</h2>
            <div className="wynx-ed-section__paragraphs">
              {paragraphs.map((para, i) => (
                <p className="wynx-ed-section__text" key={i}>{para}</p>
              ))}
            </div>
            {conf.fullDescription && (
              <div className="wynx-ed-theme-line">
                <span className="wynx-ed-theme-line__label">Theme</span>
                <p className="wynx-ed-theme-line__text">{conf.fullDescription}</p>
              </div>
            )}
          </section>

          {/* ── PROGRAM SESSIONS & TOPICS ── */}
          {conf.themes && conf.themes.length > 0 && (
            <section className="wynx-ed-section wynx-ed-section--sessions">

              {/* Section header */}
              <div className="wynx-ed-sessions__header">
                <h2 className="wynx-ed-sessions__title">Program Sessions &amp; Topics</h2>
                <p className="wynx-ed-sessions__sub">
                  Explore the key focus areas and session themes covered at this conference.
                </p>
              </div>

              {/* Topics grid — clean cards, no numbers */}
              <div className="wynx-ed-topics-grid">
                {conf.themes.map((theme, i) => (
                  <div key={i} className="wynx-ed-topic-card">
                    <div className="wynx-ed-topic-card__body">
                      <span className="wynx-ed-topic-card__icon">
                        {SESSION_ICONS[i % SESSION_ICONS.length]}
                      </span>
                      <span className="wynx-ed-topic-card__label">{theme}</span>
                    </div>
                    <div className="wynx-ed-topic-card__bar" />
                  </div>
                ))}
              </div>

            </section>
          )}

        </div>

        {/* ── PRICING ── */}
        <section className="wynx-ed-pricing">
          <div className="wynx-ed-pricing__inner">
            <div className="wynx-ed-pricing__header-block">
              <div className="wynx-ed-pricing__eyebrow">
                <span className="wynx-ed-pricing__eyebrow-line" />
                <span className="wynx-ed-pricing__eyebrow-text">Registration</span>
                <span className="wynx-ed-pricing__eyebrow-line" />
              </div>
              <h2 className="wynx-ed-pricing__heading">Registration Packages</h2>
              <p className="wynx-ed-pricing__sub">
                Choose the pass that fits your goals — every ticket is a step toward transformation.
              </p>
            </div>

            <div className="wynx-ed-pricing__grid">
              {ALL_PACKAGES.map((plan) => (
                <div
                  key={plan.id}
                  className={`wynx-ed-price-card${plan.badge ? " wynx-ed-price-card--highlight" : ""}`}
                >
                  {plan.badge && (
                    <span className="wynx-ed-price-card__popular">{plan.badge}</span>
                  )}
                  <span className="wynx-ed-price-card__badge">{renderBadge(plan.name)}</span>
                  <div className="wynx-ed-price-card__price-row">
                    <span className="wynx-ed-price-card__price">${plan.price}</span>
                    <span className="wynx-ed-price-card__period">
                      {plan.mode === "virtual" ? "virtual · per person" : "in-person · per person"}
                    </span>
                  </div>
                  <ul className="wynx-ed-price-card__features">
                    {plan.features.map((f, i) => (
                      <li key={i} className="wynx-ed-price-card__feature">
                        <span className="wynx-ed-price-card__check">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    className="wynx-ed-price-card__btn"
                    onClick={() =>
                      navigate("/awardsnomination", {
                        state: {
                          resumeStep: 1,
                          resumePackageData: { mode: plan.mode, packageId: plan.id },
                        },
                      })
                    }
                  >
                    Get This Pass
                  </button>
                </div>
              ))}
            </div>

            <hr className="wynx-ed-pricing__bottom-sep" />
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
}