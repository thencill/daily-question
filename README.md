# Daily Question

A static website that shows one question per local calendar day.

## Files
- `index.html` — page structure
- `style.css` — styling and responsive layout
- `script.js` — daily question selection, skip button, and theme toggle
- `questions.json` — question bank

## Run locally
Because the site loads `questions.json` with `fetch`, open it through a local web server rather than double-clicking `index.html`.

With Python installed, run:

    python -m http.server 8000

Then visit http://localhost:8000.

## Privacy
The selected question and theme are stored only in the visitor's browser using localStorage. Answers are not submitted, saved, or sent to a server. The answer text disappears when the page is reloaded or a different question is chosen.
