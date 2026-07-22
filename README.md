# Xinyun Luan Portfolio Website

This static portfolio uses the real project key visuals, presentation boards, portrait, resume PDF, and project content provided in the conversation.

## Open the website

Double-click `index.html`, or run a local server for more reliable previewing:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## File structure

```text
luan-xinyun-portfolio-english/
├─ index.html
├─ about.html
├─ resume.html
├─ content.js
├─ script.js
├─ project.js
├─ style.css
├─ projects/
└─ assets/
   ├─ images/
   └─ pdf/
```

## Main editing locations

- Personal and project copy: `content.js`
- About page layout: `about.html`
- Visual style and responsive rules: `style.css`
- Project-page rendering: `project.js`
- Resume replacement: overwrite `assets/pdf/luan-xinyun-resume.pdf`
- Key visual replacement: overwrite the relevant `hero.webp`

## Changes in this version

- All website interface text and project copy are in English.
- The three metadata boxes and both action buttons were removed from the Whispering Motion overview.
- All four homepage cards now share equal dimensions and align in a consistent two-column grid.
- Each key visual keeps its original aspect ratio through `object-fit: contain`; images are not stretched or cropped.
- The portrait keeps its original 1616 × 1080 aspect ratio.
- Contact sections and footer email details remain removed.

## Privacy note

The embedded resume is the original PDF and may still contain personal information. Review it before publishing the website publicly.
