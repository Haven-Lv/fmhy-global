import { appendFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const sha = execFileSync(
  "git",
  ["ls-remote", "https://github.com/fmhy/edit.git", "refs/heads/main"],
  { encoding: "utf8" },
).split(/\s/)[0];
if (!/^[a-f0-9]{40}$/.test(sha)) throw Error("Invalid upstream revision");
let previous = {};
try {
  const response = await fetch(
    "https://fmhy-global.pages.dev/version.json?check=" + Date.now(),
    { signal: AbortSignal.timeout(12000), redirect: "error" },
  );
  if (response.ok) previous = await response.json();
} catch {
  console.log("No current version metadata; rebuilding");
}
const needed =
  process.env.FORCE === "true" ||
  previous.upstream !== sha ||
  previous.code !== process.env.GITHUB_SHA ||
  (previous.pending > 0 &&
    previous.day !== new Date().toISOString().slice(0, 10));
console.log(needed ? "Building" : "Already deployed", sha);
if (process.env.GITHUB_OUTPUT)
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    "needed=" + needed + "\nupstream=" + sha + "\n",
  );
