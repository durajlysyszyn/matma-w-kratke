# Matma w kratkę

**An adaptive maths tutor for Polish primary school, grades 1–8. No ads, no tracking, no personal data about the child.**

Live app: https://matma-w-kratke.netlify.app (Polish UI)

"Matma w kratkę" means "maths on squared paper", the grid notebook every Polish pupil does maths in. The app looks like that notebook. Its job is to find out what a child doesn't understand yet and practise exactly that.

It was designed by a parent with a UX background for her own children. It was built with an AI pair-programmer: Claude by Anthropic wrote the code, tests and content. The product decisions, priorities and testing with real kids came from the parent.

---

## What it does

- **Covers the curriculum.** 162 skills across 66 chapters (*działy*) of the Polish core curriculum, from counting to 10 up to the grade 8 exam.
- **Generates tasks instead of using a bank.** Every task is built from a random seed, so a child never runs out of exercises or memorises answers. Nearly 190,000 generated tasks are checked automatically on every change.
- **Tracks mastery per skill.** Each skill has a level from 0 to 5. Mastery requires independent, open answers given at a reasonable pace. Multiple-choice answers count for half, because they can be guessed.
- **Diagnoses mistakes.** About 195 typical error patterns (e.g. "added the denominators", "confused the root with division by 2") are recognised from the answer. The child then gets a matching explanation and a short repair path, not just "wrong".
- **Schedules reviews.** Mastered skills come back for short reviews after increasing intervals.
- **Chapter tests.** A chapter counts as passed only after its test. The next chapters unlock based on prerequisites.
- **Builds tasks around the child.** Word problems use the child's interests (30 themes, five objects each) and, optionally, first names of friends and family. Only first names are stored, never surnames.
- **Grade 8 exam practice.** 56 task generators modelled on the official CKE exam papers from 2019–2026 use the exam's formats: multiple choice, true/false pairs, "complete the sentence" (A/B + C/D) and yes/no with justification. A full mock exam (21 tasks, 30 points, 125 or 170 minutes) reports results per exam area.
- **Rewards with mini-games.** Mastering a topic unlocks a 40-second mini-game that quietly practises maths. Games can always be skipped, and parents can switch them off.
- **Parent dashboard.** Progress per skill, what needs work, time spent, and settings such as series length, games and levels, with a plain-language explanation of how levels work.

## Privacy by design

The brief was: *protect the child's data; ask for no personal data; no ads or third-party tracking.*

- The child is identified by a nickname only. Parents sign in with Google, while the child uses a parent-created account or no account at all.
- There are no analytics, ad SDKs or tracking pixels.
- Progress is stored in Firebase Firestore, and the [security rules](config/firestore.rules) let each account read only its own data.
- Optional names of friends and family are validated so that surnames, digits and e-mail addresses are rejected. They are used only to fill in word problems.

## Tech

| Part | Choice |
| --- | --- |
| Front end | Vanilla JavaScript, no framework; [KaTeX](https://katex.org) for maths |
| Accounts & sync | Firebase Authentication (Google) + Cloud Firestore |
| Hosting | Netlify; `build.py` inlines everything into a single `site/index.html` |
| Tests | Node scripts for generators, engine and learning model; Playwright for browser tests (phone and desktop, light and dark mode) |

```
src/          app source: learning engine, task generators, UI
site/         built site – the only folder Netlify publishes
config/       Firebase config, Firestore security rules
test/         unit, content and browser tests
build.py      builds site/ from src/
```

### Running locally

```bash
python3 -m http.server 8765 --directory src     # open http://localhost:8765
node test/test_gens.js                          # ~190k generated tasks: answer keys
node test/test_engine.js && node test/test_model.js
node test/test_e8.js                            # grade 8 exam-style tasks
python3 test/e2e_model.py                       # browser tests (needs Playwright + Chrome)
```

### Branches

`main` collects changes. `release` is what's live: Netlify deploys only from `release`, so changes are batched into releases. The release workflow is described in Polish in [RELEASE.md](RELEASE.md).

## How it was built

The app was built over a few weeks in conversation with Claude. The loop was simple: decide what a child needs, build it, test it, then watch real children use it.

- Synthetic usability tests were run for every grade from 1 to 8, starting with a grade 6 pupil who struggles with maths. Each test produced a report and a list of fixes.
- Notes from the author's own child, a grade 2 pupil, drove many changes: neutral feedback during tests, task variety, a better number pad and simpler wording.
- The exam-style content came from analysing past CKE exam papers and mapping each task type to the chapter and grade where its material is taught.
- Each change was released only after the automated test suite passed. Saved progress is migrated between versions, so no child loses it.

---

*Polish curriculum, Polish interface. Made with care for kids who think maths isn't for them.*
