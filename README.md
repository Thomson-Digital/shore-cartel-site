# Shore Cartel lookbook v2

Static one-page site for ShoreCartel.com. Nothing here is published.

## Logo
The site uses the live Shore Cartel mark: script "Shore", swash, "CARTEL", and the wave underneath.
Source file: `Shore_Cartel_Chest_Logo_Transparent.png` from the Shore Cartel product library on Ryan's PC. It matches the live Etsy shop icon (`Shore_Cartel_Etsy_Icon(1).png`) and the Dec 27, 2026 storefront banner.
Web copies: `assets/logo-live-cream.png` and `assets/logo-live-navy.png` (same artwork, navy recolor of the alpha).
The earlier design01 v1/v2 drafts put waves to the right of the swash and are not used.

## Hero media
The hero currently uses `assets/hero-ocean.jpg`, the brand ocean photograph from the Shore Cartel X header.
To drop in beach footage, save `assets/hero-beach.mp4` and set `CONFIG.HERO_VIDEO_SRC = "assets/hero-beach.mp4"` in `script.js`. Optional still: `assets/hero-beach.jpg` via `CONFIG.HERO_IMAGE_SRC`.

## Email form
Set `CONFIG.FORM_ENDPOINT` in `script.js` to a free Formspree, Web3Forms, or similar endpoint. Until then the form only checks the email and says the address was not saved.

## Hosting
Upload this folder to GitHub Pages or Cloudflare Pages when approved, then point ShoreCartel.com DNS at that host. Do not publish before approval.
