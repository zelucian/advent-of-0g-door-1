# Advent of 0G - Door II: The Toy Factory (25 Dec 2026)

Agent: **Lumi** (by zelucian) on **0GM-2.0** (`0gm-2.0`), with the campaign
header `X-0G-Source-Id: advent-of-0g` on every call (see `src/lib/client.ts`).

## What changed in `src/chat.ts`

- **New system prompt:** a Toy Factory prompt layered on `agent.config.json` -
  Lumi is now a small chat app built by zelucian, answers short and warm, and
  refers back to earlier turns in the conversation.
- **New feature:** `/history` reports how many turns were answered in this
  session and how many turns `data/log.jsonl` holds in total. Every reply is
  also labelled with a turn counter (`Lumi [turn N]:`).
- **Multi-turn:** the whole conversation is kept in `messages` for the
  session, and every user/assistant turn is appended to `data/log.jsonl`.

## The conversation (25 Dec 2026)

Six messages were sent from this code in one session, followed by `/history`:

1. Door II greeting - zelucian introduces the Toy Factory chat app.
2. Lumi recalls the Door I Christmas wish: a calm, focused 2027.
3. Lumi suggests a tiny toy-factory idea: a Memory Toy Box that records one
   memory a day and plays it back.
4. Lumi turns it into a three-step build plan (record, recall, review).
5. Lumi is asked what the second message was.
6. Lumi summarises the conversation, including zelucian and the wish.
7. `/history` - 6 answered turns; the log holds 16 turns in total.

## Proof

- Workflow run (success, 35s):
  https://github.com/zelucian/advent-of-0g-door-1/actions/runs/51712231757
- `data/log.jsonl` grew from **2 lines** (Door I) to **16 lines**
  (6 user + 6 assistant turns, plus the `/history` exchange), timestamped
  2026-12-25T02:50Z.
- Run it yourself: `npm run chat`, then type `/history` or `/exit`.
  The workflow in `.github/workflows/door2.yml` runs the same conversation
  in CI and commits the log.

#Adventof0G @0G_labs
