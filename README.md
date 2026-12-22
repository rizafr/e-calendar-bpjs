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
- `media/` – web-sized copies of the assets (videos are re-encoded: heroes to 1600 px wide, calendars to 2400×1200, so phones can play them)
- `fonts/` – Satoshi

Each home and hero video also has a `media/NAME-start.jpg`, its first frame, shown until the video plays. Regenerate it whenever the video changes:

```
ffmpeg -y -i media/NAME.mp4 -frames:v 1 -vf scale=900:-2 -q:v 5 media/NAME-start.jpg
```

Videos are served from Cloudflare R2 (`temp-bucket`, folder `e-calendar-bpjs/`, at `ecalendar-media.gomigrant.co.id`); see `VIDEO` in `js/config.js`. After changing a video in `media/`, upload it to the bucket too:

```sh
cf r2 buckets objects upload e-calendar-bpjs/NAME.mp4 --bucket-name temp-bucket --file media/NAME.mp4 --content-type video/mp4
```
- `assets/` – original design files, not served

## Adding a period

Put its files in `media/` and fill in that period's `visual`, `video`, `poster`, `qr`, `title`, `body`, `benefits` and `notes` in `js/config.js`. All of them are required.

Check the social media URLs in `contactLinks` before going live.
