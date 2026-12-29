# The presentation

35 animated slides made from the [full written history](../history/dcm-fmri-atlas-history.md). See it live at https://mfala22ss.github.io/dcm-fmri-atlas-history/

**Keys:** arrows or space move, N opens notes and definitions, F is full screen, Home and End jump.

## Change it

| File | What it holds |
| --- | --- |
| `src/slides/*.jsx` | The slides, one file per chapter, with the notes (`say`) and definitions (`terms`) |
| `src/Brain.jsx` | The 3D brain: SPM's canonical cortex, regions and arrows |
| `src/Strands.jsx` | The four moving strands |
| `src/Timeline.jsx` | The timelines; stops with an error if labels would overlap |
| `src/cites.json` | The citation labels that may be used; an unknown one stops the slide |

After adding a citation, run `python3 scripts/references.py` to update the reference slides.
Run `npm ci`, then `npm run build`, then copy `dist/index.html` to `../docs/index.html`.
`npm run capture -- <folder>` opens every slide offline, saves pictures and reports errors.
