# Test Results — oyster-bd (run #656)

Date: 2026-12-16 (Asia/Dhaka), 17:00 slot. All results are real output from this machine.

## Unit tests — `node tests/run-tests.js`

33/33 passed: 6 sourced facts; 8 species (5 true + 3 relatives, unique ids); EN/Bangla/scientific search and group filters; identify ranking (jetty+thick → gryphoides/belcheri, mudflat+flat → windowpane); growth estimator (Sonadia 12 mo from 1 cm = 4 cm, Kutubdia adds 1.94 cm, invalid site/months/start rejected); spat-collector numbers (tiles 64/43/24, others null — not invented); log validation (future + impossible dates, bad species, empty place, count bounds); log stats; quiz scoring (perfect 10, zero 0, wrong length null); Bengali digits; no prices in data.

## Headless-Chrome smoke — `node tests/smoke.mjs`

38/38 passed (19 checks × 1280px and 390px, raw CDP over `file://`): title, 6 tabs, 6 fact cards, no horizontal overflow, 8 species, search `saccostrea` = 2, relatives filter = 3, identify renders 8 ranked rows, growth estimate shows 4 cm, spat table shows 64, empty log rejected, log add + stats, 30 quiz options, unanswered guard, quiz scoring, বাংলা toggle, no overflow in Bangla, 0 page errors, 0 http(s) network requests.

Repair cycles: 0.
