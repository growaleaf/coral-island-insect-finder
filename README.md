# Coral Island: Insect Finder & Sell Price Reference

Static page. A "catchable now" filter (season, time, weather, area) shows matches sorted by sell price, so you can decide in a few seconds whether this net swing is worth it. A full sortable, searchable table of all 53 insects sits below it.

## Data

Parsed from `../source_bloxodes.html` (bloxodes.com, "All 53 Insects and How to Catch Them in Coral Island", https://bloxodes.com/wiki/coral-island/insects, fetched 2026-12-03; page itself says "Updated on November 18, 2026") via `../parse.py` into `../parsed.json`, then embedded in `data.js`.

53 insects parsed, 0 anomalies, no duplicate names or catalog numbers. Rarity section counts (Common 20, Uncommon 14, Rare 11, Super Rare 5, Legendary 3) match the source page's own counters.

## Files

- `index.html` — the page
- `data.js` — the 53 insects' season/time/weather/area/rarity/sell-price data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source, base sell price only. Actual in-game sell price can vary with the insect's quality. Verify in-game.
