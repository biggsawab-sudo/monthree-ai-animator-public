# Monthree Sequence Editor

`/sequence-editor` reads completed clips from the multi-shot queue local storage, lets users reorder shots, estimates the combined runtime, and exports:

- a JSON edit decision list with shot order, title, prompt, duration, video URL and job ID;
- a standalone HTML storyboard with in-page clip playback and download links.

This is a clip organizer and handoff tool, not a video transcoder. It does not merge files into a final MP4. Download fal.ai clips while their URLs remain valid and assemble them in CapCut, DaVinci Resolve, or another video editor.
