# Funniest I'm Not a Robot Proof Wins

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8) [![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/fulede9394/makefun-not-robot-proof/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8) [![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/fulede9394/makefun-not-robot-proof/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

Entry for the make.fun competition "Funniest I'm Not a Robot Proof Wins".

The entry is one sentence:

> My password is written on a sticky note stuck to the monitor, and I still typed it wrong twice while reading it aloud.

It is a human's proof of not being an AI agent: the password was already
written down in plain sight, and it still took two wrong attempts while
reading it aloud.

## How to run

```sh
node main.ts
```

This validates the sentence (one sentence, at most 25 words, at most 250
characters including the trailing newline) and writes it to
`/output/entry.txt`. If that path is not writable locally, it falls back to
`/tmp/batch86-not-robot-entry.txt`. Set `ENTRY_OUTPUT_PATH` to override the
output location. The output is deterministic.
