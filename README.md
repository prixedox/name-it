# Name It

Learn the professional words that make AI prompts precise, and practise using them.
Static site, no build step, no dependencies, no tracking. Progress stays in the browser.

    python3 -m http.server 8000   # open http://localhost:8000
    node --test test.mjs          # content and learning-logic checks

- `data/*.js`: vocabulary by area. Files named `more-*` use short `Term|level|situation|definition|prompt|aliases` lines, `data/playbooks.js`: build guides
- `data/extra.js`: the later words, same line format, grouped by area
- `data/usage.js`: how often each word is used, 5 to 1, an estimate
- `data/diagrams.js`: the drawings, loaded after the first screen
- `data/pairs.js`: words that are easy to confuse, with one case for each
- `data/scenes.js`: vague prompts for "Fix the prompt", with words that help and words that do not
- `data/situations.js` holds two more vague prompts for each word, for the writing steps
- `data/answers.js` holds a good answer for each of these situations and a check question for each word
- `data/say.js` holds everyday phrasings for the search, `data/tasks.js` phrases that name a field. Advice in `data/vague.js` can differ by field
- Own words live in the progress (`own`) and join `TERMS` at run time through `setOwn`. `used` counts learned words in real prompts
- Sync is optional: Settings shows it after opening a link `#/sync/<host>/<key>`. The store answers GET and PUT on `/state` with the header `X-Key`
- `data/synonyms.js`: everyday words that mean the same, for the search
- `data/tips.js`: `Term|vague prompt|common mistake` for words from the `more-*` files
- `data/remember/*.js`: `Term|example|why the name or a picture to remember it by`, one line for every word
- `core.js`: scheduling, answer matching, prompt checks, plain-language search
- `start.js`: draws the first screen (`setup.js`, `data/areas.js`) before the dictionary is loaded
- `demos.js`: interactive canvas demos, `app.js`: views and routing

Add a word: add a row in `data/`, then run `node version.mjs` (updates the offline copy) and the tests. They reject a word without a memory aid, and a situation or example that gives the word away.

Fonts: Bricolage Grotesque and Instrument Sans, SIL Open Font License 1.1.
