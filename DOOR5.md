# Door V — The Workbench (28 Dec 2026)

Advent of 0G, Door V: give your coding agent memory with 0gm-memory,
save past sessions, and ask it about an earlier decision.

Agent: **Claude Code**, wired through the project `.mcp.json` in this repo
(`0gm-memory` MCP server, `serve` command). The API key comes only from the
`ZGM_MEMORY_KEY` environment variable / `ZG_API_KEY` GitHub Actions secret,
from the pc.0g.ai account claimed on advent.0g.ai — never in this repo.

## What was done

Run in GitHub Actions (`.github/workflows/door5.yml`):
https://github.com/zelucian/advent-of-0g-door-1/actions/runs/52209701536
(success, 28 Dec 2026). Raw output: `data/door5-answers.txt`.

1. **Install 0gm-memory** — `pipx install 0gm-memory`
   (installed package 0gm-memory 0.1.1).
2. **Save past sessions** — `0gm-memory save data/door5-session.jsonl`,
   a public transcript of this project's Door I–V decisions (12 records,
   ~636 estimated tokens). It is buffered locally, not yet in wallet
   memory: the server only saves calls above 65,536 tokens, so the buffer
   is sent at ~70,000 estimated tokens. `save exit: 0`.
3. **Ask about an old decision** —
   `0gm-memory ask "why did we decide to keep the API key only in a GitHub Actions secret and never in the repo?"`
   It quoted back the 26 Dec decision from the local buffer: the key lives
   only in the secret / environment variable, never committed to this
   public repo, because anyone could spend the compute credit if it
   leaked. `ask exit: 0` (memory read: 29 documents, $0.0054).
4. **Campaign-header call** — 0gm-memory does not send the campaign
   header, so also ran once today:
   `npm run ask -- "what did I save today?"` on 0gm-2.0 with
   `X-0G-Source-Id: advent-of-0g`. Lumi answered from the saved Door III
   notes. `npm ask exit: 0`.

Setup for your own machine:

```bash
uv tool install 0gm-memory
export ZGM_MEMORY_KEY=<your API key>
claude mcp add 0gm-memory -e ZGM_MEMORY_KEY=$ZGM_MEMORY_KEY -- 0gm-memory serve
0gm-memory save data/door5-session.jsonl
0gm-memory ask "why did we decide to keep the API key only in a GitHub Actions secret and never in the repo?"
npm run ask -- "what did I save today?"
```

#Adventof0G @0G_labs
