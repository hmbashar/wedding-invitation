# Bangla Wedding Invitation — static template

Mobile-first digital wedding invitation. Plain HTML + CSS + JavaScript with GSAP/ScrollTrigger. No build step, no external requests (fonts and GSAP are self-hosted).

## Run

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Structure

```
index.html            markup + the SVG library (couple, corner ornament, heart)
css/fonts.css         @font-face (Tiro Bangla, Hind Siliguri, Cormorant Garamond)
css/style.css         layout, palette (CSS variables), components
js/content.js         ALL editable content: config + Bangla/English strings
js/main.js            i18n toggle, countdown, .ics, RSVP, music, GSAP motion
assets/fonts/         woff2 files (SIL OFL)
assets/vendor/        gsap.min.js, ScrollTrigger.min.js
```

## Customising

- Names, dates, venues, texts: edit `js/content.js` only.
- Wedding date for countdown and calendar file: `config.dateISO`.
- RSVP goes to WhatsApp. Set `config.whatsapp` (e.g. `8801XXXXXXXXX`); empty opens WhatsApp's contact picker.
- Music: drop an mp3 at `assets/audio/music.mp3`. The music button stays hidden until a track loads.
- Palette: CSS variables at the top of `css/style.css`.
- Outfits: the couple is one SVG (`#couple`) coloured by CSS variables (`--g-top`, `--g-shawl`, `--b-saree`, `--b-pallu`, `--b-blouse`, `--b-trim`). Each event card sets its own values inline, so a new outfit is one `style` attribute.

## Notes

- The illustrations are original SVG drawn for this template.
- `prefers-reduced-motion` disables all animation and shows the page statically.
- GSAP is loaded from `assets/vendor`; keep its licence in mind before selling the template (GSAP is free to use, including commercially, under its standard licence, but it cannot be used to build a competing no-code animation tool).

## Next step: WordPress

The content/markup split is deliberate:

- `js/content.js` → plugin settings or post meta (one invitation = one post)
- `index.html` sections → a shortcode or block template
- `css/`, `js/main.js`, `assets/` → enqueued as-is, scoped under one wrapper class

## Not done yet

- No server: RSVP is a WhatsApp link only (no guest list or database).
- Only one illustration pose; extra poses per event need more SVG art.


## v2 — sections added
Envelope gate, hero, invitation card, heartbeat line, countdown, 5 events (map + add-to-calendar each), our story, moments (lightbox), postbox RSVP (via WhatsApp), wishes, closing rickshaw. Illustrations are original SVG in `js/art.js`.

### Not done / limits
- Wishes are static sample text; a real guest wall needs a backend.
- RSVP only opens WhatsApp (set `config.whatsapp`); nothing is stored.
- Gallery uses placeholders until you fill `config.photos`.
- No music file included (`assets/audio/music.mp3`); the button stays hidden without it.
- Names, dates and venues are sample data in `js/content.js`.
