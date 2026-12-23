// Cloudflare Worker. Never import into Vite.
export default {
  async fetch(req, env) {
    const headers = {
      "Access-Control-Allow-Origin": env.ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "content-type",
      "Cache-Control": "no-store",
    };
    const reply = (status) =>
      Response.json({ ok: status === 200 }, { status, headers });
    if (!env.ORIGIN || req.headers.get("origin") !== env.ORIGIN)
      return reply(403);
    if (req.method === "OPTIONS") return new Response(null, { headers });
    if (
      req.method !== "POST" ||
      !req.headers.get("content-type")?.startsWith("application/json")
    )
      return reply(405);
    if (
      !env.LIMITER ||
      !env.BOT_TOKEN ||
      !env.CHAT_ID ||
      !env.RESEND_KEY ||
      !env.MAIL_FROM ||
      !env.MAIL_TO
    )
      return reply(503);
    if (
      !(
        await env.LIMITER.limit({
          key: req.headers.get("CF-Connecting-IP") || "anonymous",
        })
      ).success
    )
      return reply(429);
    try {
      if (!req.body || Number(req.headers.get("content-length")) > 8192)
        return reply(413);
      let data = "",
        size = 0,
        decoder = new TextDecoder();
      for await (const chunk of req.body) {
        size += chunk.length;
        if (size > 8192) return reply(413);
        data += decoder.decode(chunk, { stream: true });
      }
      const {
        name,
        phone,
        comment = "",
        context = "",
        website,
      } = JSON.parse(data + decoder.decode());
      if (
        website ||
        ![name, phone, comment, context].every((x) => typeof x === "string") ||
        !name.trim() ||
        name.length > 70 ||
        /[\r\n]/.test(name) ||
        !/^\+7 \([67]\d{2}\) \d{3}-\d{2}-\d{2}$/.test(phone) ||
        comment.length > 500 ||
        context.length > 600
      )
        return reply(400);
      const text = [name, phone, context, comment].join("\n");
      const post = (url, body, headers = {}) =>
        fetch(url, {
          method: "POST",
          redirect: "error",
          headers: { "Content-Type": "application/json", ...headers },
          body: JSON.stringify(body),
        });
      const [tg, mail] = await Promise.all([
        post("https://api.telegram.org/bot" + env.BOT_TOKEN + "/sendMessage", {
          chat_id: env.CHAT_ID,
          text,
          disable_web_page_preview: true,
        }),
        post(
          "https://api.resend.com/emails",
          {
            from: env.MAIL_FROM,
            to: [env.MAIL_TO],
            subject: "Website request",
            text,
          },
          { Authorization: "Bearer " + env.RESEND_KEY },
        ),
      ]);
      return reply(tg.ok && mail.ok ? 200 : 502);
    } catch {
      return reply(400);
    }
  },
};
