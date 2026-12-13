/* A Google Play app, staged like a store hero: a real screenshot in
   a phone frame, lit by the app's colour from above and the Play
   colours from below, with the official badge on the floor. All CSS,
   so it stays sharp at any size and costs no extra image weight. */
export default function PlayPhone({ name, screen, back, acc, href, play, alt }) {
  return (
    <div className="tile t-play-phone" style={{ "--acc": acc }}>
      <a className="pp-stage" href={href} aria-label={name + " — see how it was built"}>
        <span className="pp-glow" aria-hidden="true" />
        <span className="pp-play-light" aria-hidden="true" />
        {back && (
          <span className="pp-phone pp-back" aria-hidden="true">
            <img src={back} alt="" loading="lazy" decoding="async" />
          </span>
        )}
        <span className="pp-phone pp-front">
          <img src={screen} alt={alt} decoding="async" />
          <span className="pp-glare" aria-hidden="true" />
        </span>
        <span className="pp-floor" aria-hidden="true" />
        <span className="pp-name">{name}</span>
      </a>
      <a className="pp-badge" href={play} target="_blank" rel="noopener" data-track="play_badge" data-app={name}>
        <img src="/badges/google-play.png" alt={"Get " + name + " on Google Play"} width="646" height="250" />
      </a>
    </div>
  );
}
