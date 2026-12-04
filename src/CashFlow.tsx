import { useEffect, useRef, useState } from "react";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

/** Counts a dollar amount up when it scrolls into view (and between values when it changes). */
export function CountUp({ value, duration = 1000, delay = 900 }: { value: number; duration?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const started = useRef(false);
  const [text, setText] = useState(() => fmt(0));
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (reduced()) { shown.current = value; setText(fmt(value)); return; }
    const from = shown.current;
    const dur = started.current ? 700 : duration;   // first run counts up; later period changes are quicker
    let raf = 0;
    const t0 = performance.now() + (started.current ? 0 : delay);
    started.current = true;
    const tick = (now: number) => {
      const p = Math.min(Math.max((now - t0) / dur, 0), 1);
      const eased = 1 - Math.pow(1 - p, 3);            // ease-out
      shown.current = from + (value - from) * eased;
      setText(fmt(shown.current));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value, duration, delay]);

  return <span ref={ref} className="count-up">{text}</span>;
}

/** The cash-flow chart as inline SVG so the line and area can reveal left to right. */
export function CashFlowChart({ replay }: { replay: number }) {
  return (
    <svg
      key={replay}
      className={`cf-chart${replay > 0 ? " replay" : ""}`}
      viewBox="0 0 509 190.837"
      fill="none"
      role="img"
      aria-label="Cash flow rises steadily from January through June"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="cfGrad" x1="261" y1="0.836939" x2="261" y2="182.837" gradientUnits="userSpaceOnUse">
          <stop offset="0.641167" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
      </defs>
      <g className="cf-reveal">
        <path
          d="M509 0.836939C428.416 5.76513 423.426 123.749 343.667 137.337C277.896 148.542 244.591 84.9375 178.333 91.8369C106.466 99.3205 83.4687 165.599 13 182.837H509V0.836939Z"
          fill="#CCE6E6"
        />
        <path
          d="M509 0.836939C428.416 5.76513 423.426 123.749 343.667 137.337C277.896 148.542 244.591 84.9375 178.333 91.8369C106.466 99.3205 83.4687 165.599 13 182.837H509V0.836939Z"
          fill="url(#cfGrad)"
        />
        <path
          d="M15 182.75C85.0425 165.512 107.901 99.2336 179.333 91.75C245.191 84.8506 278.294 148.455 343.667 137.25C422.943 123.662 427.903 5.67822 508 0.750025"
          stroke="#008080"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <line x1="14.7786" y1="190.337" x2="508" y2="190.337" stroke="#D5D5D5" />
    </svg>
  );
}
