# Monthree style/character dataset preparation

This directory prepares a real, auditable dataset for fine-tuning Wan-based video models. It does **not** invent training clips: add only original, licensed, or explicitly consented media. Do not scrape copyrighted animation or celebrity/person likenesses without rights.

## Suggested first dataset
- 150–300 short clips (2–8 s) in the first curated pilot, scaling up as rights-cleared material grows.
- A mix of close-ups, medium shots, full body, dialogue gestures, walk cycles, emotional expressions, camera movement, lighting and backgrounds.
- For identity/character consistency: repeated character appearances from multiple angles, expressions and outfits, plus a clear character sheet and locked design notes.
- Captions should describe character identity, appearance, action, environment, camera, motion and style; do not include irrelevant tags.
- Keep train/validation/test splits by source scene or sequence, not random adjacent frames, to prevent leakage.
- Keep source/licence/consent and creator information in a private rights register; do not include personal data in public model metadata.

## Files
Put source clips under `data/raw/` (not committed to GitHub). Add one JSON object per clip to `manifest.jsonl`:
```json
{"file":"raw/clip001.mp4","caption":"Monthree CGI 3D strawberry character ...","character_ids":["fraisino"],"scene_id":"kitchen_01","split":"train","rights":"original","source_id":"project_asset_001"}
```
The validator checks that the file exists, is readable by ffprobe, duration is within 1–20 s, has a caption and split, and that there are no duplicate paths. It creates a report but never uploads media.

## Validate
```bash
python3 validate_dataset.py --manifest manifest.jsonl --root data --report dataset-report.json
```

## Training plan
1. Build a clean, rights-cleared 3D CGI dataset and character-specific captions.
2. Evaluate the unmodified base model on a fixed prompt suite and save outputs as baseline.
3. Fine-tune low-rank adapters (LoRA) on the Wan2.1 model, initially style-only; keep character-specific adapters separate.
4. Train with conservative rank/learning rate and checkpoints; compare validation clips and avoid overfitting to one character or background.
5. Evaluate identity retention across camera cuts, motion smoothness, prompt adherence, temporal flicker, facial/shape drift, safety and licensing.
6. Merge or load the tested adapter using a separate versioned model ID; rollback to base if quality regresses.

A dataset and config alone are not trained weights. Training requires a GPU session, actual dataset files, model downloads and measured compute budget.
