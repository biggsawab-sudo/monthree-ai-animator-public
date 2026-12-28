#!/usr/bin/env python3
"""Validate Monthree video/caption manifest with ffprobe; never sends media anywhere."""
import argparse, json, subprocess
from pathlib import Path

def probe(path):
    p = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration:stream=codec_type,width,height,r_frame_rate","-of","json",str(path)],capture_output=True,text=True)
    if p.returncode:
        raise ValueError(p.stderr.strip() or "ffprobe failed")
    data=json.loads(p.stdout)
    duration=float(data.get("format",{}).get("duration",0))
    video=next((s for s in data.get("streams",[]) if s.get("codec_type")=="video"),None)
    if not video: raise ValueError("no video stream")
    return {"duration":duration,"width":video.get("width"),"height":video.get("height"),"fps":video.get("r_frame_rate")}

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--manifest",required=True)
    ap.add_argument("--root",default=".")
    ap.add_argument("--report",default="dataset-report.json")
    args=ap.parse_args()
    root=Path(args.root); seen=set(); rows=[]; errors=[]
    for line_no,line in enumerate(Path(args.manifest).read_text().splitlines(),1):
        if not line.strip(): continue
        try:
            item=json.loads(line)
            rel=item.get("file","")
            if not rel or rel in seen: raise ValueError("missing or duplicate file path")
            seen.add(rel)
            if not item.get("caption","").strip(): raise ValueError("caption required")
            if item.get("split") not in {"train","validation","test"}: raise ValueError("split must be train/validation/test")
            if item.get("rights") not in {"original","licensed","consented","public-domain"}: raise ValueError("rights provenance required")
            path=root/rel
            if not path.is_file(): raise ValueError(f"file not found: {path}")
            meta=probe(path)
            if not 1 <= meta["duration"] <= 20: raise ValueError(f"duration {meta['duration']:.2f}s outside 1–20s")
            rows.append({"line":line_no,"file":rel,"split":item["split"],"character_ids":item.get("character_ids",[]),"metadata":meta,"status":"ok"})
        except Exception as exc:
            errors.append({"line":line_no,"error":str(exc)})
    report={"manifest":args.manifest,"checked":len(rows)+len(errors),"valid":len(rows),"errors":errors,"items":rows}
    Path(args.report).write_text(json.dumps(report,indent=2))
    print(json.dumps({"valid":len(rows),"errors":len(errors),"report":args.report},indent=2))
    raise SystemExit(1 if errors else 0)
if __name__=="__main__": main()
