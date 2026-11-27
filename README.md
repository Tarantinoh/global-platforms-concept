# Global Platforms — Digital Front Door (Concept Prototype)

A self-initiated design prototype exploring how the Global Platforms network
website and shared digital spaces could make information, resources and
opportunities easier to find and use.

**This is not an official ActionAid website.** It is not affiliated with,
endorsed by, or connected to ActionAid Denmark or ActionAid International.
All people, sessions, resources and quotes are fictional and illustrative.
No real youth stories, personal data or organisational logos are used.

## What it demonstrates
- Accessible, task-first navigation and information architecture
- A searchable, filterable resource library
- A shared design language with accessible templates
- Responsible storytelling and safe AI guidance built into the workflow
- Mobile-first, low-bandwidth-friendly front end (no framework, no build step)

## Run locally
Open `index.html`, or serve the folder:
    python3 -m http.server 8000

## Accessibility
- Semantic landmarks and heading order
- Skip link, visible focus styles, keyboard-operable filters
- Colour contrast checked against WCAG 2.2 AA
- Respects `prefers-reduced-motion`
- Text descriptions and captions treated as required, not optional

## Content policy
Illustrative content only. Any real storytelling would require informed
consent, safeguarding review and the contributor's control over how their
story is represented, adapted and shared.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Task-first entry point |
| `resources.html` | Searchable, filterable resource library |
| `opportunities.html` | Sessions, camps and open calls |
| `standards.html` | Colour, type, templates, image description rules |
| `responsible.html` | Consent, safeguarding, privacy, safe AI |
| `404.html` | Not-found page |

## Deploying to GitHub Pages
1. Push the folder to a public repository.
2. Settings → Pages → Source: `Deploy from a branch` → `main` / `/ (root)`.
3. Add a `noindex` check: confirm `<meta name="robots" content="noindex, nofollow">`
   is present on every page before sharing the link.
4. Keep the concept banner visible on every page.

## Accessibility checks to run before sharing
These are checks, not claims — run them and record the results.
- [ ] Keyboard only: tab through the resource library, activate every chip,
      select, and the reset button. Focus must always be visible.
- [ ] Screen reader pass on `resources.html`: confirm the result count is
      announced and the empty state is reachable.
- [ ] Automated scan (axe DevTools or Lighthouse) on all six pages.
- [ ] Contrast check on every token pair in `standards.html`.
- [ ] 200% zoom and 320px viewport: no horizontal scrolling, no clipped text.
- [ ] JavaScript disabled: every resource still visible.
- [ ] `prefers-reduced-motion` enabled: no transitions or smooth scrolling.

## Content rules
Mock content only. Any real storytelling would need informed consent,
safeguarding review and the contributor's control over how their story is
represented, adapted and shared — the same standard the prototype describes.