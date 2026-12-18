import { setTimeout as sleep } from "node:timers/promises";
import { siteHost } from "./core.mjs";
const origin = siteHost;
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
      const [html, zhHtml, sitemap] = await Promise.all([
        fetch(origin + "/", { signal: AbortSignal.timeout(10000) }).then((r) =>
          r.text(),
        ),
        fetch(origin + "/zh/", { signal: AbortSignal.timeout(10000) }).then(
          (r) => r.text(),
        ),
        fetch(origin + "/sitemap.xml", {
          signal: AbortSignal.timeout(10000),
        }).then((r) => r.text()),
      ]);
      if (
        html.includes('value="de"') &&
        html.includes('id="fmhy-language"') &&
        zhHtml.includes('lang="zh-Hans"') &&
        sitemap.includes('hreflang="zh-Hans"')
      ) {
        console.log(origin, v);
        process.exit(0);
      }
    }
  } catch {}
  await sleep(10000);
}
throw Error("Deployment did not become visible");
