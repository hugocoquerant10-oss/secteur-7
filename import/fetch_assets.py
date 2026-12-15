import json, os, subprocess, sys

BASE = "https://secteur-7-tq0wu1-preview.freebuff.site"
idx = json.load(open("assets/index.json", encoding="utf-8"))

files = []
for grp in ("tex", "snd"):
    for name, rel in (idx.get(grp) or {}).items():
        if isinstance(rel, str) and not rel.startswith(("http://", "https://")) and ".." not in rel:
            files.append(rel.lstrip("/"))
files = sorted(set(files))

for rel in files:
    dst = os.path.join("assets", rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    subprocess.run(["curl", "-fsSL", f"{BASE}/assets/{rel}", "-o", dst], check=True)
    if os.path.getsize(dst) == 0:
        sys.exit(f"fichier vide : {rel}")

print(f"assets : {len(files)} fichier(s)")
