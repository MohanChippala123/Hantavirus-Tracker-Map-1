# Hantavirus Tracker Map

Static public tracker for U.S. hantavirus surveillance context and the 2026 Andes-virus cruise-ship outbreak.

## Features

- Interactive Leaflet map with U.S. state markers and current outbreak context.
- Tracker and Settings tabs.
- Light and dark themes with saved browser preference.
- Equal-size animated case dots with richer click popups.
- Hosted auto-refresh from `data/cases.json` every five minutes.
- Source notes and publication caveats visible on the page.

## Publish

Upload these files to any static host:

- `index.html`
- `styles.css`
- `app.js`
- `data/cases.json`

Good options are GitHub Pages, Netlify, Cloudflare Pages, or a plain web server. The page uses Leaflet and OpenStreetMap tiles from public CDNs, so no API key is required.

## Data Notes

- CDC reported 890 U.S. hantavirus disease cases from 1993 through 2023.
- CDC reported that, as of May 8, 2026, no U.S. cases had been reported from the current Andes-virus cruise outbreak and that U.S. public risk remained extremely low.
- The state table and equal-size case dots use recent 2020-2025 state counts compiled from NNDSS annual and weekly table references. Treat this as a public tracker layer, not an official CDC cumulative state table. Refresh and review `data/cases.json` when CDC or state health departments publish newer data.
- When hosted online, the app checks `data/cases.json` every five minutes. A new map dot appears automatically when a new valid case record is added to that JSON feed. A static page cannot independently know about new public-health cases unless a trusted feed or updater changes that file.

## Sources

- CDC reported cases: https://www.cdc.gov/hantavirus/data-research/cases/index.html
- CDC current situation: https://www.cdc.gov/hantavirus/situation-summary/index.html
- CDC surveillance reporting: https://www.cdc.gov/hantavirus/php/surveillance/index.html
