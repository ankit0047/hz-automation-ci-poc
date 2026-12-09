# hz-automation-ci-poc

**This is a disposable proof-of-concept, not Hero Zero code.** It exists only to verify, end to end and cheaply, two specific mechanics from the `automation-qa/PROPOSAL.md` design in the `herozero` project brain:

1. A GitHub Actions check that runs a scripted "scenario" test and gates a PR via branch protection.
2. Claude Code's `/ship` workflow driving a fix through that gate (push → PR → watch CI → fix real failures → repeat) without merging it itself.

## What's here

- `game.js` — a tiny stand-in "game server" function, `missionReward(...)`, with a deliberately planted bug: it scales a mission reward down based on how long the app was backgrounded past completion, instead of paying the full reward once the mission is done. This mirrors (in miniature, with invented code) the real background/resume timer-reconciliation concern in the actual proposal — it is not any real Hero Zero logic.
- `smoke.test.js` — a shallow baseline test (passes even with the bug in place), representing today's checklist-level QA depth.
- A ticket-scoped regression test (added on a fix branch, not in this baseline) that actually encodes the correct expected behavior and fails against the planted bug.
- `.github/workflows/ci.yml` — runs every `*.test.js` file on each PR and push to `main`.

## Flow being verified

1. Baseline `main` ships with the bug + only the shallow smoke test → CI green (bug slips through, matching today's real gap).
2. A "ticket" is opened: *mission reward is wrong when the app is backgrounded past completion*.
3. A fix branch adds a scenario test asserting the correct behavior, and fixes `game.js`.
4. That branch is pushed via `/ship`, opening a PR; GitHub Actions runs the new test; branch protection on `main` requires it to pass before merge.
5. Once green, the PR merges (via GitHub's auto-merge, not by `/ship` itself — `/ship` is designed to never merge a PR).

Safe to delete this repo once the flow is verified.
