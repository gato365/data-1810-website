# DATA 1810 course site

Open `index.html` in a browser (double-click works — no server needed).

## Pages

| File | Page |
|---|---|
| `index.html` | Home — links to everything, grade at a glance, dataset spine, functions covered |
| `outcomes.html` | PLOs & CLOs (collapsible, with Learn/Practice/Assess detail) |
| `schedule.html` | 15-week schedule, ETV cycles, topics by area, dataset spine (tabs) |
| `assessments.html` | Points distribution, exams, question types, coverage |
| `notes.html` | Notes paradigms: Foundations / Data / CS / STAT (tabs) |

## Editing content — the data files

The CLOs, datasets, and functions live in **`assets/data/`** and drive the pages that use them.
Each file is plain JSON after a single `window.DATA_... =` line — edit the JSON, save, refresh
the browser. (They are `.js` rather than `.json` because browsers block `fetch()` of local
`.json` files when a page is opened via double-click.)

| File | Contents | Drives |
|---|---|---|
| `assets/data/clos.js` | PLOs, all 12 CLOs + 83 sub-outcomes with Learn/Practice/Assess codes, code legend | outcomes page, notes page, legends |
| `assets/data/datasets.js` | The dataset spine (name, source, cycles, questions, reuse) | home + schedule "Dataset Spine" |
| `assets/data/functions.js` | Functions/packages covered, grouped by package with core/optional/deferred status | home + notes "Functions" tables |
| `assets/data/questions.js` | The 14 question types, each with a prompt pattern and 1–3 examples | assessments "Question types" interactive table |

The schedule tables and assessment weights are written directly in `schedule.html` /
`assessments.html` (they change rarely); edit those files to update them.

## Design system

One color per paradigm, used everywhere: **Foundations** amber · **Data** blue · **CS** purple ·
**STAT** green. Assessment pills: exams red, check-ins teal, labs sky, drills orange, non-graded
gray. All colors are CSS variables at the top of `assets/css/style.css`.
