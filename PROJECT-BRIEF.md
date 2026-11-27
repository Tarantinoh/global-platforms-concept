# Global Platforms Digital Front Door — project brief

A self-initiated concept exploring how the Global Platforms website and shared
digital spaces could make information, resources and opportunities easier to
find and use. Built independently as a design exercise. Not an official
ActionAid website and not affiliated with ActionAid Denmark or ActionAid
International.

Live prototype: [link]
Repository: [link]

## The problem I designed for
The role description sets out three linked problems: information is hard to
find, design and accessibility are inconsistent across contributors, and
communication practice needs to handle consent, safeguarding and AI carefully.
Rather than treat these as separate tasks, I designed one front door that
handles all three — because findability and trust fail together.

## What the prototype demonstrates
1. **Task-first navigation.** The home page is organised around four things a
   network member actually wants to do, not around the Secretariat's structure.
2. **A searchable resource library.** Topic, format and language filters with a
   live result count, a clear empty state and a reset that returns focus to the
   search field. Filters are buttons with `aria-pressed`, so keyboard and screen
   reader users get the same state information as everyone else.
3. **A small, enforced design system.** Colour, type and spacing as tokens, with
   the contrast pairs that are allowed and a rule that colour is never the only
   carrier of meaning.
4. **Responsible practice as a page, not a PDF.** A six-item pre-publication
   checklist, a plain statement of what contributors keep control of, and a
   do/don't framing for AI that ends with human review as a requirement.
5. **Progressive enhancement.** With JavaScript off, every resource is still
   listed and readable; only search and filtering are lost.

## Deliberate constraints
- No framework and no build step — a static site that loads on a slow connection
  and can be maintained by a small team.
- System fonts only, so there are no webfont downloads.
- Mock content throughout. No real youth stories, no organisational logo, no
  scraped content and no personal data, because the consent problem the role
  addresses would be recreated by using them.
- `noindex, nofollow` and a visible concept banner on every page.

## What I would do differently with the real site
- Validate the four top tasks with network members before changing navigation.
- Audit the existing resource library against these categories rather than
  inventing a new taxonomy from scratch.
- Run the accessibility work as a documented baseline with a repeatable test
  method, so regressions get caught.
- Replace the fictional safeguarding route with the real focal point and
  escalation path, and confirm it with the people who own it.

## Next steps if I were in post
Weeks 1–4 audit and prioritisation; weeks 3–10 website and shared spaces;
weeks 5–12 design toolkit and responsible practice guidance; weeks 8–20 an
outreach pilot with a learning note at the end.