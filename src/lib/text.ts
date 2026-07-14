/**
 * Typographic helpers for display lines. Visual-only: they insert non-breaking spaces
 * (U+00A0), which render identically to a normal space, so the underlying strings — and any
 * aria-label / href / data built from them — keep their plain spaces. That matters because
 * client-published copy (YouTube episode titles) must stay VERBATIM: binding two words for
 * the line-breaker changes where the line wraps, never what the words are.
 */

/**
 * Widow guard. Binds the final two words so a display line can never strand a single word
 * alone on its last row — §11 Gate 8 is judged at BOTH breakpoints, and a title tuned only
 * on desktop will orphan its last word at 390px (§1: the phone is the primary experience).
 * Also keeps a trailing proper noun intact ("Olympic Valley", "Donner Lake") as a side effect.
 */
export const noWidow = (s: string) => s.replace(/\s+(\S+)\s*$/, " $1");
