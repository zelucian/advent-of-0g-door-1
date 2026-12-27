# Door IV — The Whispering Gallery (27 Dec 2026)

Advent of 0G, Door IV: start a fresh session with no history and ask about
what was saved on Doors I–III. The agent answers with your own words and
the date you said them.

## How it was done

- Model: `0gm-2.0` via `https://router-api.0g.ai/v1`, with the campaign
  header `X-0G-Source-Id: advent-of-0g` (see `src/lib/client.ts`).
- API key from the pc.0g.ai account claimed on advent.0g.ai, stored only
  as the `ZG_API_KEY` GitHub Actions secret — never in this repo.
- Workflow: `.github/workflows/door4.yml`, run
  https://github.com/zelucian/advent-of-0g-door-1/actions/runs/52046040146
  (success, 27 Dec 2026, after the Door III save).
- Each question was a separate fresh call (`npm run ask -- "..."`) carrying
  only the system prompt + one question, no conversation history, so the
  answers must come from 0GM-2.0 memory.
- Raw output committed by the workflow: `data/door4-answers.txt`.

## Questions and what it quoted back

### Q1: What was my Christmas wish? Quote my exact words and the date I said them.

> Your Christmas wish, in your exact words, was: "My Christmas wish is a
> calm, focused 2027: finish what I start, keep a small circle close, and
> build things that remember what matters."
>
> You said this on 2026-12-26 (December 26, 2026).

### Q2: What was the exact code phrase I gave you, and on what date did I give it? Quote it exactly.

> The exact code phrase you gave me was:
>
> "the library lamp is lit"
>
> You gave it to me on 2026-12-26.

### Q3: What name did I give my agent, and what did I ask it to remember? Quote my words and the date.

> You named your agent "Lumi" and asked it to remember the decisions and
> reasons behind your choices, as well as the exact words and dates you
> say them.
>
> Your exact words from 24 December 2026 were:
>
> "You are Lumi, my small lantern agent. Remember my decisions and the
> reasons behind them, and quote my exact words with the date when I ask
> later."
>
> You later repeated this instruction on 2026-12-26.

Memory Card: asked "What was my Christmas wish?" — it quoted back
"a calm, focused 2027" and the date 2026-12-26.
