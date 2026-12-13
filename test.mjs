import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { parse, words, cats } from "./catalog.js";
import { tick, translate } from "./sync.mjs";
test("only linked entries, grouped and starred", () => {
  const rows = parse(
    "# ► Section\n* ⭐ **[Example](https://example.com/)** - Resource / [More](https://example.org/)\n* [Ignore](javascript:alert())",
    "ai",
  );
  assert.deepEqual(rows, [
    [
      "Section",
      [
        ["Example", "https://example.com/"],
        ["More", "https://example.org/"],
      ],
      "Resource",
      1,
    ],
  ]);
});
test("malformed translation rejected", async () => {
  await assert.rejects(
    translate({ run: async () => ({ response: '[["only"]]' }) }, ["word"]),
  );
});
test("no duplicate charge, checkpoint errors, resume then publish", async (t) => {
  const day = "2026-12-13",
    time = Date.parse(day + "T00:10Z");
  const store = new Map([["head-" + day, "a".repeat(40)]]);
  let runs = 0,
    bad = true;
  const page = {
    rev: "old",
    rows: [["a", [], "b", 0]],
    dict: { [cats.ai]: ["a", "b", "c"] },
  };
  store.set("page-ai", JSON.stringify(page));
  const env = {
    DATA: {
      get: async (k, type) =>
        type === "json" ? JSON.parse(store.get(k) || "null") : store.get(k),
      put: async (k, v) => store.set(k, v),
    },
    AI: {
      run: async (m, opts) => {
        runs++;
        assert.equal(opts.max_completion_tokens, 2100);
        return {
          choices: [
            { message: { content: bad ? "invalid" : '[["学","学","학"]]' } },
          ],
        };
      },
    },
  };
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("* [Source](https://example.org/) - Learn"),
  );
  await tick(time, env);
  assert(!store.has("live-ai"));
  await tick(time, env);
  assert.equal(runs, 1);
  bad = false;
  await tick(time + 22 * 1200000, env);
  assert.equal(runs, 2);
  assert.equal(JSON.parse(store.get("live-ai")).dict.Learn[0], "学");
  await tick(time + 44 * 1200000, env);
  assert.equal(runs, 2);
  store.set("head-" + day, "b".repeat(40));
  globalThis.fetch.mock.mockImplementation(async () => new Response("empty"));
  await assert.rejects(tick(time, env), /removal/);
  assert.equal(JSON.parse(store.get("live-ai")).dict.Learn[0], "学");
});
test(
  "snapshot contains valid links and translations",
  { skip: !process.env.CHECK_BUILD },
  () => {
    const data = JSON.parse(readFileSync("dist/index.json"));
    for (const key in cats) {
      const { rows, dict } = data[key];
      assert(rows.length >= 50);
      for (const [, links] of rows)
        for (const [n, u] of links) {
          assert(n && /^https?:$/.test(new URL(u).protocol));
        }
      for (const word of words(key, rows))
        assert(dict[word]?.length === 3, word);
    }
  },
);

test(
  "FMHY layout, credit and translation selector",
  { skip: !process.env.CHECK_BUILD },
  () => {
    const html = (path) => readFileSync("release/" + path + ".html", "utf8");
    const home = html("index");
    assert.match(home, /class="VPHero /);
    assert.equal((home.match(/\bVPFeature\b/g) || []).length, 13);
    assert(home.includes('href="https://github.com/fmhy/edit"'));
    assert(home.includes('href="https://github.com/Haven-Lv/fmhy-global"'));
    for (const page of ["index", "beginners-guide", ...Object.keys(cats)]) {
      const source = html(page);
      assert(
        !source.includes("◄◄ Back to Wiki Index"),
        page + " contains a Reddit-only header",
      );
      assert.equal(source.split('id="fmhy-language"').length, 2, page);
      assert(source.includes('src="/language.js"'));
      if (page !== "index")
        assert(source.includes("VPSidebar") && source.includes("VPDocAside"));
      const upstream = readFileSync(
        "../upstream/docs/.vitepress/dist/" + page + ".html",
        "utf8",
      );
      const hrefs = (t) =>
        [...t.matchAll(/<a [^>]*?href="([^"]+)"/g)].map((m) => m[1]);
      assert.deepEqual(hrefs(source), hrefs(upstream), page);
    }
  },
);
