"""Fetch YBC's own places for the Yizkor collection -> data/ybc-places.json

Uses the public endpoints the live site's own map uses:
  1. /api/ybc-facets-location-facet-geodata/coverage_locations  -> every "Place" in the
     Yizkor collection, with its coordinates and YBC place ID
  2. one /search?...&f[1]=places:<id> per place -> which Yizkor books are tagged with it

Output: [{"id", "name", "lat", "lon", "books": [item_id, ...]}, ...]
Run:    python3 prototypes/yizkor-map/fetch-places.py      (stdlib only, ~2-5 minutes)

Stop-gap until the Yizkor export carries the commemorated place's coordinates or YBC place
ID directly; then build-data.sh can read everything from the parquet.
"""
import json, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

SITE = "https://www.yiddishbookcenter.org"
COLLECTION = "NYPL-Yiddish Book Center Yizkor Book Collection"
OUT = Path(__file__).parent / "data" / "ybc-places.json"
UA = {"User-Agent": "ybc-prototype-builder"}


def get(path):
    with urllib.request.urlopen(urllib.request.Request(SITE + path, headers=UA), timeout=60) as r:
        return r.read().decode("utf-8")


coll = urllib.parse.quote("collection:" + COLLECTION)
features = json.loads(get(f"/api/ybc-facets-location-facet-geodata/coverage_locations?_format=json&f%5B0%5D={coll}"))
places = []
for f in features:
    m = re.search(r"places%3A(\d+)", f["properties"]["facet_url"])
    lon, lat = f["geometry"]["coordinates"]
    places.append({"id": int(m.group(1)), "name": f["properties"]["location_name"], "lat": lat, "lon": lon})
print(f"{len(places)} places from the place feed", file=sys.stderr)


def books_for(place):
    ids = []
    for page in range(15):
        html = get(f"/search?f%5B0%5D={coll}&f%5B1%5D=places%3A{place['id']}" + (f"&page={page}" if page else ""))
        found = [i for i in re.findall(r"/collections/yizkor-books/(yzk-[a-z0-9]+)", html) if i not in ids]
        ids += list(dict.fromkeys(found))
        if not found or f"page={page + 1}" not in html:
            break
    return {**place, "books": ids}


done = 0
def work(p):
    global done
    r = books_for(p)
    done += 1
    if done % 25 == 0:
        print(f"  {done}/{len(places)}", file=sys.stderr)
    return r

with ThreadPoolExecutor(max_workers=4) as pool:  # gentle on the live site
    result = list(pool.map(work, places))

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(result, ensure_ascii=False))
print(f"Wrote {OUT} ({len(result)} places, {len({b for p in result for b in p['books']})} books)", file=sys.stderr)
