# Visual provenance

The article diagrams and social-card layouts in `assets/images/` were authored for this publication. The favicon now uses the owner-supplied GitHub mark (`github_favicon.png`, 26 October 2026), resized locally for browser and touch icons. GitHub owns the GitHub mark; its use identifies this independently authored GitHub-hosted blog and does not imply GitHub endorsement.

| Asset | Purpose | Basis |
| --- | --- | --- |
| `favicon.svg` / `.png`, `apple-touch-icon.png`, `/favicon.ico` | Owner-selected GitHub favicon | Owner-supplied GitHub mark; PNG 96px, touch icon 180px, ICO 16/32/48/96px |
| `system-loop.svg` | Home identity figure | Conceptual task/action/verification feedback loop |
| `agent-coordination-cover.svg` | Featured article cover | Conceptual split-work and verification graph |
| `single-vs-multi.svg` | Article figure 1 | Existing article's independent-work/dependency discussion |
| `evaluation-decision.svg` | Article figure 2 | Existing article's baseline, budgets and verification questions |
| `single-vs-multi.png`, `evaluation-decision.png` | Feed-reader fallbacks | 2× raster exports of the matching original SVGs; no new data or claims |
| `engineering-notes-social.svg` / `.png` | Publication social card | Original publication typography and graph |
| `agent-coordination-social.svg` / `.png` | Article social card | Original article typography and graph |

The two PNGs are raster exports of the corresponding SVGs, 1200×630. PNG was chosen over SVG for sharing-crawler compatibility; WebP/AVIF offer little benefit to these small text/line cards. In-page vectors remain SVG. There are no measured quantities in the conceptual diagrams.

Copyright © 2026 Ayhan Gurbangeldiyev. All rights reserved. This original-art statement excludes the GitHub mark; rights in that mark remain with GitHub. No broader reuse license for the publication or its prose is introduced by this redesign; any future licensing decision belongs to the owner.

## Interface icon attribution

The six interface icons in `_includes/icon.html` (`house`, `github`, `linkedin`, `globe2`, `envelope`, `rss`) are from [Bootstrap Icons v1.13.2](https://github.com/twbs/icons/releases/tag/v1.13.2), licensed under MIT by The Bootstrap Authors. The unmodified license is distributed at `assets/icons/LICENSE.txt`. Only their SVG paths are embedded, with local styling, decorative accessibility attributes, and adjacent visible link labels. No icon font, remote favicon service, Bootstrap CSS/JS or package runtime is loaded. Brand marks identify the linked destinations and do not imply endorsement.

## Added December 2026

Technology logos in `_includes/brand.html` and on the project pages come from [Simple Icons](https://simpleicons.org/) (CC0-1.0). X, Medium, Substack and YouTube interface icons come from Bootstrap Icons (MIT). Trademarks belong to their owners and are used only to identify the tools and profiles. DM Sans is distributed under the SIL Open Font License; see `assets/licenses/dm-sans.txt`. The portrait belongs to Ayhan Gurbangeldiyev.
