# Repository guidelines

This is Sahil Satralkar’s Jekyll site at `sahilsatralkar.com`. It uses the local Minimal Mistakes theme with a shared custom design. Preserve published URLs, canonical URLs, content and navigation when adding material. Use the current templates and rendered pages as the design reference. For routine additions, edit the post or app data and its assets. The shared layouts handle presentation.

## Keep the UI consistent

- Home uses `index.md` and `home-custom`. Blog uses `_pages/year-archive.md` and `archive-custom`. Both inherit `page-custom` and share `.ui-hero`, typography, actions and device artwork. About and Contact reuse the same introduction. Portfolio uses `_pages/portfolio.md`. Articles use `_layouts/single.html`.
- Keep the shared shell in `_layouts/default.html`, `_includes/masthead.html` and `_includes/footer.html`. Edit `_data/navigation.yml` for navigation. Preserve search, active links, keyboard navigation, the mobile menu and the system and manual appearance controls in `assets/js/site.js`.
- Extend existing `_includes/` and `_sass/custom/` partials. Use the tokens in `_tokens.scss` for colours, widths, typography and spacing. Keep blue accents in light mode, mint accents in dark mode, system fonts, responsive grids and the 46rem reading width. Import new partials in `assets/css/main.scss`. Avoid one-off layouts, inline styles, hard-coded colours and changes to `_sass/minimal-mistakes/` for content additions.
- Follow `.editorconfig` with two spaces, UTF-8, LF and trimmed trailing whitespace except Markdown. Use lowercase hyphenated filenames and Liquid include parameters such as `app=app` or `screens="overview drive"`. Never edit generated `_site/`. The excluded `docs/` and `test/` directories contain upstream theme examples.

## Add a blog post

1. Create `_posts/YYYY-MM-DD-slug.md`. Follow `_posts/2026-11-24-building-driving-hours-tracker-with-ai.md` for an app story. Match the filename and publication date. Use a unique explicit `/blog/slug/` permalink for new posts so category changes cannot move them. Preserve older paths. Keep unpublished work in `_drafts/` until requested.
2. Adapt this front matter. Use relevant categories and tags. Omit the optional `header` block when no teaser exists. Verify the image path and case.

   ```yaml
   ---
   layout: single
   title: "How I built App Name"
   date: YYYY-MM-DD
   permalink: /blog/slug/
   categories: [iOS Development]
   tags: [SwiftUI]
   header:
     teaser: /assets/images/app-name-icon.png
   ---
   ```

3. Open with a short paragraph that also works as an excerpt. Use `##` for sections, `###` for subsections, fenced code and descriptive image alt text. The layout supplies the H1, Blog link, metadata, author, sharing and related posts. Inherit the post defaults in `_config.yml`. Avoid duplicating the hero, title or app preview in the body.
4. The newest visible post automatically leads `/year-archive/` and remains in its year group. Check the complete headline, date, reading time, year link, full article and search result. A post with `hidden: true` is omitted from the archive but may still be published at its URL. A standalone post uses the shared device artwork. For a linked app story, follow the exact URL match below. Use the display name in the title when natural so the hero can accent it. Leave standalone titles intact.

## Add an app

1. Add one record to `_data/apps.yml` in display order. Copy a neighbouring record and replace all app-specific values. Home and Portfolio loop over this same list. The card templates and portfolio count update automatically. Avoid copying cards into individual pages. Check any platform or product claims in the portfolio introduction and SEO description.
2. Use the short brand for `name` (for example, `TidyTempo`), plus `category`, `devices`, a one-sentence home `summary`, a concise portfolio `description` and the verified App Store `store` URL. Keep the app ID and established routes stable across renames.
3. Set `detail` to the exact local permalink of the primary build article, including its trailing slash, or to an existing support path for an app without a story. Keep `detail_label` and the unique `theme` key consistent with the record. A post match links the portfolio title, adds the desktop article preview and supplies the Blog hero when featured. Support-only titles stay plain. Other articles about the same app can link to the primary story without duplicating the app.
4. Use bare filenames from `assets/images/` for `icon`, optional `dark_icon`, `preview`, `screenshot` and `companion`. Supply `screenshot_alt` for the main screen and its preview, and `companion_alt` for the second image. Use the latest approved icons and real app screens with safe sample data. Keep originals in `assets/images_original/` and publish optimized assets.
5. Reuse `_includes/app-icon.html` for icons and `_includes/devices.html` for decorative hero artwork. Name the framed preview `iphone-<screen>.webp` (588 × 1200). The Blog hero derives its screen key from that filename. Use the C++ renderer and official Apple iPhone bezels, preferably the latest model released within the past year. Keep the curated Home artwork independent of app order. Reuse the standard single-device fallback for new app stories.
6. Check every row on Home at four, two and one columns, including a partial final row. Check Portfolio at two and one columns. Verify icon variants, the App Store badge and destination, article links, preview, and keyboard operation of “More screenshots”.

## App legal and support pages

Use sibling files in `_pages/apps/` for `page-custom` front matter. Preserve the app’s path, canonical URL, title, SEO title, description, locale, legal-page class, `author_profile: false`, `analytics: false` and `remove_heading_permalinks: true`. Keep native `mailto:` links with existing `email_off` guards. Verify claims against current app code. Ask about unknown operators or dashboard settings. Never infer identity from an email address. Update effective dates when publishing legal changes.

Jekyll analytics flags do not control Cloudflare injection. Consult `.github/CLOUDFLARE_PENDING_ACTION.md` and verify live beacon and RUM requests before closing it.

## Build and verify

- Use `bundle install` for dependencies and `bundle exec jekyll serve` for `http://localhost:4000`. Restart after changing `_config.yml`. Use a compatible Ruby explicitly if needed, e.g. `/opt/homebrew/opt/ruby/bin/bundle`. Leave the user’s default Ruby alone.
- Run `JEKYLL_ENV=production bundle exec jekyll build` and `git diff --check`. Use `bundle exec jekyll clean` to clear generated output and caches when needed. Avoid bare `rake`, which rewrites theme files. There are no npm test or lint scripts. HTMLProofer is not a declared dependency. If unavailable, say so. Report the checks actually performed and any limitations.
- Inspect affected pages at phone, tablet and desktop widths in both appearances. Check heading order, keyboard focus, wrapping, horizontal overflow, local images, links, email destinations and canonical URLs. For shared changes compare `/`, `/year-archive/`, a linked story, a standalone post, `/portfolio/`, `/about/`, `/contact/` and an app support page.
- When changing the grid, preview an extra app. For featured story changes, test a linked app story and a standalone post as the newest item, including long titles and repeated app names. Keep fixtures and review screenshots out of production.

## Git and publication

Preserve unrelated work, especially drafts. Commit and push only when requested. Use focused imperative commit subjects. PRs should describe affected pages, verification and related issues, with visual evidence for UI changes. Pushing `origin/master` triggers GitHub Pages. Verify the deployment for the pushed commit and check the live pages and assets on the custom domain. Report results concisely.
