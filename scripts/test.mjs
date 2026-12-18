import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { parse, cats } from "./catalog.js";
import {
  batches,
  complete,
  translate,
  reserve,
  assertSite,
  locales,
  loadLocales,
  applyLocales,
} from "../ci/core.mjs";
import { dispatch } from "../ci/dispatch.mjs";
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
test("six translations must be present and ordered", async () => {
  const values = ["你好", "こんにちは", "안녕", "Hola", "Bonjour", "Hallo"];
  assert(complete(values));
  assert(!complete(values.slice(0, 3)));
  assert.deepEqual(
    await translate(["hello"], async () => ({
      response: JSON.stringify([values]),
    })),
    [values],
  );
  await assert.rejects(
    translate(["hello"], async () => ({ response: '[["oops"]]' })),
  );
  assert.equal(batches(Array(19).fill("a")).length, 3);
});
test("budget is pre-reserved across runs and rolls over in UTC", () => {
  let state = {};
  const time = Date.parse("2026-12-13T04:00Z");
  for (let i = 0; i < 13; i++) {
    reserve(state, 8, time);
    state = JSON.parse(JSON.stringify(state));
  }
  assert.equal(state.slots, 72);
  assert.equal(reserve(state, 1, time + 3600000), 0);
  assert.equal(reserve(state, 1, time + 86400000), 1);
  assert.throws(() => reserve(state, 1, time));
});
test("dispatch skips duplicates and leaves failures retryable", async (t) => {
  const data = new Map();
  const env = {
    GITHUB_TOKEN: "test",
    DATA: {
      get: async (k) => data.get(k),
      put: async (k, v) => data.set(k, v),
    },
  };
  let count = 0;
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    assert(url.endsWith("/fmhy-global/actions/workflows/sync.yml/dispatches"));
    assert.equal(JSON.parse(opts.body).ref, "main");
    return new Response(null, { status: ++count === 1 ? 403 : 204 });
  });
  await assert.rejects(dispatch(env, 0));
  await dispatch(env, 0);
  await dispatch(env, 0);
  assert.equal(count, 2);
});
test("six per-language locale overrides load and apply cleanly", () => {
  const loaded = loadLocales("locales");
  assert.deepEqual(Object.keys(loaded), locales);
  assert(!Object.hasOwn(loaded.zh, "Abortion Resources"));
  const dict = {
    Search: ["a", "b", "c", "d", "e", "f"],
    Keep: ["1", "2", "3", "4", "5", "6"],
  };
  applyLocales(dict, {
    zh: { Search: "搜索" },
    ja: {},
    ko: { Search: "검색" },
    es: {},
    fr: { Search: "Rechercher" },
    de: { Search: "Suche" },
  });
  assert.deepEqual(dict.Search, ["搜索", "b", "검색", "d", "Rechercher", "Suche"]);
  assert.deepEqual(dict.Keep, ["1", "2", "3", "4", "5", "6"]);
});
test(
  "build delivers translation inputs and only static assets",
  { skip: !process.env.CHECK_BUILD },
  () => {
    const input = JSON.parse(readFileSync("dist/input.json"));
    assert(input.texts.length > 12000);
    for (const key in cats) assert(input.pages[key] >= 50);
    assertSite("release");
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
    const githubIcons = home.match(/<a [^>]*aria-label="github"[^>]*>/gi) || [];
    assert(githubIcons.length > 0);
    for (const icon of githubIcons)
      assert(icon.includes('href="https://github.com/Haven-Lv/fmhy-global"'));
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
