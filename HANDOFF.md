# Cloakroom handoff

Written 2026-12-01. Covers the work done in the "Security review" session (started 2026-11-04) plus what earlier sessions left behind.

## Where things stand

`yeastcapp/cloakroom` `main` is at `bd1167c` and fully pushed. The latest build succeeded and produced **v0.1.11**.

- Draft release: https://github.com/yeastcapp/cloakroom/releases/tag/untagged-456c4d75ab08a893c9e5 (sign in to GitHub; drafts are invisible when logged out). It holds `Cloakroom_0.1.11_universal.dmg`, `Cloakroom_0.1.11_x64-setup.exe` and `Cloakroom_universal.app.tar.gz`.
- An older draft, v0.1.0, is still there with the previous build. It can be deleted.

## What is Cloakroom

A Tauri desktop app (Mac and Windows) that disguises private details (names, emails, phone numbers, table columns) with tickets like `[PERSON_1]` before text goes to Claude, then puts the real details back in Claude's reply. Front end is plain JS in `src/` (`core.js` detection and masking, `app.js` UI, `parade.js` the little people), shell is `src-tauri/`. Tests: `node tests/core.test.js` (26 checks, all passing).

## What changed this session

1. **Merged the October work into `main`.** `main` was the Oct 23 version. `redesign/rooms` and `smarter-names` (Oct 25-26: name hints, visits, parade, hanger sign, Anonymize/Deanonymize steps) are now in `main` as a fast-forward. Both old branches still exist on GitHub and can be deleted.
2. **Columns no longer freeze the UI.** Ticking a column used to rescan the whole sheet. It now only recounts the crowd. The sheet is read and converted when Disguise is pressed (`src/app.js`, the column `onchange` handler and `maskBtn.onclick`).
3. **The crowd is the progress bar.** `maskAsync` in `src/core.js` converts rows in slices of 250 and reports progress. `begin`/`advance`/`finish` in `src/parade.js` walk people through the booth in step with it. The tick boxes are locked while it runs.
4. **Before/after preview.** After a table is disguised, `#maskPreview` shows the first changed row, each column's current value next to its ticket.
5. **Automatic version numbers.** `.github/workflows/build.yml` stamps the version at build time as major.minor (read from `src-tauri/tauri.conf.json`) plus the number of commits on the branch. Every push to `main` gets its own draft release. Confirmed working: the build produced v0.1.11 from 11 commits. To start a 0.2.x line, change the major.minor in `tauri.conf.json` by hand.

## Checked and not checked

Checked: unit tests pass, including two new ones showing the sliced conversion matches the one-shot one. In a headless browser with a 4,000-row sheet, column ticks were instant, progress showed in steps and the preview rendered. The CI build is green.

**Not checked:** the real desktop app, real sheets, Windows, and the About screen showing 0.1.11. The `.dmg` has not been opened on a Mac by anyone in this session. The app is not signed with an Apple developer certificate, so the first launch may need right-click, Open.

## Known rough edges

- The "Found" list (details outside the ticked columns) now refreshes on Disguise, not live while ticking. If that feels wrong, add a short debounced rescan after the last tick.
- The count beside the Disguise button (for example "12000 tickets") counts replaced cells. The sidebar's ticket total (8001) counts unique tickets. Both existed before; they can look contradictory.
- `package.json` and `Cargo.toml` still say `0.1.0`. Only installers built by GitHub carry the real number.
- Drafts will pile up, one per push to `main`.
- `/security-review` has not been run on this code. A fresh clone has no pending changes, so a full-codebase security review would need to be asked for separately.

## Setup notes for the next session

- Repo: `yeastcapp/cloakroom`. This session was given push access; a new session may need `add_repo` with push access again.
- Downloading draft installers: `gh api -H 'Accept: application/octet-stream' repos/yeastcapp/cloakroom/releases/assets/<id>`. `gh release view` and anything GraphQL is blocked in cloud sessions; use `gh api repos/...`.
- The Claude app could not open the `.dmg` as an attachment. Use the draft release link.
- Two earlier sessions, "Cloakroom architecture" and "Overview", ended asking where Cloakroom lives. The answer is the repo above.
- Local clone in this session: `/home/user/yeastcapp/cloakroom` (a shallow clone). It also has a local branch `convert-on-disguise`, already merged into `main`.

## Suggested next steps

1. Install the 0.1.11 `.dmg`, try a big real sheet, and confirm the freeze is gone and the preview reads well.
2. Decide whether the Found list should update live again.
3. Delete the old draft v0.1.0 and the merged branches (`redesign/rooms`, `smarter-names`, `convert-on-disguise`).
4. Run a full security review of the codebase.
