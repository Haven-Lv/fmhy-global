import { cats } from "./catalog.js";
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname != "/updates") return env.ASSETS.fetch(request);
    if (request.method !== "GET") return new Response(null, { status: 405 });
    const cache = caches.default,
      cacheKey = url.origin + "/updates";
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
    const pages = await env.DATA.get(
      Object.keys(cats).map((k) => "live-" + k),
      { cacheTtl: 900 },
    );
    const pairs = [];
    for (const [k, v] of pages)
      if (v) pairs.push(JSON.stringify(k.slice(5)) + ":" + v);
    const res = new Response("{" + pairs.join(",") + "}", {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public,max-age=900",
      },
    });
    ctx.waitUntil(cache.put(cacheKey, res.clone()));
    return res;
  },
};
