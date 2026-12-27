# Monthree Production Pack

The `/production-pack` route reads the locally saved storyboard (`monthree.storyboard.v1`) and current character/scene library, then presents a production summary and continuity prompt.

- Export a JSON bundle with shot list, character and scene references, prompt, and estimated duration.
- Download the continuity prompt as plain text for use with supported video engines or collaborators.
- No external service is called by this export page. It does not render or stitch video clips.

Open the storyboard first and add plans; the pack uses the browser's local studio data.
