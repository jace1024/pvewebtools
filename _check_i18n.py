import re
import pathlib

en = pathlib.Path("core/static/en.js").read_text(encoding="utf-8")

def keys_of(section):
    keys = set()
    for line in section.splitlines():
        mm = re.match(r'^\s*"((?:[^"\\]|\\.)*)"\s*:', line)
        if mm:
            s = mm.group(1).replace('\\"', '"').replace("\\n", "\n").replace("\\\\", "\\")
            keys.add(s)
    return keys

m1 = re.search(r"window\.I18N_EN = \{(.*?)\n\};", en, re.S)
m2 = re.search(r"window\.I18N_DYN = \{(.*?)\n\};", en, re.S)
en_keys = keys_of(m1.group(1) if m1 else "")
dyn_keys = keys_of(m2.group(1) if m2 else "")

missing = {}
for f in pathlib.Path("core/static").rglob("*.js"):
    txt = f.read_text(encoding="utf-8")
    for call in re.finditer(r'\btrf?\(\s*"((?:[^"\\]|\\.)*)"', txt):
        s = call.group(1).replace('\\"', '"').replace("\\n", "\n")
        if re.search(r"[\u4e00-\u9fa5]", s) and s not in dyn_keys and len(s) > 1:
            missing.setdefault(f.as_posix(), set()).add(s)

print("I18N_EN:", len(en_keys), "I18N_DYN:", len(dyn_keys))
print("--- tr/trf 未命中 ---")
for f, ss in missing.items():
    print(f)
    for s in sorted(ss):
        print("   ", repr(s))
if not missing:
    print("(none)")

print()
print("--- passthrough.js 仍含中文的非注释行 ---")
p = pathlib.Path("core/static/js/passthrough.js").read_text(encoding="utf-8")
for i, line in enumerate(p.splitlines(), 1):
    s = line.strip()
    if s.startswith("//"):
        continue
    if re.search(r"[\u4e00-\u9fa5]", line):
        print(i, s[:150])
