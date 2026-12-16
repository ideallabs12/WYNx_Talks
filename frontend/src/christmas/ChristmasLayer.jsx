import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * ChristmasLayer — site-wide, purely decorative overlay.
 * Currently: a light canvas snowfall.
 *  • pointer-events: none  → never blocks interaction
 *  • fewer flakes on small screens
 *  • paused while the tab is hidden, disabled with prefers-reduced-motion
 *  • switched off on payment / nomination forms to keep them calm & readable
 */
const QUIET_ROUTES = ["/awardsnomination", "/checkout", "/preview", "/success"];

export default function ChristmasLayer() {
  const { pathname } = useLocation();
  const quiet = QUIET_ROUTES.some((r) => pathname.startsWith(r));

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--xm-footer-bg",
      `url("${process.env.PUBLIC_URL}/footer_christmas.png")`
    );
  }, []);

  return quiet ? null : <Snowfall />;
}

function Snowfall() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let raf = 0;
    let flakes = [];

    const build = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const n = w < 768 ? 22 : 48;
      flakes = Array.from({ length: n }, () => spawn(true));
    };
    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.35 + Math.random() * 0.75,
      amp: 8 + Math.random() * 18,
      ph: Math.random() * Math.PI * 2,
      sp: 0.004 + Math.random() * 0.006,
      a: 0.28 + Math.random() * 0.45,
      gold: Math.random() < 0.12,
    });

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.ph += f.sp;
        const x = f.x + Math.sin(f.ph) * f.amp;
        if (f.y > h + 10) Object.assign(f, spawn(false));
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold ? `rgba(233,200,119,${f.a})` : `rgba(255,255,255,${f.a})`;
        ctx.fill();
      }
    };

    build();
    tick();
    window.addEventListener("resize", build);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
    };
  }, []);

  return <canvas ref={ref} className="xm-snow" aria-hidden="true" />;
}
