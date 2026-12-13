import "./styles.css";
import { useEffect, useState } from "react";
import { profile, projects, capability, office, links, howIWork } from "./data";
import SlotMachine from "./components/SlotMachine.jsx";
import PlayPhone from "./components/PlayPhone.jsx";
import { siPhp, siJavascript, siReact, siPython, siKotlin, siLinux } from "simple-icons";

const TECH = { php: siPhp, javascript: siJavascript, react: siReact, python: siPython, kotlin: siKotlin, linux: siLinux };

function TechIcon({ id }) {
  const ic = TECH[id];
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill={"#" + ic.hex}>
      <path d={ic.path} />
    </svg>
  );
}

/* CompKit's live version, from the licence server's own release
   manifest. The licence server sends no CORS headers, so this goes
   through a same-origin rewrite: vercel.json on Vercel, the Vite
   proxy locally. The prerender ships the value in data.js. */
function useLiveVersions() {
  const [live, setLive] = useState({});
  useEffect(() => {
    let off = false;
    fetch("/api/compkit-release")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!off && j && /^\d+\.\d+\.\d+$/.test(j.version)) {
          setLive({ compkit: { version: "v" + j.version, released: j.released } });
        }
      })
      .catch(() => {});
    return () => {
      off = true;
    };
  }, []);
  return live;
}

function fmtDate(ymd) {
  if (!ymd) return "";
  const d = new Date(ymd + "T12:00:00Z");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const ext = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});

function Status({ tone, children }) {
  return (
    <span className={"status status-" + tone}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

/* ---------------------------------------------------------
   THE BENTO — the whole story on the first screen
--------------------------------------------------------- */
function Bento({ live }) {
  const ck = live.compkit;
  return (
    <section className="bento wrap" aria-label="At a glance">
      <div className="tile t-intro">
        <p className="kicker">{profile.handle} · {profile.role} · UK</p>
        <h1>
          Built it. Shipped it. <span>Still running it.</span>
        </h1>
        <p className="t-intro-sub">{profile.short}</p>
        <ul className="t-intro-stack" aria-label="Main languages and platforms">
          {profile.stackLine.map((s) => (
            <li key={s.label}>
              {s.icons.map((i) => <TechIcon key={i} id={i} />)}
              {s.label}
            </li>
          ))}
        </ul>
        <div className="btn-row">
          <a className="btn btn-go" href={"mailto:" + profile.email} data-track="hire_me" data-where="hero">Hire me</a>
          <a className="btn btn-ghost" href="#work">See the work</a>
          <a className="t-intro-mail" href={"mailto:" + profile.email} data-track="email" data-where="hero">{profile.email}</a>
        </div>
      </div>

      <a className="tile t-shot t-designer" href="#compkit" style={{ "--acc": "#0091ff" }}>
        <img src="/shots/compkit-site-designer.webp" alt="CompKit's Design your site, editing the Arcade design live" width="1280" height="800" />
        <span className="tag">CompKit · Design your site</span>
      </a>

      <a className="tile t-live" href="#compkit">
        <span className="kicker">CompKit live</span>
        <b>{ck ? ck.version : byId.compkit.version}</b>
        <small>{ck && ck.released ? "released " + fmtDate(ck.released) : "read from the licence server"}</small>
      </a>

      <div className="tile t-status">
        <span className="kicker">Status</span>
        <b><i className="pulse" aria-hidden="true" />Available for contract work</b>
        <small>{profile.pitch}</small>
      </div>

      <PlayPhone
        name="Truck It"
        acc="#2b6fd6"
        href="#truck-it"
        screen="/shots/truckit-day-j11.webp"
        back="/shots/truckit-day-filter-parking.webp"
        alt="Truck It Lets Park map at M6 junction 11"
        play={byId["truck-it"].links.find((l) => l.href.includes("play.google")).href}
      />

      <PlayPhone
        name="Pokellectr"
        acc="#f2c200"
        href="#pokellectr"
        screen="/shots/pokellectr-scan.webp"
        back="/shots/pokellectr-sell.webp"
        alt="Pokellectr scanning a trading card"
        play={byId.pokellectr.links.find((l) => l.href.includes("play.google")).href}
      />

      <div className="tile t-scratch">
        <SlotMachine email={profile.email} />
      </div>

      <a className="tile t-shot t-rr" href="#retroreboot" style={{ "--acc": "#e5323a" }}>
        <img src="/shots/retroreboot-friends.webp" alt="RetroReboot's add-a-friend screen" width="1280" height="800" />
        <span className="tag">RetroReboot</span>
      </a>

      <a className="tile t-shot t-clip" href="#clippd" style={{ "--acc": "#5b3df5" }}>
        <img src="/shots/clippd-dashboard-2026-12.webp" alt="ClippD dashboard" width="1280" height="800" />
        <span className="tag">ClippD</span>
      </a>

      <a className="tile t-play" href="#truck-it">
        <img src="/logos/truck-it-icon.png" alt="" width="54" height="54" />
        <img src="/logos/pokellectr-icon.png" alt="" width="54" height="54" />
        <span>
          <span className="kicker">On Google Play</span>
          <b>2 apps live</b>
        </span>
      </a>
    </section>
  );
}

/* ---------------------------------------------------------
   A PRODUCT — a full-colour flood, details folded underneath
--------------------------------------------------------- */
function Product({ p, live, flip }) {
  const lv = p.liveVersion && live[p.liveVersion];
  const stack = p.images.slice(0, 3);
  return (
    <article
      id={p.id}
      className={"flood" + (flip ? " flip" : "") + (p.arcade ? " arcade" : "") + (p.onFlood !== "#ffffff" ? " light" : "")}
      style={{ "--fl": p.flood, "--on": p.onFlood, "--acc": p.accent }}
    >
      <div className="wrap flood-top">
        <div className="flood-copy">
          <p className="flood-no">
            {p.no} — {p.kind}
          </p>
          {p.wordmark ? (
            <h2 className="flood-wordmark">
              <img src={p.wordmark} alt={p.name} width="797" height="260" />
            </h2>
          ) : (
            <div className="flood-brand">
              <img className="flood-icon" src={p.logo} alt="" width="120" height="120" />
              <h2>{p.name}</h2>
            </div>
          )}
          <p className="flood-pitch">{p.pitch}</p>
          <p className="flood-meta">
            <Status tone={p.tone}>{p.status}</Status>
            <span>{lv ? lv.version : p.version}</span>
            <span>{p.platform}</span>
          </p>
          {p.links.length > 0 && (
            <div className="btn-row">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} className={l.primary ? "btn btn-on" : "btn btn-line"} {...ext(l.href)} data-track="product_link" data-product={p.id} data-label={l.label}>
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className={"flood-stack stack-" + p.shots + " n" + stack.length} aria-hidden="true">
          {stack.map((im) => (
            <img key={im.src} src={im.src} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
      </div>

      {p.family && (
        <div className="wrap">
          <p className="family-k">The CompKit family</p>
          <ul className="family" aria-label={p.name + " products"}>
            {p.family.map((f) => (
              <li key={f.name} className={f.wide ? "wide" : undefined}>
                <img src={f.src} alt={"CompKit " + f.name} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="wrap">
        <details className="panel">
          <summary>
            <span>How it's built</span>
            <small>{p.stack.slice(0, 4).join(" · ")}</small>
          </summary>
          <div className="panel-grid">
            <div className="panel-body">
              <p className="blurb">{p.blurb}</p>
              {p.body.map((para, i) => <p key={i}>{para}</p>)}
            </div>
            <aside className="panel-side">
              <p className="kicker">Highlights</p>
              <ul className="highlights">
                {p.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <p className="kicker">Stack</p>
              <ul className="chips">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </aside>
          </div>
          <div className={"gallery gallery-" + p.shots} role="list" aria-label={p.name + " screenshots"}>
            {p.images.map((im) => (
              <figure key={im.src} role="listitem">
                <img src={im.src} alt={im.caption} loading="lazy" decoding="async" />
                <figcaption>{im.caption}</figcaption>
              </figure>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}

export default function App() {
  const live = useLiveVersions();
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip" href="#work">Skip to the work</a>

      <header className="top">
        <div className="wrap top-in">
          <a href="#top" className="mark">
            <img src="/logo-mark.png" alt="" width="26" height="26" />
            {profile.handle} <span>/ {profile.role}</span>
          </a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
            <a className="btn btn-go btn-sm" href={"mailto:" + profile.email} data-track="hire_me" data-where="header">Hire me</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <Bento live={live} />

        <nav id="work" className="wrap jump" aria-label="Products">
          {projects.map((p) => (
            <a key={p.id} href={"#" + p.id} style={{ "--acc": p.accent }}>
              <img src={p.logo} alt="" width="36" height="36" />
              <span>
                <b>{p.name}</b>
                <small>{p.kind}</small>
              </span>
            </a>
          ))}
        </nav>

        {projects.map((p, i) => <Product key={p.id} p={p} live={live} flip={i % 2 === 1} />)}

        <section id="stack" className="wrap stack-section">
          <h2 className="big">How I work</h2>
          <ol className="steps">
            {howIWork.map((s, i) => (
              <li key={s.k}>
                <span className="step-no">0{i + 1}</span>
                <b>{s.k}</b>
                <p>{s.v}</p>
              </li>
            ))}
          </ol>
          <h3 className="sub-big">The stack</h3>
          <div className="cap-grid">
            {capability.map((c) => (
              <div key={c.title} className="cap">
                <p className="kicker">{c.title}</p>
                <ul className="chips">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2 className="big">Got something to build? <span>Need someone to keep it running?</span></h2>
            <div className="btn-row">
              <a className="btn btn-go btn-lg" href={"mailto:" + profile.email} data-track="email" data-where="contact">{profile.email}</a>
            </div>
            <ul className="elsewhere">
              {links.map((l) => (
                <li key={l.href}><a href={l.href} {...ext(l.href)} data-track="profile_link" data-label={l.label}>{l.label}</a></li>
              ))}
            </ul>
            <div className="company">
              <div>
                <p className="kicker">Company</p>
                <p>{office.company}, trading as {office.tradingAs}. {office.registration}.</p>
              </div>
              <div>
                <p className="kicker">This site</p>
                <p>{office.site}</p>
              </div>
              <div>
                <p className="kicker">Policies</p>
                <ul>
                  {office.policies.map((l) => (
                    <li key={l.href}><a href={l.href} {...ext(l.href)}>{l.label}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>© {year} {office.company} trading as {profile.handle}</span>
          <span>No cookies. Anonymous visit counts only. Built by hand.</span>
        </div>
      </footer>
    </>
  );
}
