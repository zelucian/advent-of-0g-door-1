# Door VI — The Reindeer Stables (29 Dec 2026)

Where helpers learn to fetch: gave my agent Lumi (0GM-2.0) its first
tools and made it fetch with a tool I wrote myself.

## What I did

1. **Tried the example tool** — `npm run tool` with the starter kit's
   `add_to_gift_list`:
   - "Add a wooden train for Emma to the gift list."
     → `add_to_gift_list({"person":"Emma","gift":"wooden train"})`
   - "Add a scarf for my sister to the gift list."
     → `add_to_gift_list({"person":"sister","gift":"scarf"})`
2. **Wrote my own tool** — `check_gift_list` in
   [`src/tool.ts`](src/tool.ts): fetches the current gift list back from
   `data/gifts.json`, optionally filtered to one person, and returns it
   as JSON for the model to answer from real data instead of memory.
3. **Made it fetch** — asked questions that forced a tool call:
   - "What is on my gift list right now? Fetch it with your
     check_gift_list tool and tell me every entry."
     → `check_gift_list({"person":""})` returned both entries, Lumi
     listed Emma's wooden train and my sister's scarf.
   - "What gift did I plan for Emma? Check the gift list with your
     tool before answering."
     → `check_gift_list({"person":"Emma"})` → "You planned to get Emma
     a wooden train."

## Proof

- Full transcript with every `[tool]` call and result:
  [`data/door6-answers.txt`](data/door6-answers.txt)
- The gift list the tools wrote and fetched:
  [`data/gifts.json`](data/gifts.json)
- Tool definitions + the function-calling loop: [`src/tool.ts`](src/tool.ts)
- Run: GitHub Actions
  https://github.com/zelucian/advent-of-0g-door-1/actions/runs/52433075189
  (model `0gm-2.0`, campaign headers `X-0G-Source-Id` +
  `X-0G-Campaign: advent-of-0g`, API key from the pc.0g.ai account
  used to claim, kept only in the repo secret)
