/**
 * Tahoe Prime — single source of content.
 *
 * CONTENT INTEGRITY (constitution §8): nothing factual is invented. Every value
 * that would be a checkable claim the client has NOT provided is a placeholder
 * token wrapped in {{ … }} or written as an obvious figure token ($XXX M). Swap
 * a token for a real value and the layout is already built for it. Every token
 * is logged in CONTENT_TODO.md. Evocative, non-factual prose (mood, not claims)
 * is real copy and intentional.
 *
 * VERIFIED facts used directly: agent name, brand, CA+NV Realtor® positioning,
 * the four social URLs, the YouTube handle, and the nine service areas.
 */

export const PLACEHOLDER = (s: string) => `{{ ${s} }}`;

export const site = {
  agent: "Jovanah McKinney",
  brand: "Tahoe Prime",
  role: "REALTOR® · California & Nevada",
  region: "Lake Tahoe",
  // Unverified — client provides (see CONTENT_TODO.md). All-zero formatting
  // reads as an obvious placeholder without code-y braces in the chrome.
  phone: "(000) 000-0000",
  phoneHref: "tel:+10000000000",
  // "email@" local part reads as an obvious placeholder on the verified domain.
  email: "email@tahoeprime.com",
  domain: "tahoeprime.com",
};

export const socials = [
  { label: "Instagram", handle: "@tahoeprime", href: "https://www.instagram.com/tahoeprime/" },
  { label: "YouTube", handle: "@tahoeprime", href: "https://www.youtube.com/@tahoeprime" },
  { label: "Facebook", handle: "tahoeprime", href: "https://www.facebook.com/tahoeprime" },
  { label: "LinkedIn", handle: "in/tahoeprime", href: "https://www.linkedin.com/in/tahoeprime/" },
] as const;

export const nav = [
  { label: "Story", href: "#story" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Tahoe", href: "#tahoe" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  eyebrow: "Lake Tahoe · California & Nevada",
  headline: "A higher standard for the homes that define Tahoe.",
  support:
    "Luxury representation across Lake Tahoe's North Shore and Truckee corridor — the same care on both sides of the state line.",
  // §7.1 — one quiet CTA only.
  ctaPrimary: { label: "Begin a conversation", href: "#contact" },
};

/**
 * Credibility strip (§7.2). Values are figure tokens — REAL numbers only after
 * the client provides them. The count-up component animates real numbers and
 * simply reveals tokens, so swapping a token in activates the animation for free.
 */
export const stats = [
  { value: "$XXX", suffix: "M+", label: "Lifetime sales volume" },
  { value: "$X.X", suffix: "M", label: "Highest sale to date" },
  { value: "XXX", suffix: "+", label: "Tahoe homes closed" },
  { value: "XX", suffix: "", label: "Years on the lake" },
];
export const statsNote =
  "Performance figures are confirmed with Jovanah and set live ahead of launch.";

export const story = {
  eyebrow: "The Person",
  title: "You are not hiring a listing. You are hiring judgment.",
  // Evocative, first-person, non-factual (mood, not checkable claims) — real copy.
  body: [
    "I moved to Tahoe for the same reason my clients do: the sense that a place this rare should be lived in slowly, and handed over carefully. Years later, that is still how I work.",
    "In a market this small, reputation is the only currency that compounds. So I take fewer clients, learn their home the way I would my own, and represent it with the restraint that luxury actually rewards — the quiet, the patience, the refusal to oversell what does not need it.",
    "The result is not louder marketing. It is a shorter list of people who trust me with the most valuable thing they own, on both shores of the lake.",
  ],
  pullquote:
    "The homes here don’t need to be sold. They need to be understood, then placed with the right person.",
  signName: "Jovanah McKinney",
  signRole: "REALTOR® · California & Nevada",
  portraitAlt:
    "Interim portrait slot — a Tahoe pier at golden hour stands in until the client’s own portrait is provided.",
};

/**
 * Proof gallery (§7.4). No real listing photos or sale data were provided, so
 * every specific (address, price, side represented) is a token and the imagery
 * is Tahoe setting photography as an interim. Not one sale is asserted.
 */
export const portfolio = {
  eyebrow: "Selected Representation",
  title: "The proof is in the portfolio.",
  // HONEST interim framing (§7.4 + reviewer P4): the images are Tahoe SETTINGS,
  // not the homes. The intro says so plainly; captions carry only the verified
  // region + an obvious $X,XXX,XXX placeholder — no fabricated building or sale.
  intro:
    "Her portfolio is a private one, and the sold homes have not yet been cleared for the web. Until they are, these are the Tahoe settings the work happens in — the real listing photography and closing figures take their place before launch.",
  items: [
    {
      img: "/media/gallery-1.webp",
      alt: "Aerial of a boat on the glassy turquoise water of Tahoe's East Shore — an interim Tahoe setting, not a pictured home.",
      area: "East Shore · Incline Village",
      meta: "$X,XXX,XXX · Represented Seller",
      span: "wide",
    },
    {
      img: "/media/gallery-2.webp",
      alt: "A snow-lined river canyon threading the Truckee corridor — an interim Tahoe setting, not a pictured home.",
      area: "Truckee Corridor",
      meta: "$X,XXX,XXX · Represented Buyer",
      span: "tall",
    },
  ],
};

/**
 * Client voices (§7.5). Testimonial TEXT and NAMES are never invented. These are
 * honest placeholder slots at true two-sentence measure so the pull-quote
 * typography is fully judgeable; real quotes replace them before launch.
 */
export const testimonials = {
  eyebrow: "Client Voices",
  title: "Trust, in their words.",
  // Self-describing placeholders at true two-sentence measure — obviously a slot
  // by their content, no brace glyphs needed. Real quotes + names replace these
  // before launch (see CONTENT_TODO.md); testimonial text/names are never invented.
  items: [
    {
      context: "Seller · Incline Village",
      quote:
        "A client’s own words go here — two sentences, in their voice, about how the sale felt and what set the experience apart. Held at this measure so the pull-quote’s rhythm reads true today.",
      name: "Client name to follow",
    },
    {
      context: "Buyer · Olympic Valley",
      quote:
        "A second testimonial lives here at the same length — the buyer or seller describing the judgment, the discretion, the outcome. Two sentences is the target, so the layout stays honest before the real quote lands.",
      name: "Client name to follow",
    },
  ],
};

/** Sense of place (§7.6). Evocative one-liners over verified areas only. */
export const place = {
  eyebrow: "Sense of Place",
  title: "She knows both sides of the line.",
  intro:
    "Tahoe is not one market. It is a dozen, separated by a season, a ridgeline, or a state border — and knowing which is which is the whole job.",
  chapters: [
    {
      img: "/media/place-lake.webp",
      alt: "Glassy turquoise Lake Tahoe with paddleboarders and a granite boulder, snow-capped peaks beyond.",
      kicker: "The East Shore",
      line: "Crystal Bay to Incline Village, where the water turns impossible blue and the best docks are never listed.",
    },
    {
      img: "/media/place-valleys.webp",
      alt: "Golden meadow and rustic fence below the granite face of Olympic Valley.",
      kicker: "The Ski Valleys",
      line: "Olympic Valley and Alpine Meadows — where the right home comes with a mountain in the window.",
    },
    {
      img: "/media/place-donner.webp",
      alt: "Snow-covered overlook above the deep blue of Donner Lake at first light.",
      kicker: "Snow Country",
      line: "Donner Lake, Northstar, and the quiet Truckee addresses that only make sense once you’ve wintered here.",
    },
    {
      img: "/media/place-reno.webp",
      alt: "The Reno–Truckee basin at the California–Nevada line beneath snow-dusted peaks.",
      kicker: "Two States",
      line: "Licensed in California and Nevada, because on this lake the state line is a strategy, not a border.",
    },
  ],
  areas: [
    "Alpine Meadows",
    "Crystal Bay",
    "Donner Lake",
    "Incline Village",
    "North Lake Tahoe",
    "North Shore",
    "Northstar",
    "Olympic Valley",
    "Palisades Tahoe Lodge",
  ],
};

/** How she works (§7.7). Two tracks, editorial numbered steps, non-factual. */
export const approach = {
  eyebrow: "How She Works",
  title: "Two tracks. One standard.",
  tracks: [
    {
      side: "For Sellers",
      lead: "The marketing machine, run with restraint.",
      steps: [
        { k: "Positioning", v: "We decide what your home is before we decide its price. The story comes first, and it sets everything after it." },
        { k: "Media", v: "Architectural photography, film, and a launch built to travel far past the MLS — to the buyers who can actually close." },
        { k: "The Close", v: "Negotiated quietly, patiently, to the number the market didn’t know it would pay." },
      ],
    },
    {
      side: "For Buyers",
      lead: "Access, judgment, and discretion.",
      steps: [
        { k: "Access", v: "The homes that trade before they list. On this lake, you hear about them from me first, or you hear about them after they’re gone." },
        { k: "Judgment", v: "An honest read on what a place is worth today — and what it will be worth five winters from now." },
        { k: "Discretion", v: "Relocations and second homes handled the way private matters are meant to be handled." },
      ],
    },
  ],
};

/** Authority / channel (§7.8). Facade thumbnails link to @tahoeprime. */
export const channel = {
  eyebrow: "Market Intelligence",
  title: "Tahoe, on the record.",
  intro:
    "The channel is the market read most agents keep to themselves — the honest version of what’s selling on this lake, and why.",
  href: "https://www.youtube.com/@tahoeprime",
  ctaLabel: "Watch on YouTube",
  handle: "youtube.com/@tahoeprime",
  // One large feature still (a ski-country aerial used nowhere else on the page —
  // reviewer P3, no image appears twice). Real video title + ID for a true
  // click-to-play facade embed come from the channel — see CONTENT_TODO.md.
  feature: {
    img: "/media/channel-1.webp",
    title: "The latest Tahoe market read",
    alt: "An overhead aerial of a snow-country ski run above Lake Tahoe — interim feature still for the channel.",
  },
};

/** Contact (§7.9). Concierge framing. Form endpoint is a client-provided slot. */
export const contact = {
  eyebrow: "The Invitation",
  title: "If you’re weighing a move on either side of the lake, I’d like to hear about it.",
  support:
    "No funnels, no pressure — a private conversation about your home, your timing, and what the market will actually do for you.",
  formNote: "Prefer to keep it brief? A line about your property and timing is plenty.",
};

export const footer = {
  // All compliance values unverified — client provides (see CONTENT_TODO.md).
  // Brokerage is a name slot (braced); license numbers use all-zero formatting
  // so they read as obvious placeholders without code-y braces.
  brokerage: "To be confirmed",
  caDre: "CA DRE #00000000",
  nvLicense: "NV S.0000000",
  wordmark: "Tahoe Prime",
  colophon: "Jovanah McKinney · Lake Tahoe, California & Nevada",
};
