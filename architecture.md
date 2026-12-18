# Daily Discipline Tracker — Architecture & Design

## Product architecture
- Static offline web app with three application files: `index.html`, `style.css`, and `script.js`.
- No framework, backend, database, external API, or network dependency.
- Browser persistence uses `localStorage` with a date-keyed state record so yesterday's completion state never leaks into today.
- The static server exists only to serve the files in Preview; the product itself works from a local file or cached page.

## Design direction
**Movement:** Quiet editorial productivity dashboard — a calm daily briefing that treats routine as a personal operating system.

**Core principles:**
1. Calm focus over gamification.
2. Hierarchy through spacing, weight, and a restrained accent system.
3. Progress should feel tangible without being loud.
4. Every interaction should reinforce intentional action.

**Color philosophy:** Deep navy grounds the experience in seriousness and trust; deep teal carries steady forward motion; warm gold is reserved for meaningful achievement and the Ebusite mission; soft stone surfaces create breathing room.

**Layout paradigm:** A left-anchored editorial rail for identity and date, followed by a wide progress briefing and a vertical routine timeline. The schedule is a readable sequence rather than a dense grid.

**Signature elements:** A teal vertical timeline spine, gold mission marker for Ebusite blocks, and compact uppercase section labels that make the day feel structured.

**Interaction philosophy:** Checkboxes are deliberate tactile commitments. Completion changes the item quietly—checkmark, strike-through, reduced emphasis—while the dashboard responds instantly.

**Animation:** Use short ease-out transitions for cards, check controls, progress, and toast feedback. Avoid perpetual motion or decorative animation. Respect `prefers-reduced-motion`.

**Typography system:** System UI stack for offline reliability. Large editorial page title, compact uppercase eyebrow labels, readable body copy, and tabular numerals for schedule times.

**Brand essence:** A personal daily discipline dashboard for someone building a meaningful life and a meaningful product. Personality: grounded, intentional, quietly ambitious.

**Brand voice:** Clear, warm, and direct. Example lines: “Put the important work first.” “Rest is part of the journey.”

**Wordmark & logo:** A small outlined compass / checkmark monogram beside the wordmark, representing direction and follow-through.

**Signature brand color:** Deep Teal `#0f766e`.
