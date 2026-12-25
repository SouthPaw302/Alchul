"""Verify an exported Git tree manifest, without checking out or executing game code."""
import hashlib
import json
from pathlib import Path

def verify(manifest):
    entries = manifest["entries"]
    by_path = {e["path"]: e for e in entries}
    if len(by_path) != len(entries):
        raise ValueError("duplicate path")
    children = {"": []}
    for path, e in by_path.items():
        parts = path.split("/")
        if any(p in ("", ".", "..") for p in parts):
            raise ValueError("unsafe path")
        parent = path.rpartition("/")[0]
        if parent and by_path.get(parent, {}).get("type") != "tree":
            raise ValueError("missing parent")
        if e["type"] == "tree":
            children.setdefault(path, [])
        children.setdefault(parent, []).append(e)
    def git_hash(directory):
        pieces = []
        for e in sorted(children[directory], key=lambda e: e["path"].split("/")[-1].encode() + (b"/" if e["type"] == "tree" else b"")):
            mode = e["mode"].lstrip("0")
            obj = git_hash(e["path"]) if e["type"] == "tree" else e["sha"]
            if obj != e["sha"]:
                raise ValueError("subtree mismatch: " + e["path"])
            name = e["path"].split("/")[-1]
            pieces.append(mode.encode() + b" " + name.encode() + b"\0" + bytes.fromhex(obj))
        payload = b"".join(pieces)
        return hashlib.sha1(b"tree " + str(len(payload)).encode() + b"\0" + payload).hexdigest()
    actual = git_hash("")
    if actual != manifest["baseline_tree"]:
        raise ValueError("root tree mismatch")
    return actual

if __name__ == "__main__":
    import copy
    import time
    start = time.perf_counter()
    path = Path(__file__).with_name("baseline.json")
    manifest = json.loads(path.read_text())
    root = verify(manifest)
    checks = {"root_tree_reconstructed": True}
    for name, mutate in {
        "tampered_blob_rejected": lambda m: next(e for e in m["entries"] if e["type"] == "blob").update(sha="0"*40),
        "missing_entry_rejected": lambda m: m["entries"].pop(),
        "duplicate_path_rejected": lambda m: m["entries"].append(m["entries"][0]),
        "wrong_root_rejected": lambda m: m.update(baseline_tree="0"*40),
    }.items():
        bad = copy.deepcopy(manifest)
        mutate(bad)
        try:
            verify(bad)
        except ValueError:
            checks[name] = True
        else:
            raise AssertionError(name)
    print(json.dumps({"root_tree":root,"checks":checks,"passed":len(checks),"manifest_sha256":hashlib.sha256(path.read_bytes()).hexdigest(),"elapsed_ms":round((time.perf_counter()-start)*1000,3)},indent=2))
