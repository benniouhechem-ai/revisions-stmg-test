"""Actualiser les empreintes et le nom du cache après chaque modification."""
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
worker = root / 'sw.js'
source = worker.read_text().split('// EMPREINTES')[0]
files = json.loads(source.split('const names=')[1].split('];')[0] + ']')
assert len(files) == len(set(files))
hashes = {file: hashlib.sha256((root / file).read_bytes()).hexdigest() for file in files}
source += '// EMPREINTES\nconst hashes=' + json.dumps(hashes, indent=2) + ';\n'
# La version ne doit pas dépendre du nom de cache précédent.
source, count = re.subn(r"const CACHE=PREFIX[+]'[^']+';", "const CACHE=PREFIX+'codex-mg03';", source)
assert count == 1
version = hashlib.sha256(source.encode()).hexdigest()[:16]
worker.write_text(source.replace("'codex-mg03';", f"'codex-mg03-{version}';"))
