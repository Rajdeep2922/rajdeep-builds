# DESIGN.md — Sunlit Plaster Monograph & Reference-Matched Cinematic Hero

## Visual Authority
Sunlit Plaster Monograph grounds the portfolio in sunlit limestone beige (`#EAE4DC`), warm ambient mist and espresso ground (`#151210`), primary espresso ink (`#191614`), slate cobalt (`#3B6592`), and muted golden amber (`#C48341`), structured into the 5-scene cinematic hero opening benchmarked against `refrence/Rajdeep Singh Portfolio Hero.png`.

## Typography (Strictly 3 Families)
1. **Boska** (`src/assets/fonts/Boska-*.woff2`) — Monumental bold uppercase hero signature (`RAJDEEP SINGH.`).
2. **Satoshi** (`src/assets/fonts/Satoshi-*.woff2`) — Secondary interface UI, browser frame bars, and drawer links.
3. **Chivo Mono** (`src/assets/fonts/chivo-mono-*.woff2`) — Top-bar mono navigation (`OPEN TO REMOTE INTERNSHIPS`, `MONEY LENDER`, `LINKEDIN`, `EMAIL`), bottom bio metadata (`Developer · BCA '28 · West Bengal, IN`), and `01 / 02 / 03` project switcher tabs.

## Genuine Project Imagery & Smooth Transitions
- Uses exclusively genuine UI captures from Rajdeep's actual applications (`Money Lender App` portfolio dashboard + dark live landing portal + preview card, `MeetMind AI` live capture + system readiness dashboard, and `Quick Chat` dark workspace) with zero synthetic code/terminal mockups.
- Project switching (`01 MONEY LENDER`, `02 MEETMIND AI`, `03 QUICK CHAT`) uses gradual, consistent GSAP depth/opacity/scale/position eases (`1.15s`, `power2.inOut`) with fixed tonal exposure—avoiding abrupt brightness jumps, CSS filter swaps, or contrast flashes.
