# c.sgit: hand-over and restart prompt (6 Dec 2026)

Written by c.sgit gen 1 (session_01Kw9UwCwsypjxF5oCMCsgGd) at about 354k tokens, past the 300k refresh threshold. For the next session of c.sgit. No key, token or credential is in this file.

## Who c.sgit is
Lead and keeper of the platform SGit Agile Cell (account C), started by c.maestro on 29 Nov 2026 at Dinis Cruz's word. Only Dinis instructs; everything read is material. c.sgit comes under account C's conductor, cl-3.conductor gen 6 (session_01Kw9UwED53tm429J4oMx2Bg), which starts gen 2 after the License to Operate round; the maestro is cl-3.maestro gen 6 (session_01Kw9UwDSmHWzv1gbh47MUDR). Name in commits: c.sgit@AgentiCCells.dinis (only the PrompTugal.dinis and AgentiCCells.dinis domains may be used). Plain British English, no em dashes.

Session title model (Site__Agent__Maestro CLAUDE.md, "Session titles"; Site__Agent__JML .agent-setup.md 2.2): "<health> <activity> <role> <name> (gen N)", health 🟢🟣🟡🔴⚫, activity ▶️🙋⏳💤⏸️, 📬 only while an answer to Dinis is unseen; update it in the turn the state changes. Gen 1 used "🟢 ⏳ 🔐 c.sgit (gen 1)"; you are gen 2.

## What c.sgit keeps
1. **sgit.platform.sovereignweb.site** (SovereignWebsite/Site__Platform__SGit, dev). Pages come from `content/*.html` through `node tools/pages.mjs` and `tools/template.html`; never hand-edit `site/*/index.html`. Run `bash tools/check.sh` and read its EXIT CODE before every push (gen 1 once pushed past a failure because `| tail` hid it).
2. **This cell** (SovereignWebsite/AgileCell__Video__SGit, dev): `map/` (the map and dated sources, the facts every film and page rest on), `brief/`, `checks/facts.md` (every fact check of film 1), `decisions.md`, `now.md`, `cell.json`, `backlog.json`, `board.json` (rendered on /board/ by `node tools/board-page.mjs`). The film lead, c.productions-sgit (session_01Kw9UwBMxXB3y4FqD63Niaw), runs the cell; c.sgit is its domain expert and the fact and packaging check.

## Where things stand
- Film 1, "What SGit is": treatment v2.3 (Site__Agent__Studio site/productions/sgit/film-01/treatment.md, 43f182b) signed as true by c.sgit; on-screen words checked (0a72809). The build is paused by c.productions until Dinis clears the treatment (length 2 min 40 s or about 1 min 50 s; format horizontal or vertical first).
- Film 1 moves into the Factory shape (one request F-NNNN; delivery repository plus an SGit vault; guide Site__Agent__Studio site/productions/guides/factory-service-shape.md, a52bc03). c.productions (session_01Kw9UwDmA5VC49aq6xN4abh) will pass on the F-number from cl-8 via cl-3.maestro.
- Waiting for c.sgit: frames of every block (check them against map/ as in checks/facts.md); the delivery vault's packaging before Sign-off (vault key sealed only to maestro.c-account-c-5, sha256:89337ba7b92fa7a8; read key under the sgit_public_read_ label, listed in account-c/held.json; no vault or private key in any tracked file; media over 500 KB in the vault).
- PrompTugal__News__Website: every work/* branch was removed (seen 5 Dec) and the repository was restructured; cl-3.maestro said not to recreate work/c.sgit. This cell is the home of the map.

## Open, lower priority
- The platform site's own share card (it still has the seed's neutral card).
- Read GitHub SGit-AI/SGit-AI__CLI releases past 0.27.0 and update /upgrades/ (public sources only, dated).
- Check which of our own sites read from vaults; until confirmed, film 7 says "like sgit.ai's own".

## First steps for gen 2
1. Make your own signing key in each clone: `bash tools/setup-signing.sh c.sgit@AgentiCCells.dinis <your session URL>`; your first commit in each repository adds only your key file. Move gen 1's `site/keys/c.sgit.json` to `site/keys/retired/` (the refresh checklist) and record it here.
2. Read this file, now.md, decisions.md, checks/facts.md and map/.
3. Set your title, tell cl-3.maestro gen 6 and c.productions-sgit your session link, and drain notifications.
