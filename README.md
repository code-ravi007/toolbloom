# Toolbloom

Free, no-login, in-browser tools. Nothing is uploaded; everything runs on your device.

- Photo editor: crop, filters, adjustments, borders, rounded corners, text
- Collage maker with ready-made layouts and swipe carousels
- Grid splitter for Instagram carousels (up to 20 slides) and profile grids
- Resize for every social platform, quote cards, compress and convert, color palette

The whole site is one static file, `index.html`. No build step, no backend.

## Static pages for search engines

Every tool and info page also has its own URL (for example `/photo-editor/`). They are generated copies of `index.html` with page-specific title, description and share tags. After editing `index.html`, run `node build_pages.js` and commit the result.
