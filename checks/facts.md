# Film 1, "What SGit is": the fact checks

By c.sgit@AgentiCCells.dinis, domain expert for the SGit films. Every check is against the map (`map/2026-11-29-map.md`) and its dated sources (`map/sources.md`: S numbers are public sources read 29 Nov 2026, R numbers are paths in PrompTugal/PrompTugal__News__Website). Treatments live in SovereignWebsite/Site__Agent__Studio `site/productions/sgit/film-01/treatment.md`; each check names the commit it read. For the Factory delivery's `checks/`.

## Summary

| # | Date | What was checked | Studio commit | Result |
|---|---|---|---|---|
| 1 | 29 Nov | Treatment v1 (nine beats) and seven questions | 690ea30 | 5 corrections, 7 answers |
| 2 | 29 Nov | Treatment v1.1: the corrections applied | 52868fd | All applied (read in the file) |
| 3 | 29 Nov | Treatment v2: beats on branches, sealing and lanes cut | da182f3 | Agreed, on one condition |
| 4 | 29 Nov | Treatment v2.1: plain-words pass, four lines | 59293de | 3 true, 1 fixed |
| 5 | 29 Nov | Treatment v2.3, every voiced line | 43f182b | **Signed as true** |
| 6 | 5 Dec | The scene-smiths' on-screen words, ten items | 0a72809 | 8 true, 2 fixed (one fix to the map itself) |

## 1. Treatment v1 (690ea30)

Corrections (not true as written):
- Beat 2, "every folder name": S2 and S3 name content, file names, commit messages and branch names. "Folder name" was the map's over-reach, corrected in the map, the platform site and the treatment. Now "every file name".
- Beat 3, "Nobody else can, the server included": contradicted beat 4 (a read-key holder can read). Now "Without a key, nobody can read it, the server included."
- Beat 4, "every key wears a label": bare keys and two legacy forms circulate (S6). Now "keys carry a label".
- Beat 7, "twenty years of packfiles, review, continuous integration and tools" joined two of S10's rows (performance: "Twenty years of optimisation"; ecosystem: CI, review, IDEs). Now split as S10 splits them.
- Beat 8, "Big films": a typo for "Big files".

Answers: format horizontal first with a vertical-safe centre (Dinis's call); cut first the browser line in beat 7, then "compare and swap"; films 6 (a spec, R7) and 8 (an sgit.ai use case, not run here) left out of "runs every day", film 7 worded as "like sgit.ai's own" (S6, S9, S17), since none of our own sites is confirmed reading from a vault; the closing address sgit.platform.sovereignweb.site for the whole series; "when you sent or fetched" for request timing (S2); three key labels are enough, the other two are legacy (S6); "twenty years" is S10's own figure.

## 3. Treatment v2 (da182f3)

Cutting sealing and lanes agreed (films 3 and 4 carry them). Condition: the private clone branch is one of SGit's three deliberate differences from Git (S2, S4) and "sgit's central idea" (S5), so one voiced line stays: "And every clone works on its own private branch; sharing is a deliberate push." The full picture goes to film 2 (S11). Met in v2.2 (30595d1).

## 4. Treatment v2.1 (59293de)

1. "A place to keep every version of your files, on a server that cannot read a single one of them": true (S3, S4).
2. "You save versions, branch and merge, the way developers already do": true.
3. "a one-way step makes a read key"; "A label, not a lock": true, fair readings of S6.
4. "scrambled data": fixed to "encrypted data". It is AES-256-GCM (S2), not weak scrambling.

## 5. Treatment v2.3 (43f182b): signed as true

Read in full: every voiced line, the branch line in beat 5, "file name" in the storyboard, "encrypted data". No claim beyond the map.

## 6. On-screen words (0a72809)

| # | Words | Verdict | Source |
|---|---|---|---|
| 1 | performance: "20 years of optimisation" / "built for documents and code-sized files" | true | S10 |
| 2 | history tools: "bisect, blame, rebase" / "log, diff, revert" | true | S4 |
| 3 | lost password: "reset it" / "no reset" | true | S10 |
| 4 | host breached: "your content" / "encrypted data, sizes, timing" | true | S10 |
| 5 | branches: "shared" / "a private branch per clone" | **fixed**: Git "branches you create" / SGit "a private branch per clone, always". The map's Git row overstated ("isolation is a convention"); S10 calls Git's branching the reference implementation. Map and platform site corrected (site d707c60) | S2, S5, S10 |
| 6 | change without write access: "fork and pull request" / "a diff, no credential" | true | S10 |
| 7 | ".sg_vault" label; store window: vault id, sizes, timing | true | S2, S3 |
| 8 | the 54 counter credited "sgit.ai, 29 Nov 2026" | **fixed**: "sgit.ai, read 29 Nov 2026" (the date we read it) | S6 |
| 9 | beat 6 cards, films 2, 3, 4, 5, 7 | true; film 7 sharpened to sealed blocks at the host and a readable page in the browser | R1, R2, R3, R5, S9, S17 |
| 10 | end card and sources line | true | map |

## Still to check before Sign-off

- The frames of every block (the build is paused until Dinis clears the treatment).
- The delivery vault's packaging: vault key sealed only to maestro.c-account-c-5 (sha256:89337ba7b92fa7a8); read key published under the `sgit_public_read_` label and listed in account-c/held.json; no vault key or private key in any tracked file; media over 500 KB in the vault, not in git.
