// Door II - The Toy Factory (25 Dec 2026): Lumi becomes a small chat app.
// Customised by zelucian: a Toy Factory system prompt on top of
// agent.config.json, a /history command that reports the turns in this
// session and the lines in data/log.jsonl, and a turn counter on every
// reply. Multi-turn history is kept in `messages` for the whole session
// and every user/assistant turn is appended to data/log.jsonl.
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import type OpenAI from "openai";
import { createClient, loadConfig, MODEL, systemMessage } from "./lib/client.js";
import { LOG_PATH, logTurn, readLog } from "./lib/log.js";

const config = loadConfig();
const client = createClient(config);

const TOY_FACTORY_PROMPT =
  "Door II, The Toy Factory: you are now a small chat app built by zelucian. " +
  "Keep answers short and warm, refer back to earlier turns in this " +
  "conversation when it helps, and remember that every turn is logged.";

const messages: OpenAI.ChatCompletionMessageParam[] = [
  { role: "system", content: systemMessage(config) + "\n\n" + TOY_FACTORY_PROMPT },
];

let turn = 0;

console.log("Lumi - The Toy Factory (Advent of 0G, Door II)");
console.log("You are talking to " + config.name + " on " + MODEL + ".");
console.log(
  "Every turn is saved to " + LOG_PATH + ". Type /history to check the log, /exit to stop.\n"
);

const rl = createInterface({ input: stdin, output: stdout });
rl.on("SIGINT", () => {
  rl.close();
  process.exit(0);
});

stdout.write("You: ");
for await (const line of rl) {
  const text = line.trim();
  if (!text) {
    stdout.write("You: ");
    continue;
  }
  if (text === "/exit" || text === "/quit") break;

  if (text === "/history") {
    logTurn("user", text);
    const total = readLog().length + 1; // +1 for the reply logged below
    const reply =
      "This session has " + turn + " answered turn(s) so far. " +
      LOG_PATH + " holds " + total + " logged turn(s) in total, " +
      "including this /history exchange.";
    messages.push({ role: "user", content: text });
    messages.push({ role: "assistant", content: reply });
    console.log(config.name + ": " + reply + "\n");
    logTurn("assistant", reply);
    stdout.write("You: ");
    continue;
  }

  turn += 1;
  messages.push({ role: "user", content: text });
  logTurn("user", text);

  stdout.write(config.name + " [turn " + turn + "]: ");
  let reply = "";
  try {
    const stream = await client.chat.completions.create({ model: MODEL, messages, stream: true });
    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content ?? "";
      reply += delta;
      stdout.write(delta);
    }
  } catch (err) {
    console.error("\n[error] " + (err as Error).message);
    process.exitCode = 1;
    break;
  }
  stdout.write("\n\n");

  messages.push({ role: "assistant", content: reply });
  logTurn("assistant", reply);
  stdout.write("You: ");
}

rl.close();
