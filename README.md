# Daily Question

A static website that shows one question per local calendar day.

## Files
- `index.html` — page structure and private answer form
- `style.css` — styling and responsive layout
- `script.js` — daily question selection, sample responses, skip button, and theme toggle
- `questions.json` — question bank (must be present at the repository root)

## Answer behavior
Visitors can type an answer and press **Submit answer** to reveal a premade example response. The examples are prompts for reflection, not correct answers. Typed answers are never submitted to a server or stored; they remain in the text box only until the visitor reloads the page or chooses another question.

## Run locally
Because the site loads `questions.json` with `fetch`, open it through a local web server rather than double-clicking `index.html`.

With Python installed, run:

    python -m http.server 8000

Then visit http://localhost:8000.

## Privacy
The selected question and theme are stored only in the visitor's browser using localStorage. Answers are not submitted, saved, or sent to a server.
