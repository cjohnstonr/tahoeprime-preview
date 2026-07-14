/**
 * Tahoe Prime — single source of content.
 *
 * CONTENT INTEGRITY (constitution §8): every checkable claim below is Jovanah's OWN
 * published content, harvested 2026-07-14 from her live site (tahoeprime.com) and her
 * YouTube — see research/verified_facts.md, the single source of facts. Testimonials
 * are verbatim (trimmed only at sentence boundaries, never reworded). Anything not in
 * that dossier stays a styled token + a CONTENT_TODO.md entry. Evocative, non-factual
 * prose (mood, not claims) is real copy and intentional.
 */

export const PLACEHOLDER = (s: string) => `{{ ${s} }}`;

export const site = {
  agent: "Jovanah McKinney",
  brand: "Tahoe Prime",
  role: "REALTOR® · California & Nevada",
  region: "Lake Tahoe",
  // Published contact (dossier: site header/footer/contact page).
  phone: "(530) 414-6500",
  phoneHref: "tel:+15304146500",
  email: "jovanah@tahoeprime.com",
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
    "Luxury representation with SERHANT. Lake Tahoe — from Incline Village to Olympic Valley, with the same care on both sides of the state line.",
  // §7.1 — one quiet CTA only.
  ctaPrimary: { label: "Begin a conversation", href: "#contact" },
};

/**
 * Credibility strip (§7.2). Her OWN published figures (dossier: home-page stats band).
 * The count-up animates the three real numbers; the fourth slot is the checkable CA+NV
 * positioning fact (licensed in both is published) — NOT an invented number.
 */
export const stats = [
  { value: "100", suffix: "+", label: "Homes sold" },
  { value: "$100", suffix: "M+", label: "In total sales" },
  { value: "10", suffix: "+", label: "Years in the Tahoe market" },
  { value: "CA · NV", suffix: "", label: "Two states, one lake" },
];
export const statsNote =
  "A decade representing buyers and sellers across Lake Tahoe, licensed on both sides of the state line.";

export const story = {
  eyebrow: "The Person",
  // Title + pull-quote are OUR evocative copy (mood, not a claim). The bio prose is
  // rewritten in the site's voice using ONLY dossier facts: 2012 arrival from
  // Albuquerque, a decade+ across CA+NV, SERHANT. Lake Tahoe as a founding partner in
  // The Q Group, her published vision, and one tasteful line of family texture.
  title: "You are not hiring a listing. You are hiring judgment.",
  body: [
    "I came to Tahoe in 2012, from Albuquerque, and never found a reason to leave. More than a decade later I represent buyers and sellers across the lake, licensed on both sides of the state line.",
    "My work is with SERHANT. Lake Tahoe, as a partner in The Q Group — the founding team that brought the brand to this market. For you that means elevated marketing and strategic guidance, handled with a concierge's attention from the first conversation to the closing.",
    "My aim is simple: to align where you live with how you want to live. Off the clock, that is ski days and lake days with my husband Tyler and our sons — the same Tahoe life I help my clients build.",
  ],
  pullquote:
    "The homes here don’t need to be sold. They need to be understood, then placed with the right person.",
  signName: "Jovanah McKinney",
  signRole: "REALTOR® · SERHANT. Lake Tahoe",
  portraitAlt:
    "Jovanah McKinney, REALTOR® with SERHANT. Lake Tahoe, on a dock along the Tahoe shoreline.",
};

/**
 * Proof gallery (§7.4). Real sold homes with her own listing photography (dossier:
 * "Tahoe Transactions"), self-hosted as graded WebP.
 *
 * CAPTION GRAMMAR — deliberately address · city/state · price, nothing more. §7.4 asks for
 * "minimal captions (address · sold price · represented)":
 *  - bd/ba/sq ft was REMOVED — those are real facts, but listing-portal grammar is the one
 *    thing that pulled this section toward the §3 litmus ("could this be any realtor's
 *    site?"). Minimal reads as a gallery label; specs read as an MLS row. Do not re-add.
 *  - "represented" (buyer/seller side) is NOT published per listing in the dossier, so it is
 *    never claimed — §8 integrity outranks §7.4's caption ideal. Do not infer it.
 */
export const portfolio = {
  eyebrow: "Selected Representation",
  title: "The proof is in the portfolio.",
  intro:
    "A selection of recently sold homes across Lake Tahoe — from Truckee to Incline Village and the Palisades, on both sides of the state line.",
  items: [
    {
      img: "/media/gallery-1.webp",
      alt: "11287 Skislope Way, Truckee — a sold four-bedroom mountain home framed by tall pines.",
      area: "11287 Skislope Way",
      meta: "Truckee, CA · $1,699,000",
      span: "wide",
    },
    {
      img: "/media/gallery-2.webp",
      alt: "843 Tanager Street, Incline Village — a sold three-bedroom wood-sided home set among the trees on Tahoe’s Nevada side.",
      area: "843 Tanager Street",
      meta: "Incline Village, NV · $1,675,000",
      span: "tall",
    },
    {
      img: "/media/gallery-3.webp",
      alt: "10449 Eastbourne Court, Truckee — a sold four-bedroom home with a covered porch above a broad lawn.",
      area: "10449 Eastbourne Court",
      meta: "Truckee, CA · $1,610,000",
      span: "wide",
    },
    {
      img: "/media/gallery-4.webp",
      alt: "4465 North Ridge Drive, Carnelian Bay — a sold four-bedroom home glowing at dusk among tall Tahoe pines.",
      area: "4465 North Ridge Drive",
      meta: "Carnelian Bay, CA · $1,555,000",
      span: "tall",
    },
    {
      img: "/media/gallery-5.webp",
      alt: "201 Shirley Canyon Road #702 at Palisades Tahoe Lodge, Olympic Valley — a sold two-bedroom residence beneath the Palisades.",
      area: "201 Shirley Canyon Rd #702",
      meta: "Olympic Valley, CA · $1,525,000",
      span: "full",
    },
  ],
};

/**
 * Client voices (§7.5). Real, verbatim quotes from her /testimonials page — trimmed
 * only at sentence boundaries (no reworded text), and chosen to avoid the clients'
 * exclamation-point sentences where a clean boundary allows. Full originals live in
 * research/verified_facts.md; the pull-quote type keeps the rag composed at both widths.
 */
export const testimonials = {
  eyebrow: "Client Voices",
  title: "Trust, in their words.",
  items: [
    {
      context: "Repeat client · Northstar & Donner Lake",
      quote:
        "Jovanah is exceptional. This was our third real estate transaction with her in Truckee. I would absolutely work with her again. She’s sold two properties for us in Northstar and helped us buy our house on Donner Lake.",
      name: "Michelle O.",
    },
    {
      context: "Buyer & seller",
      quote:
        "She demonstrated market knowledge and expertise, even in an area outside of her primary zone. Her attention to detail and recommendations to us during our escrow was really helpful, she highlighted a few things that were not on our radar.",
      name: "Abigail & Richard R-S.",
    },
  ],
};

/** Sense of place (§7.6). Evocative one-liners over verified areas only. */
export const place = {
  eyebrow: "Sense of Place",
  title: "She knows both sides of the line.",
  intro:
    "Tahoe is not one market. It is a dozen, separated by a season, a ridgeline, or a state border — and knowing which is which is the whole job.",
  // Two chapters, not three: §6 asks for "seasons/neighborhoods as evocative
  // one-liners" (no fixed count), and the reselected cool imagery has one distinct
  // North-Shore-water frame and one CA/NV-line frame — no golden-hour valley frame
  // survives the single alpine grade (reviewer round-4 item 1). The ski-country
  // areas (Olympic Valley, Alpine Meadows, Palisades, Northstar) remain claimed in
  // the `areas` ribbon below and in the portfolio, so no geography is lost.
  chapters: [
    {
      img: "/media/place-lake.webp",
      alt: "Sunlit turquoise shallows off Tahoe's North Shore, granite boulders resting clear beneath the surface.",
      kicker: "The North Shore",
      line: "Crystal Bay to Incline Village, where the water turns impossible blue and the best docks are never listed.",
    },
    {
      img: "/media/place-reno.webp",
      alt: "Snow-covered alpine peaks along the California–Nevada state line — the range that divides the two states.",
      kicker: "Two States",
      line: "Licensed in California and Nevada, because on this lake the state line is a strategy, not a border.",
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
  // Two self-hosted stills (§7.8) graded from her own YouTube tour frames — never
  // hotlinked. Each card links to the real watch URL; titles are verbatim from the
  // channel. Channel-level `href`/`ctaLabel` above drive the section CTA to @tahoeprime.
  videos: [
    {
      img: "/media/channel-1.webp",
      href: "https://www.youtube.com/watch?v=wQ1gSOWcM6Q",
      title: "Just Listed | Palisades Tahoe Lodge 339, Olympic Valley",
      alt: "A vaulted white ceiling above light-wood cabinetry and a picture window framing snowy pines, inside Palisades Tahoe Lodge 339 in Olympic Valley — a still from her listing tour.",
    },
    {
      img: "/media/channel-2.webp",
      href: "https://www.youtube.com/watch?v=zRZvDMe437c",
      title: "Lake Tahoe Living",
      alt: "A double-height mountain-modern lounge with a long stone fireplace, grey seating, and tall windows — a still from her Lake Tahoe Living series.",
    },
  ],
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
  // Compliance lines reproduced VERBATIM from her live-site footer (dossier:
  // research/verified_facts.md). Do NOT reformat the pipes or license strings —
  // they are her shipped regulatory disclosure. NV number uses the 8-digit footer
  // form; her /about card shows a 7-digit variant (S.0196488) flagged in CONTENT_TODO.
  agentLicense: "Jovanah McKinney | CA DRE# 01981498 | NV S.01961488",
  brokerageLicense: "Serhant California, Inc | CA DRE# 02440323",
  office: "SERHANT. · 201 Shirley Canyon Rd, Olympic Valley, CA 96146",
  wordmark: "Tahoe Prime",
  colophon: "Jovanah McKinney · REALTOR® · SERHANT. Lake Tahoe",
};
