import { cats } from "./catalog.js";
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/updates/")) {
      const key = url.pathname.slice("/updates/".length);
      if (request.method !== "GET" || !Object.hasOwn(cats, key))
        return new Response(null, { status: 404 });
      const hit = await caches.default.match(url.origin + url.pathname);
      if (hit) return hit;
      if (!(await env.DATA.get("live-" + key, { cacheTtl: 900 })))
        return new Response(null, { status: 404 });
      const source = await fetch("https://fmhy.net/" + key, {
        redirect: "manual",
      });
      if (source.status !== 200) return new Response(null, { status: 502 });
      const res = new Response(source.body, {
        headers: {
          "Content-Type": "text/plain;charset=UTF-8",
          "X-Content-Type-Options": "nosniff",
          "Cache-Control": "public,max-age=900",
        },
      });
      ctx.waitUntil(caches.default.put(url.origin + url.pathname, res.clone()));
      return res;
    }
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
