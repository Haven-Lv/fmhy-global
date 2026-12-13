import { setTimeout as sleep } from "node:timers/promises";
const origin = "https://fmhy-global.pages.dev";
for (let i = 0; i < 12; i++) {
  try {
    const v = await (
      await fetch(origin + "/version.json?run=" + Date.now(), {
        signal: AbortSignal.timeout(10000),
      })
    ).json();
    if (
      v.code === process.env.GITHUB_SHA &&
      v.upstream === process.env.UPSTREAM_SHA
    ) {
      const html = await (
        await fetch(origin + "/", { signal: AbortSignal.timeout(10000) })
      ).text();
      if (html.includes('value="de"') && html.includes('id="fmhy-language"')) {
        console.log(origin, v);
        process.exit(0);
      }
    }
  } catch {}
  await sleep(10000);
}
throw Error("Deployment did not become visible");
