"""Παίρνει την πρόγνωση για την Πάτρα από το ανοιχτό αρχείο του Open-Meteo (CC BY 4.0) και γράφει ένα μικρό JSON.
Αν κάτι λείπει ή δεν στέκει, σταματά με σφάλμα και μένει το προηγούμενο αρχείο."""
import csv, io, json, math, os, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo
from omfiles import OmFileReader

BASE = 'https://openmeteo.s3.amazonaws.com/data/'
LAT, LON, TZ = 38.2466, 21.7346, ZoneInfo('Europe/Athens')
# μοντέλο: ώρες ανά αρχείο, πλάτος και μήκος πρώτου κελιού, βήμα πλάτους και μήκους (το CAMS Ευρώπης αρχίζει από βορρά)
CAMS, UV, METEO, IFS = ('cams_europe', 193, 71.95, -24.95, -.1, .1), ('cams_global', 217, -90, -180, .4, .4), ('meteofrance_arpege_europe', 186, 20, -32, .1, .1), ('ecmwf_ifs025', 104, -90, -180, .25, .25)
# όνομα: μοντέλο, μεταβλητή, υπολογισμός, λογικά όρια
VARS = {'pm10': (CAMS, 'pm10', 'mean', 0, 3000), 'dust': (CAMS, 'dust', 'mean', 0, 3000), 'olive': (CAMS, 'olive_pollen', 'mean', 0, 5000),
        'grass': (CAMS, 'grass_pollen', 'mean', 0, 5000), 'alder': (CAMS, 'alder_pollen', 'mean', 0, 5000), 'birch': (CAMS, 'birch_pollen', 'mean', 0, 5000),
        'mugwort': (CAMS, 'mugwort_pollen', 'mean', 0, 5000), 'ragweed': (CAMS, 'ragweed_pollen', 'mean', 0, 5000),
        'uv': (UV, 'uv_index', 'max', 0, 16), 'tmax': (METEO, 'temperature_2m', 'max', -15, 50), 'tmin': (METEO, 'temperature_2m', 'min', -15, 50)}


class Http:
    def _get(self, req):
        for i in range(3):
            try:
                return urllib.request.urlopen(req, timeout=20)
            except Exception:
                if i == 2:
                    raise
                time.sleep(2)

    def size(self, path):
        with self._get(urllib.request.Request(path, method='HEAD')) as r:
            return int(r.headers['content-length'])

    def cat_file(self, path, start=None, end=None, **_):
        with self._get(urllib.request.Request(path, headers={'Range': f'bytes={start or 0}-{end - 1 if end else ""}'})) as r:
            return r.read()


def series(model, var, first, last):
    name, n, lat0, lon0, dy, dx = model
    y, x, out = round((LAT - lat0) / dy), round((LON - lon0) / dx), {}
    for c in range(first // n, last // n + 1):
        try:
            a = OmFileReader.from_fsspec(Http(), f'{BASE}{name}/{var}/chunk_{c}.om')[y, x, :]
        except Exception as e:
            print('λείπει', name, var, c, e, file=sys.stderr)
            continue
        out.update((c * n + i, float(v)) for i, v in enumerate(a.ravel()) if not math.isnan(v))
    return out



def rain_wind(days):
    """Βροχή και ριπές από δύο μοντέλα (ARPEGE ανά ώρα, ECMWF IFS ανά τρίωρο). Κρατάμε το δυσμενέστερο. Μέρη ημέρας: 0 πρωί, 1 απόγευμα, 2 βράδυ."""
    at = lambda d, h: int(datetime(d.year, d.month, d.day, tzinfo=TZ).timestamp()) // 3600 + h
    first, last = at(days[0], 0), at(days[-1], 27)
    jobs = [(METEO, 'precipitation', 1), (METEO, 'wind_gusts_10m', 1), (IFS, 'precipitation', 3), (IFS, 'wind_gusts_10m', 3)]
    with ThreadPoolExecutor(4) as pool:
        got = list(pool.map(lambda j: series(j[0], j[1], first // j[2], last // j[2]), jobs))
    out = {}
    for d in days:
        start, rain, wet, gust = at(d, 0), [], set(), []
        for (_, var, step), s in zip(jobs, got):
            # η τιμή στην ώρα t αφορά το διάστημα που τελειώνει στην t
            day = {t * step - start - step / 2: v for t, v in s.items() if 0 <= t * step - start - step / 2 < 24}
            if len(day) < 21 / step:
                continue
            if var == 'precipitation':
                rain.append(sum(day.values()))
                wet |= {i for i, (a, b) in enumerate(((7, 12), (12, 18), (18, 23))) if sum(v for h, v in day.items() if a <= h < b) >= .5}
            else:
                gust.append(max(day.values()) * 3.6)
        if rain and gust and max(rain) < 500 and max(gust) < 250:
            out[d] = {'rain': round(max(rain), 1), 'wet': sorted(wet), 'gust': round(max(gust))}
    return out


def viruses():
    """Εβδομαδιαία στοιχεία για όλη την Ελλάδα από το ECDC, και όσα γράφονται με το χέρι: λύματα Πάτρας (lymata.json) και ιός Δυτικού Νείλου (nilos.json)."""
    base = 'https://raw.githubusercontent.com/EU-ECDC/Respiratory_viruses_weekly_data/main/data/'
    want = {('nonSentinelSeverity', 'hospitaladmissions'): 'hosp', ('sentinelTestsDetectionsPositivity', 'positivity'): 'pos'}
    names, out = {'Influenza': 'flu', 'SARS-CoV-2': 'covid', 'RSV': 'rsv'}, {}
    for (file, ind), key in want.items():
        for r in csv.DictReader(io.StringIO(Http().cat_file(base + file + '.csv').decode())):
            if (r['countryname'], r['indicator'], r['age']) == ('Greece', ind, 'total') and r['pathogen'] == r['pathogentype'] and r['pathogen'] in names:
                w, k = out.setdefault(r['yearweek'], {}), key + '_' + names[r['pathogen']]
                w[k] = max(w.get(k, 0), float(r['value']))
    full = [dict(week=w, **v) for w, v in sorted(out.items()) if {'hosp_flu', 'hosp_covid', 'pos_flu', 'pos_covid'} <= set(v)]
    here, hand = os.path.dirname(os.path.abspath(__file__)), {}
    for name in ('lymata', 'nilos'):
        with open(os.path.join(here, name + '.json')) as f:
            hand[name] = json.load(f)
    return {'weeks': full[-8:], **hand}


def main(path, start=None, count=4):
    start = start or datetime.now(TZ).date()
    days = [start + timedelta(d) for d in range(count)]
    hours = {d: [int(datetime(d.year, d.month, d.day, h, tzinfo=TZ).timestamp()) // 3600 for h in range(24)] for d in days}
    first, last = hours[days[0]][0], hours[days[-1]][-1]
    keys, res = sorted({(m, v) for m, v, *_ in VARS.values()}), []
    with ThreadPoolExecutor(6) as pool:
        cache = dict(zip(keys, pool.map(lambda k: series(*k, first, last), keys)))
    for d in days:
        o = {'d': d.isoformat()}
        for k, (m, v, how, lo, hi) in VARS.items():
            a = [cache[m, v][h] for h in hours[d] if h in cache[m, v]]
            if len(a) < 21:
                continue
            z = {'mean': sum(a) / len(a), 'max': max(a), 'min': min(a)}[how]
            if not lo - .5 <= z <= hi:
                sys.exit(f'τιμή εκτός ορίων: {k} {z}')
            o[k] = round(max(z, 0) if lo == 0 else z, 1)
        if len(o) < len(VARS) + 1:
            print('ελλιπής ημέρα', o, file=sys.stderr)
            break
        res.append(o)
    if not res:
        sys.exit('δεν υπάρχουν πλήρη στοιχεία για σήμερα')
    try:
        extra = rain_wind([date.fromisoformat(o['d']) for o in res])
        for o in res:
            o.update(extra.get(date.fromisoformat(o['d']), {}))
    except Exception as e:
        print('χωρίς βροχή και άνεμο', e, file=sys.stderr)
    try:
        virus = viruses()
    except Exception as e:
        print('χωρίς στοιχεία ιών', e, file=sys.stderr)
        virus = None
    with open(path, 'w') as f:
        json.dump({'updated': datetime.now(timezone.utc).isoformat(timespec='minutes'), 'days': res, 'virus': virus}, f)
    print(open(path).read())


if __name__ == '__main__':
    main(sys.argv[1])
