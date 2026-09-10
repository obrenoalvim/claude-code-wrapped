# TODO SEO

> Last updated: 2026-09-10

## Pending Changes

### Real Open Graph preview image
- **Source:** general OG best-practice guidance (link previews with an image get far higher click-through than text-only cards).
- **What:** Render one sample poster PNG (using synthetic/placeholder stats, not a real user's data) and commit it to `public/og-image.png`, then add `<meta property="og:image">` / `twitter:image` pointing at it.
- **Where:** `public/og-image.png` (new) + `index.html` `<head>`.
- **Why:** Right now `og:type/title/description` exist but there's no `og:image`, so link shares (Twitter/X, Slack, Discord) render as a bare text card instead of the actual poster, which is the product's best selling point.
- **Risk:** Needs a design/content decision (what fake stats to show) rather than a pure mechanical change, and the image should be regenerated if the poster layout changes — so it's not auto-applied.
- **Effort:** Low.

### GitHub social preview image
- **Source:** GitHub repo settings → Social preview.
- **What:** Upload the same poster PNG (or a cropped variant) as the repo's Social Preview image via github.com/obrenoalvim/claude-code-wrapped/settings.
- **Where:** GitHub repo settings UI — not a file in the repo, can't be scripted via `gh` CLI.
- **Why:** Controls how the repo looks when linked from other sites/GitHub's own trending/explore surfaces.
- **Risk:** None, purely cosmetic. Needs a human with dashboard access — the CLI has no command for this.
- **Effort:** Low (once the image exists).
