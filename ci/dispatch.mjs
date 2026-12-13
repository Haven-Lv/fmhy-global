const repo = "Haven-Lv/fmhy-global";
export async function dispatch(env, scheduledTime) {
  const date = new Date(scheduledTime).toISOString().slice(0, 10);
  const key = "dispatch-" + date;
  if (!env.GITHUB_TOKEN) throw Error("Missing dispatch credential");
  if (await env.DATA.get(key)) return "already dispatched";
  const response = await fetch(
    "https://api.github.com/repos/" +
      repo +
      "/actions/workflows/sync.yml/dispatches",
    {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.GITHUB_TOKEN,
        "User-Agent": "fmhy-global-sync",
        "Content-Type": "application/json",
        Accept: "application/vnd.github+json",
      },
      body: JSON.stringify({ ref: "main", inputs: { force: false } }),
      redirect: "manual",
    },
  );
  if (!response.ok) throw Error("GitHub dispatch HTTP " + response.status);
  const result = {
    at: new Date().toISOString(),
    status: response.status,
    tokenExpires: response.headers.get(
      "github-authentication-token-expiration",
    ),
  };
  await env.DATA.put(key, JSON.stringify(result), { expirationTtl: 172800 });
  await env.DATA.put("last-dispatch", JSON.stringify(result));
  return "dispatched";
}
export default {
  async scheduled(event, env) {
    try {
      console.log(await dispatch(env, event.scheduledTime));
    } catch (e) {
      await env.DATA.put(
        "last-dispatch-error",
        JSON.stringify({
          at: new Date().toISOString(),
          error: e.message.slice(0, 90),
        }),
        { expirationTtl: 172800 },
      );
      throw e;
    }
  },
};
