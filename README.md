# Oyster BD — ঝিনুক

Offline bilingual (English / বাংলা) field guide to the oysters of Bangladesh — the animals cemented to sluice gates, jetty pillars and mangrove roots from the Shangu river mouth to Badar Mokam, and the reefs they build.

**Live site:** https://fahad3235.github.io/oyster-bd/
**Repository:** https://github.com/fahad3235/oyster-bd

## The problem

Bangladesh's oysters are ecosystem engineers and a growing coastal livelihood, but the knowledge sits in scattered journal papers. Shell shape alone misleads: DNA work in 2021 found five oyster lineages in northern Bay of Bengal waters, including *Saccostrea mordax*, a new record for the whole region. This app puts the verified facts in one offline, bilingual place.

## Features

- **Guide** — 6 source-labelled fact cards (5 DNA-confirmed lineages; Sonadia growth 3 cm/yr vs Kutubdia 1.94; Nov–May growing season; 1,500+ ha Sonadia–Moheshkhali channel; twice-yearly spawning at Moheshkhali; 317 molluscs / 125 bivalves).
- **Species** — 8 entries (5 true oysters + windowpane/kortal, green mussel and blood clam relatives), EN/বাংলা/scientific search, group filter, favourites.
- **Identify** — habitat + shell shape + size ranking out of 10, with an explicit shortlist-not-a-verdict disclaimer.
- **Tools** — growth estimator using only the measured Sonadia/Kutubdia study rates; spat-collector table from the 2021 study (tiles 64/43/24 spat per m²; other collectors listed without invented counts).
- **Sighting log** — private `localStorage` log with strict validation (future/impossible dates rejected), JSON export/import, typed-DELETE erase.
- **Quiz** — 10 bilingual questions drawn only from the verified facts, with explanations and a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits, zero network requests, responsive to 390 px.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no server. `js/core.js` holds data + pure logic (also loadable in Node for tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/oyster-bd.git
cd oyster-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Environment

No environment variables, no API keys, no secrets. All data ships in `js/core.js`; the sighting log never leaves the browser.

## Testing

```bash
node tests/run-tests.js   # 33 unit tests
node tests/smoke.mjs      # 38 headless-Chrome smoke checks (1280px + 390px)
```

The smoke test needs a Playwright Chromium headless shell under `~/.cache/ms-playwright`. Real results are recorded in `TEST_RESULTS.md`.

## Deployment

Static site — GitHub Pages serves the repository root of the `main` branch. Any static host works the same way.

## Sources

- Chowdhury et al. (2021), *Journal of Shellfish Research* 40(2) — morphological + mitochondrial DNA analyses of oysters in the northern Bay of Bengal.
- FAO, *Technical Assistance on Oyster and Pearl Culture in Bangladesh* (1983) — Cox's Bazar/Teknaf species, Bagkhali estuary farm.
- Dynamic Energy Budget growth study of *Saccostrea cucullata* at Sonadia, Kutubdia and Inani (field work Sep 2014–Aug 2017).
- *Bangladesh Journal of Zoology* 49(2), 2021 — spat collectors and culture sites, Cox's Bazar coast.
- *Heliyon* (2024) — annual gametogenic phenology of *Magallana bilineata*, Moheshkhali.
- Hossain et al. (2013), *Aquaculture Asia* — oyster aquaculture for coastal defence, Moheshkhali/Kutubdia reef trial.
- *Journal of Applied Ichthyology* (2025) — Cox's Bazar RAS oyster study; 317 molluscs / 125 bivalves citation.

## Limitations

- Species "typical shell" sizes are guide classes, except where a source gives a measurement.
- The growth estimator applies two measured site rates linearly; real growth is monsoon- and food-driven.
- Identify is a ranking aid, not a taxonomic determination — DNA separated look-alike species.
- No prices and no exact locations of rare beds, by design.

## Status

MUSE Project Factory run **#656** (2026-12-16, 17:00 slot). Built, tested (33/33 unit + 38/38 smoke), published public with GitHub Pages. MIT-style educational use; facts remain credited to their sources above.
