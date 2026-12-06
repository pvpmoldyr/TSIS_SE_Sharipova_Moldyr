import json

def flat(d, prefix=""):
    out = set()
    for k, v in d.items():
        key = f"{prefix}.{k}" if prefix else k
        if isinstance(v, dict):
            out |= flat(v, key)
        else:
            out.add(key)
    return out

langs = {}
for code in ("kk", "ru", "en"):
    with open(f"lang/{code}.json", encoding="utf-8") as f:
        langs[code] = flat(json.load(f))

for a in langs:
    for b in langs:
        if a != b:
            print(f"in {a}, missing in {b}:", sorted(langs[a] - langs[b]))
print({c: len(v) for c, v in langs.items()})