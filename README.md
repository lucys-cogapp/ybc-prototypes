# YBC prototypes

Interactive map prototypes for the Yiddish Book Center, by Cogapp. Static HTML pages (React + Tailwind from CDNs, Leaflet maps), no build step. Open `index.html` to see them all.

| Prototype | What it shows | Data |
|---|---|---|
| `prototypes/place-map` | Curated place maps (Vilna, New York) | Hand-picked items; book details from the collection exports (`build-records.sh`) |
| `prototypes/place-terms-map` | Every geographic term ("Place") on the site | YBC's place feed + item counts (`fetch-terms.py`) |
| `prototypes/spielberg-map` | Spielberg library books by place of publication | `spielberg_located.parquet` (`build-data.sh`) |
| `prototypes/yizkor-map` | Yizkor books by the town they commemorate | `yizkor_located.parquet` + YBC places (`fetch-places.py`, `build-data.sh`) |

Rebuild scripts need the DuckDB CLI (shell scripts) or Python 3 (fetch scripts). Each writes a `.json` file plus a `.js` copy that the pages load (so they also work opened straight from disk).

Content links to the live yiddishbookcenter.org; anything marked as a sample is illustrative. Prototype only, not for public release.
