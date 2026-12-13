import { useEffect, useRef, useState } from "react";

/* A small three-reel slot machine, in the spirit of CompKit's slots
   game. The reels are long strips of product icons, moved with a CSS
   transform; every spin lands three KrisCreates marks on the payline.
   The prize text is in the HTML from the start (hidden until the win),
   so the prerender and screen readers have it. */

const SYMBOLS = [
  { src: "/logos/compkit.png", alt: "CompKit" },
  { src: "/logos/truck-it-icon.png", alt: "Truck It" },
  { src: "/logos/pokellectr-icon.png", alt: "Pokellectr" },
  { src: "/logos/clippd-icon.png", alt: "ClippD" },
  { src: "/logos/retroreboot-icon.png", alt: "RetroReboot" },
  { src: "/logo-mark.png", alt: "KrisCreates", win: true },
];
const N = SYMBOLS.length;
const WIN = SYMBOLS.findIndex((s) => s.win);
const LOOPS = 7;
const STRIP = Array.from({ length: N * LOOPS + 2 }, (_, i) => SYMBOLS[i % N]);
/* where each reel rests before the first spin: mixed, never a line */
const START = [2, 4, 1];
const LAND = [N * 4 + WIN, N * 5 + WIN, N * 6 + WIN];
const TIMES = [1300, 1750, 2200];

export default function SlotMachine({ email }) {
  const [pos, setPos] = useState(START);
  const [anim, setAnim] = useState(false);
  const [state, setState] = useState("idle"); // idle | spinning | won
  const cell = useRef(null);
  const [h, setH] = useState(64);

  useEffect(() => {
    const measure = () => cell.current && setH(cell.current.getBoundingClientRect().height);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const spin = () => {
    if (state === "spinning") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* jump back to the same symbols one strip-length up, with no
       transition, so every spin has the same distance to travel */
    setAnim(false);
    setPos((p) => p.map((v) => v % N));
    setState("spinning");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnim(!reduce);
        setPos(LAND);
        setTimeout(() => setState("won"), reduce ? 50 : TIMES[2] + 150);
      }),
    );
  };

  return (
    <div className={"slots is-" + state}>
      <div className="slots-lights" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => <i key={i} />)}
      </div>
      <p className="slots-title">Developer slots</p>

      <div className="slots-window" aria-hidden="true">
        {pos.map((p, r) => (
          <div className="reel" key={r}>
            <div
              className="reel-strip"
              style={{
                transform: `translateY(${-(p - 1) * h}px)`,
                transition: anim ? `transform ${TIMES[r]}ms cubic-bezier(.15,.75,.25,1.04)` : "none",
              }}
            >
              {STRIP.map((s, i) => (
                <div className="reel-cell" key={i} ref={i === 0 && r === 0 ? cell : undefined}>
                  <img src={s.src} alt="" width="56" height="56" draggable="false" />
                </div>
              ))}
            </div>
          </div>
        ))}
        <span className="payline" />
      </div>

      <button type="button" className="slots-spin" onClick={spin} disabled={state === "spinning"} data-track="slot_spin">
        {state === "won" ? "Spin again" : state === "spinning" ? "Good luck…" : "Spin"}
      </button>

      <div className="slots-win" role="status" aria-live="polite">
        <span className="win-k">Jackpot</span>
        <span className="win-v">A developer who sticks around after launch.</span>
        <span className="win-s">No hand-offs. No disappearing acts.</span>
        <a href={"mailto:" + email} data-track="email" data-where="jackpot">Claim your prize →</a>
      </div>
    </div>
  );
}
