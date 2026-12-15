import {
  existsSync,
  readFileSync,
  writeFileSync,
  appendFileSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import {
  dayOf,
  model,
  assertSite,
  validateInputs,
  reserve,
  translate,
  batches,
  complete,
} from "./core.mjs";
const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const {
  CLOUDFLARE_API_TOKEN: token,
  CLOUDFLARE_ACCOUNT_ID: account,
  GITHUB_SHA: code,
  UPSTREAM_SHA: upstream,
} = process.env;
if (
  !/^[a-f0-9]{32}$/.test(account) ||
  !token ||
  ![code, upstream].every((x) => /^[0-9a-f]{40}$/.test(x))
)
  throw Error("Missing CI configuration");
const statePath = "../memory/state.json",
  dictPath = "../memory/dictionary.json";
const state = existsSync(statePath) ? read(statePath) : {};
const dict = Object.assign(Object.create(null), read(dictPath));
const input = read("../site/input.json");
const site = "../site/release";
assertSite(site);
validateInputs(input, state.pages);
if (!Object.values(dict).every(complete))
  throw Error("Invalid translation memory");
const git = (...args) =>
  execFileSync("git", args, {
    cwd: "../memory",
    env: { ...process.env, CLOUDFLARE_API_TOKEN: "" },
    stdio: "inherit",
  });
const save = (msg, saveDict = false) => {
  if (saveDict) writeFileSync(dictPath, JSON.stringify(dict, null, 1) + "\n");
  writeFileSync(statePath, JSON.stringify(state, null, 2) + "\n");
  git("add", "dictionary.json", "state.json");
  git("commit", "--allow-empty", "-qm", msg);
  git("push", "origin", "HEAD:translations");
};
const startDay = dayOf(Date.now());
const missing = () => input.texts.filter((k) => !Object.hasOwn(dict, k));
const initial = missing().length;
let queue = batches(missing());
let failures = 0,
  attempts = 0,
  flags = 0;
const request = async (body) => {
  const r = await fetch(
    "https://api.cloudflare.com/client/v4/accounts/" +
      account +
      "/ai/run/" +
      model,
    {
      method: "POST",
      redirect: "error",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(80000),
    },
  );
  if (!r.ok)
    throw Object.assign(Error("Workers AI HTTP " + r.status), {
      status: r.status,
    });
  return (await r.json()).result;
};
while (queue.length && failures < 3 && dayOf(Date.now()) === startDay) {
  if (new Date().toISOString().slice(11, 16) >= "23:56") break;
  const count = reserve(state, queue.length, Date.now());
  if (!count) break;
  save("Reserve Workers AI budget for " + startDay);
  for (
    let i = 0;
    i < count && failures < 3 && dayOf(Date.now()) === startDay;
    i++
  ) {
    if (new Date().toISOString().slice(11, 16) >= "23:56") break;
    const group = queue.shift();
    try {
      attempts++;
      const result = await translate(group, request);
      group.forEach((w, i) => (dict[w] = result[i]));
      failures = 0;
    } catch (err) {
      flags++;
      failures++;
      console.log(
        "Deferred batch",
        err.status || "invalid response or timeout",
      );
      if ([401, 403, 429].includes(err.status)) {
        failures = 3;
        break;
      }
      if (group.length > 1)
        queue.push(...batches(group, Math.ceil(group.length / 2)));
    }
    await new Promise((resolve) => setTimeout(resolve, 1200));
  }
  save("Checkpoint translations", true);
}
const pending = missing().length;
const summary =
  [
    "## FMHY Global",
    "- Upstream `" + upstream + "`",
    "- Translated " + (initial - pending) + " / " + initial + " new strings",
    "- Pending " + pending,
    "- AI attempts " + attempts + ", failed batches " + flags,
    "- Reserved today " +
      (state.day === startDay ? state.slots * 100 : 0) +
      " / 7200 Neurons",
  ].join("\n") + "\n";
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
if (failures >= 3)
  throw Error("Workers AI unavailable, keeping previous deployment");
if (JSON.stringify(state.pages) !== JSON.stringify(input.pages)) {
  state.pages = input.pages;
  save("Track resource counts for removal checks");
}
const overrides = read("ui.json");
for (const [k, v] of Object.entries(overrides))
  if (dict[k]) dict[k] = [...v, ...dict[k].slice(3)];
for (const [k, zh] of Object.entries(read("zh.json")))
  if (dict[k]) dict[k][0] = zh;
for (const [k, v] of Object.entries(read("ui-europe.json")))
  if (dict[k]) dict[k] = [...dict[k].slice(0, 3), ...v];
writeFileSync(site + "/translations.json", JSON.stringify(dict));
writeFileSync(
  site + "/version.json",
  JSON.stringify({
    code,
    upstream,
    pending,
    day: startDay,
    translated: Object.keys(dict).length,
  }),
);
