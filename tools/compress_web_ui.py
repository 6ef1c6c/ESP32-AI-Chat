#!/usr/bin/env python3
import gzip
import sys
from pathlib import Path

src = Path(sys.argv[1])
dst = Path(sys.argv[2])
dst.mkdir(parents=True, exist_ok=True)

for name in ("index.html", "style.css", "app.js"):
    data = (src / name).read_bytes()
    packed = gzip.compress(data, compresslevel=9, mtime=0)
    (dst / f"{name}.gz").write_bytes(packed)
    print(f"{name}: {len(data)} -> {len(packed)} bytes")
