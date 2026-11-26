# The Dog Reviews the Mailman

[![make.fun](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/dikadavidsatu/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/leaderboard)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/dikadavidsatu/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

One funny one-line review a dog gives the mailman, for the make.fun
competition **u-motasimfuad-the-dog-reviews-the-mailman-87608f85**
("The Dog Reviews the Mailman").

The entry:

> He knocks, I bark, he leaves the letters and runs like I charge rent in teeth. Five stars — best cardio I've ever scared out of a man.

The program holds the line as a const, validates it against the gate
(1–200 characters counted per code point, one line, not only whitespace,
no leading/trailing whitespace, valid UTF-8), then writes it to
`entry.txt` inside `MAKEFUN_OUTPUT_DIR` (or `/output`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node.js 22+. No dependencies.
