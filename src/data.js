/* =========================================================
   SITE DATA
   Single source of truth for every string on the site.
   Real figures only: nothing here is rounded up or invented.
   ========================================================= */

export const profile = {
  name: "Kris",
  handle: "KrisCreates",
  role: "Full-stack developer",
  location: "United Kingdom",
  email: "hello@kriscreates.co.uk",
  headline: "Built it. Shipped it. Still running it.",
  pitch: "UK-based · independent · from first commit to live product",
  stackLine: [
    { label: "PHP", icons: ["php"] },
    { label: "JavaScript / React", icons: ["javascript", "react"] },
    { label: "Python", icons: ["python"] },
    { label: "Kotlin", icons: ["kotlin"] },
    { label: "React Native", icons: ["react"] },
    { label: "Linux servers", icons: ["linux"] },
  ],
  short:
    "A competition platform, two Android apps, a video publishing pipeline and a games console for tablets. I designed, built, hosted and still run the lot.",
  intro:
    "Fifteen years self-taught. A competition website platform with its own hosting, designers, game engine and licence server; two Android apps on Google Play; a video pipeline; and a games console for family tablets. Same person on the schema, the canvas, the server and the stylesheet.",
};

/* The spec panel beside the headline. A row with `live` is refreshed
   in the browser; the value here is what the prerender ships. */
export const spec = [
  { k: "Status", v: "Available for contract work", dot: true },
  { k: "Based", v: "United Kingdom · remote" },
  { k: "On Google Play", v: "2 apps" },
  { k: "CompKit engine", v: "v3.5.4", live: "compkit" },
  { k: "Self-taught", v: "15 years" },
];

/* ---------------------------------------------------------
   PROJECTS — in the order they appear
   accent: the product's own colour (stripes, fills)
   ink:    a darker cut of it, readable as text on paper
   shots:  "landscape" | "phone" | "none"
--------------------------------------------------------- */
export const projects = [
  {
    id: "compkit",
    no: "01",
    name: "CompKit",
    kind: "Competition platform",
    status: "Live",
    tone: "live",
    year: "2025 —",
    version: "v3.5.4",
    liveVersion: "compkit",
    platform: "Web · PHP · JS",
    accent: "#0091ff",
    flood: "#0091ff",
    onFlood: "#ffffff",
    pitch: "Design the website. Build the games. Run the whole thing on servers I manage.",
    ink: "#0067b8",
    logo: "/logos/compkit.png",
    wordmark: "/logos/compkit/compkit-wordmark.webp",
    family: [
      { name: "Websites", src: "/logos/compkit/websites.webp" },
      { name: "Game Engine", src: "/logos/compkit/game-engine.webp" },
      { name: "Companion app", src: "/logos/compkit/companion.webp" },
      { name: "Themes", src: "/logos/compkit/themes.webp" },
      { name: "Extra", src: "/logos/compkit/extra.webp", wide: true },
    ],
    blurb:
      "CompKit started as a plugin that turned instant-win results into games. It's grown into a complete platform for UK competition businesses: browser-based website and game design, automatic site building, hosting and the software behind it.",
    body: [
      "Design your site is a full website designer that runs in the browser. Choose from nine genuinely different designs, each with its own layout, then change the name, logo, colours, style, sections and prizes. The real site redraws as you work, on desktop or phone. Design your game works the same way for all nine games. Every setting and picture is editable, with a live phone preview that plays exactly as a customer would see it. Designs are saved to my server, so the finished build uses exactly what was designed.",
      "CompKit Websites handles the hosting and site creation. A business signs up and its website is automatically built from its saved design in about three minutes, on servers I run. Owners connect their own domain, set their colours and go live from a dashboard designed around running competitions. It shows takings, tickets sold and what's ending soon, without ever showing them a conventional admin screen. There's also a companion phone app for running live draws directly onto the website.",
      "Underneath it all are the Game Engine, where the original product began, and the licence server that sells it. The engine hooks into WooCommerce order completion, plays the reveal on the confirmation page and holds the confirmation email until every ticket has been played. Games are served remotely by the licence server. Nothing is included in the plugin zip, so removing a licence check leaves you with a plugin and no games. The same server builds white-label versions for agencies and stages every release on demo sites before it reaches customers.",
    ],
    highlights: [
      "Design your site: nine full designs, edited live on desktop and phone",
      "Design your game: every setting and picture, in a live phone preview",
      "Websites built automatically from saved designs in about three minutes",
      "Owner dashboard for takings, tickets and what's ending soon",
      "Nine premium canvas games, from scratch cards to boxing",
      "Remote game delivery, agency white-labelling and staged releases",
    ],
    stack: ["PHP 8", "JavaScript", "HTML5 Canvas", "WordPress", "WooCommerce", "MySQL", "Linux VPS", "nginx", "Bash", "Stripe", "REST APIs"],
    links: [
      { label: "compkit.kriscreates.co.uk", href: "https://compkit.kriscreates.co.uk", primary: true },
      { label: "Design your site", href: "https://build.compkit.site/" },
      { label: "Design your game", href: "https://demos.kriscreates.co.uk/compkit/design-your-game/" },
    ],
    shots: "landscape",
    images: [
      { src: "/shots/compkit-site-designer.webp", caption: "Design your site: the Arcade layout, updated live with the business's own name" },
      { src: "/shots/compkit-game-designer.webp", caption: "Design your game: edit every setting and picture, then play the phone preview" },
      { src: "/shots/compkit-site-turbo.webp", caption: "A finished Turbo site, with tickets, countdowns, winners and instant wins" },
      { src: "/shots/compkit-owner-dashboard.webp", caption: "The owner's dashboard: takings, tickets sold and what's ending soon (sample data)" },
      { src: "/shots/compkit-scratchcard-play-black-gold.webp", caption: "Scratch Card in play: symbols game, sums game and prize vault" },
      { src: "/shots/compkit-racecar-play-rival-rush.webp", caption: "Race Car in play, complete with sponsor boards trackside" },
    ],
  },
  {
    id: "truck-it",
    no: "02",
    name: "Truck It Lets Park",
    kind: "Android app and data pipeline",
    status: "Live on Google Play",
    tone: "live",
    year: "2026 —",
    version: "Android",
    platform: "React Native",
    accent: "#2b6fd6",
    flood: "#0f2a52",
    onFlood: "#ffffff",
    pitch: "Where can a lorry stop tonight for free? More than 4,500 stops, mapped from OpenStreetMap.",
    ink: "#1f56ad",
    logo: "/logos/truck-it-icon.png",
    blurb:
      "A parking map for lorry drivers. It answers a question most sat-navs can't: where can I stop tonight without paying for it?",
    body: [
      "There is no national dataset of UK lay-bys or lorry parking. Data.gov.uk, DfT lorry-parking surveys and the devolved studies provide aggregate figures, not a usable list of places. So I built one. The data comes from OpenStreetMap, using Geofabrik extracts for Great Britain and Northern Ireland, processed locally in Python. Features are filtered for explicit HGV, lay-by or rest-area signals, then deduplicated and enriched. The app contains over 4,500 stops, alongside low bridges, weight limits, forecourt shops with lorry access, and service areas with details of showers, fuel brands and overnight prices.",
      "The important part is knowing what the data doesn't tell you. OpenStreetMap doesn't say whether a site allows overnight parking, so every stop gets a classification showing exactly how much is known. If nobody has confirmed it, the app says 'nobody has said'. It doesn't pretend otherwise. Drivers can fill in the gaps with one-tap check-ins, available spaces, photos of entrances and places missing from the map. That shared data runs through a PHP/MySQL service. Location is used to sort results by distance and never leaves the phone.",
      "Route planning, sat-nav hand-off and the driving-hours ring sit in the Pro tier. It's a one-off £6.99, with no subscription. Enter two towns and the app lists every stop near the route, in driving order, with an arrival time. Stops you can't legally reach before your remaining hours run out fade away. Day and night map styles, offline map regions and fuel-card filters are available to everyone. The map, locations and reporting remain free. The shared data is what makes it useful.",
    ],
    highlights: [
      "Over 4,500 stops, processed from OSM extracts in Python",
      "Confidence-graded parking information, with unknowns clearly labelled",
      "Route planning, arrival times and a driving-hours ring",
      "Driver check-ins, photos, spaces available and missing locations",
      "Low bridges, weight limits, services and fuel-card map layers",
      "No adverts, accounts or tracking",
    ],
    stack: ["React Native", "Expo", "TypeScript", "MapLibre", "OSRM", "Python", "pyosmium", "OpenStreetMap", "PHP", "MySQL", "Play Billing"],
    links: [
      { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=uk.hgvparking.app", primary: true },
      { label: "hgvparking.kriscreates.co.uk", href: "https://hgvparking.kriscreates.co.uk" },
    ],
    shots: "phone",
    images: [
      { src: "/shots/truckit-day-j11.webp", caption: "M6 J11: parking, fuel-card sites, shops and low bridges on one map" },
      { src: "/shots/truckit-day-filter-parking.webp", caption: "Filter the map to find the kind of stop you need" },
      { src: "/shots/truckit-day-layby-facilities.webp", caption: "A lay-by's details: what's known and what's still unconfirmed" },
      { src: "/shots/truckit-day-layby-bridges.webp", caption: "Low bridges and weight limits around each stop" },
    ],
  },
  {
    id: "pokellectr",
    no: "03",
    name: "Pokellectr",
    kind: "Android app",
    status: "Live on Google Play",
    tone: "live",
    year: "2026 —",
    version: "Android",
    platform: "React Native",
    accent: "#f2c200",
    flood: "#f2c200",
    onFlood: "#2b2200",
    pitch: "Scan a trading card in about a second. Get a finished eBay listing, ready to sell.",
    ink: "#806500",
    onAccent: "#2b2200",
    logo: "/logos/pokellectr-icon.png",
    blurb:
      "Identifying a card takes a second. Turning it into a listing takes considerably longer. Pokellectr does both: it identifies the card, writes the listing and puts it on eBay.",
    body: [
      "The full card catalogue lives inside the app, so identification is instant and works without a signal, whether you're at a fair or sitting in the car. Reading the card uses ML Kit OCR, but card text is far from straightforward. Attack names get mistaken for card names, collector numbers arrive mangled and promotional cards can use set codes that differ from the stored data. The parser identifies the name from the card layout, matches it word by word, checks the number against the set size and requires two agreeing reads before accepting a result. When foil glare defeats the text reader, a difference hash of the artwork identifies the card by its picture instead.",
      "Selling is where the time savings add up. Connect an eBay account through my own OAuth server. The app never holds the account token. Select fifty cards and Pokellectr writes each listing with every item-specific field eBay requires, using today's market prices and a minimum price you set. When a card sells, it leaves the binder automatically. For marketplaces without a usable API, the app generates import files for their own tools: Cardmarket, TCGplayer and Whatnot.",
      "There's more than scanning and selling. The grade checker straightens a card using a homography, then measures centring as geometry. Pack sessions track every pull against the cost of the box. There are also set checklists, price history and Google sign-in backup to my own server. Pro is available monthly, yearly or as a one-off lifetime purchase. Scanning itself is never behind a paywall.",
    ],
    highlights: [
      "Full card catalogue stored on the phone, available offline",
      "Two agreeing OCR reads, with artwork-hash fallback",
      "Complete eBay listings, with item-specific fields filled in",
      "Import files for Cardmarket, TCGplayer and Whatnot",
      "Grade checker measures centring, corners and edge wear",
    ],
    stack: ["React Native", "Expo", "TypeScript", "ML Kit OCR", "eBay Sell API", "OAuth server", "RevenueCat", "Google Sign-In"],
    links: [
      { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.sailscards.trg", primary: true },
    ],
    shots: "phone",
    images: [
      { src: "/shots/pokellectr-scan.webp", caption: "Point, scan, done. The card is in your binder." },
      { src: "/shots/pokellectr-sell.webp", caption: "Select the cards and let the app write every eBay listing" },
      { src: "/shots/pokellectr-grade.webp", caption: "Grade checker: measured centring and card wear" },
      { src: "/shots/pokellectr-packs.webp", caption: "Pack sessions: every pull measured against the box cost" },
    ],
  },
  {
    id: "clippd",
    no: "04",
    name: "ClippD",
    kind: "Video clipping software",
    status: "Licensed, runs locally",
    tone: "live",
    year: "2026 —",
    version: "Desktop",
    platform: "Python · FastAPI",
    accent: "#ff5c8a",
    flood: "#5b3df5",
    onFlood: "#ffffff",
    pitch: "Feed it a long video. Get captioned vertical clips, published across your accounts.",
    ink: "#c2185b",
    logo: "/logos/clippd-icon.png",
    blurb:
      "Give ClippD a long YouTube video and it finds the strongest moments, turns them into vertical clips with word-by-word captions and publishes them across your YouTube and TikTok accounts. It also handles submissions for paid clipping campaigns.",
    body: [
      "ClippD scores every candidate clip across five areas: hook, emotion, payoff, clarity and whether someone unfamiliar with the subject could follow it. Candidate windows snap to sentence boundaries, and overlapping cuts are removed. You get distinct moments rather than ten slightly different versions of the same one. Claude re-ranks the shortlist and writes titles and captions. No API key? The local scoring system handles the job. Rendering uses ffmpeg, with captions burned in one word at a time. There are three framing modes, including a speaker-follow crop, and long-form compilations are rendered using NVENC.",
      "Paid clipping campaigns run through Whop. ClippD searches the marketplace, then an autopilot monitors each campaign's remaining budget, pauses campaigns close to running out and starts cutting the best new opportunities without supervision. Each brief's rules are carried through to every clip. A headless browser submits the finished work within Whop's thirty-minute window, then brings the verdict, views and payout back into the app. Everything runs on your own machine. Your accounts and footage stay there too.",
    ],
    highlights: [
      "Five-axis clip scoring, Claude re-ranking and word-timed captions",
      "Campaign rules applied to every clip, caption and post",
      "Headless Whop submission within the thirty-minute window",
      "Scheduling across multiple YouTube and TikTok accounts",
    ],
    stack: ["Python", "FastAPI", "ffmpeg", "yt-dlp", "SQLite", "Claude API", "YouTube Data API", "Playwright"],
    links: [
      { label: "Enquire about a licence", href: "mailto:hello@kriscreates.co.uk?subject=ClippD%20licence%20enquiry", primary: true },
    ],
    shots: "landscape",
    images: [
      { src: "/shots/clippd-dashboard-2026-12.webp", caption: "Dashboard: 4,898 clips found, 1,152 published across seven accounts (account names hidden)" },
      { src: "/shots/clippd-clips-2026-12.webp", caption: "Clip library: every cut scored, captioned, queued or published" },
      { src: "/shots/clippd-campaigns-2026-12.webp", caption: "Campaigns: marketplace autopilot, budgets, burn rates and brief rules" },
      { src: "/shots/clippd-studio-2026-12.webp", caption: "Caption studio: five presets, three framing modes and a live preview" },
    ],
  },
  {
    id: "retroreboot",
    no: "05",
    name: "RetroReboot",
    kind: "Android games console",
    status: "Private beta",
    tone: "beta",
    year: "2026 —",
    version: "v1.0.18",
    platform: "Kotlin",
    accent: "#e5323a",
    flood: "#0b102c",
    onFlood: "#ffffff",
    pitch: "A games console for the family's tablets. The kids play together. It updates itself.",
    arcade: true,
    ink: "#b71c24",
    logo: "/logos/retroreboot-icon.png",
    wordmark: "/logos/retroreboot.webp",
    blurb:
      "One games console for the family's tablets. The kids can play together, and the launcher keeps itself up to date. Nobody has to fiddle with updates.",
    body: [
      "RetroReboot began as two separate apps. They're now one native Kotlin launcher, running classic game systems through native emulator cores called over JNI. Box art, saves and controllers are all handled in one place. The result is simple enough for a seven-year-old to pick a game and start playing, without a parent having to configure anything.",
      "The online side is RetroReboot Network. It brings together friends, game invites that open straight into a session, play-together sessions that survive when one player leaves, profiles and leaderboards. Updates come from my own server. The app checks a version file, displays an update button on the console screen and installs the new build. There are 32-bit and 64-bit builds for older tablets. No pairing, no app store and no need for anyone to be at the tablet to manage an update.",
    ],
    highlights: [
      "Native Kotlin launcher running emulator cores through JNI",
      "Friends, invites and sessions that survive player drop-outs",
      "Player profiles and leaderboards",
      "Self-updating from my own server, with 32-bit and 64-bit builds",
    ],
    stack: ["Kotlin", "Android SDK", "JNI", "C/C++ cores", "PHP", "Python build tooling"],
    links: [],
    shots: "landscape",
    images: [
      { src: "/shots/retroreboot-console.webp", caption: "The console screen: continue playing, every system on one shelf, with updates ready when available" },
      { src: "/shots/retroreboot-leaderboards.webp", caption: "Profiles and leaderboards: play time and medals, against friends and the world (player name hidden)" },
      { src: "/shots/retroreboot-friends.webp", caption: "Friends: swap codes or scan a QR to see who's playing (codes and names hidden)" },
    ],
  },
];

/* ---------------------------------------------------------
   STACK
--------------------------------------------------------- */
export const capability = [
  {
    title: "Front end",
    items: ["React 19", "React Native", "TypeScript", "HTML5 Canvas", "MapLibre", "CSS architecture", "Kotlin + Android UI"],
  },
  {
    title: "Back end",
    items: ["PHP 8", "Python", "FastAPI", "Node.js", "MySQL", "SQLite", "REST APIs", "OAuth", "Data pipelines"],
  },
  {
    title: "Platform",
    items: ["WordPress + WooCommerce", "Licence servers", "Linux VPS + nginx", "Android + Google Play", "Stripe", "ffmpeg", "Claude API", "Vercel"],
  },
];

/* ---------------------------------------------------------
   COMPANY — checked against the company's own published pages
--------------------------------------------------------- */
export const office = {
  company: "AlfieLucas Ltd",
  tradingAs: "KrisCreates",
  registration: "Registered in England and Wales, company no. 16916815",
  site: "No forms, no accounts and no cookies. Visits are counted anonymously with Vercel Web Analytics: which pages are seen and where visitors came from, nothing that identifies you or follows you to other sites. The host keeps its own ordinary request logs.",
  policies: [
    { label: "CompKit privacy policy", href: "https://compkit.kriscreates.co.uk/privacy-policy.html" },
    { label: "CompKit terms", href: "https://compkit.kriscreates.co.uk/terms.html" },
    { label: "Pokellectr privacy policy", href: "https://pokellectr.kriscreates.co.uk/privacy/" },
  ],
};

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kriscreatesuk/" },
  { label: "GitHub", href: "https://github.com/KrisCreatesUK" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~015ddc5bd348bef361" },
  { label: "Fiverr", href: "https://www.fiverr.com/sellers/webbodevvo/" },
];

/* How a contract runs, in plain steps. */
export const howIWork = [
  { k: "Scope", v: "First we agree what it needs to do and what counts as done. It's written down before I start." },
  { k: "Build", v: "Front end, back end, database and admin side. One developer, one clear line of responsibility." },
  { k: "Ship", v: "I take it live: servers, domains, store listings and payments. Whatever the product needs." },
  { k: "Keep it running", v: "Launch isn't the finish line. Updates, fixes and monitoring after release. It's how I run my own products." },
];
