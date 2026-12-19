# E-Calendar BPJS Ketenagakerjaan 2027

Static site (HTML, CSS, JS, no build step) built from the design assets in `assets/`.

## Run locally

```sh
python3 -m http.server 8137
# open http://127.0.0.1:8137
```

## Structure

- `index.html` – page shell (header, footer, image viewer)
- `js/config.js` – all content: periods, visuals, video, QR, copy, holiday notes, contact links
- `js/main.js` – hash routing (`#beranda`, `#jan-feb`, …), calendar rendering, sound toggle, image viewer
- `css/style.css` – styles, including the mobile layout
- `media/` – web-sized copies of the assets (the video is re-encoded to 2400×1200 so phones can play it)
- `fonts/` – Satoshi
- `assets/` – original design files, not served

## Adding a period

Put its files in `media/` and fill in that period's `visual`, `video`, `poster`, `qr`, `title`, `body` and `notes` in `js/config.js`.
Periods without a `video` get a calendar drawn in HTML.

Check the social media URLs in `contactLinks` before going live.
