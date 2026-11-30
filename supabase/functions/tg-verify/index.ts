// Telegram bot: (1) telefon raqamni tasdiqlash, (2) email'siz telefon raqam orqali kirish/ro'yxatdan o'tish.
// Deploy: Supabase -> Edge Functions -> "tg-verify" -> shu kodni qo'ying -> "Verify JWT" ni O'CHIRING.
// Secrets: BOT_TOKEN (BotFather tokeni), WEBHOOK_SECRET (o'zingiz o'ylab topgan uzun tasodifiy matn).
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const BOT = Deno.env.get("BOT_TOKEN")!;
const SECRET = Deno.env.get("WEBHOOK_SECRET")!;
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "authorization, apikey, content-type, x-client-info",
  "access-control-allow-methods": "POST, OPTIONS",
};
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "content-type": "application/json" } });
const fresh = () => new Date(Date.now() - 15 * 60000).toISOString();
const rnd = () => crypto.randomUUID().replace(/-/g, "");

async function say(chat: number, text: string, extra: Record<string, unknown> = {}) {
  await fetch(`https://api.telegram.org/bot${BOT}/sendMessage`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, ...extra }),
  });
}
const askContact = (chat: number) => say(chat, "Telefon raqamingizni tasdiqlash uchun pastdagi tugmani bosing.", {
  reply_markup: { keyboard: [[{ text: "📱 Raqamni yuborish", request_contact: true }]], resize_keyboard: true, one_time_keyboard: true },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

  // ---- Saytdan keladigan so'rovlar (telefon orqali kirish) ----
  if (req.headers.get("x-telegram-bot-api-secret-token") === null) {
    let b: any; try { b = await req.json(); } catch { return json({ error: "bad_request" }, 400); }
    if (b.action === "login_start") {
      await sb.from("tg_logins").delete().lt("created_at", new Date(Date.now() - 86400000).toISOString());
      const token = rnd();
      const r = await sb.from("tg_logins").insert({ token });
      if (r.error) return json({ error: "db" }, 500);
      return json({ token });
    }
    if (b.action === "login_poll" && typeof b.token === "string") {
      const { data } = await sb.from("tg_logins").select("*").eq("token", b.token).maybeSingle();
      if (!data) return json({ expired: true });
      if (!data.ready || !data.email) {
        if (new Date(data.created_at).toISOString() < fresh()) return json({ expired: true });
        return json({ ready: false });
      }
      const g = await sb.auth.admin.generateLink({ type: "magiclink", email: data.email });
      if (g.error || !g.data?.properties?.hashed_token) return json({ error: "link" }, 500);
      await sb.from("tg_logins").delete().eq("token", b.token);
      return json({ ready: true, token_hash: g.data.properties.hashed_token, created: !!data.created });
    }
    return json({ error: "bad_request" }, 400);
  }

  // ---- Telegram webhook ----
  if (req.headers.get("x-telegram-bot-api-secret-token") !== SECRET) return new Response("forbidden", { status: 401 });
  let u: any; try { u = await req.json(); } catch { return new Response("ok"); }
  const m = u.message; if (!m) return new Response("ok");
  const chat: number = m.chat.id;

  if (typeof m.text === "string" && m.text.startsWith("/start")) {
    const p = (m.text.split(" ")[1] || "").trim();
    if (p.startsWith("L")) {
      const t = p.slice(1);
      const { data } = await sb.from("tg_logins").select("token").eq("token", t).gt("created_at", fresh()).maybeSingle();
      if (!data) { await say(chat, "Havola eskirgan. Saytga qaytib, qaytadan boshlang."); return new Response("ok"); }
      await sb.from("tg_logins").update({ tg_chat: chat }).eq("token", t);
      await askContact(chat); return new Response("ok");
    }
    const { data } = await sb.from("tg_verifs").select("token").eq("token", p).gt("created_at", fresh()).maybeSingle();
    if (!data) { await say(chat, "Havola eskirgan yoki noto'g'ri. Saytga qaytib, qaytadan boshlang."); return new Response("ok"); }
    await sb.from("tg_verifs").update({ tg_chat: chat }).eq("token", p);
    await askContact(chat); return new Response("ok");
  }

  if (m.contact) {
    if (m.contact.user_id !== m.from.id) { await say(chat, "Faqat o'zingizning raqamingizni yuboring (tugma orqali)."); return new Response("ok"); }
    const phone = "+" + String(m.contact.phone_number).replace(/\D/g, "");
    const tgid: number = m.from.id;
    const done = { reply_markup: { remove_keyboard: true } };

    // Kirish (email'siz)
    const lg = await sb.from("tg_logins").select("*").eq("tg_chat", chat).eq("ready", false).gt("created_at", fresh()).maybeSingle();
    if (lg.data) {
      let prof = (await sb.from("profiles").select("id,email").eq("tg_id", tgid).maybeSingle()).data
        || (await sb.from("profiles").select("id,email").eq("tg_phone", phone).maybeSingle()).data;
      let created = false;
      if (!prof) {
        const email = `tg${tgid}@example.com`;
        const name = String(m.from.first_name || "Foydalanuvchi").slice(0, 40);
        const cu = await sb.auth.admin.createUser({ email, email_confirm: true, user_metadata: { name } });
        if (cu.error || !cu.data.user) { await say(chat, "Xatolik. Keyinroq urinib ko'ring.", done); return new Response("ok"); }
        const up = await sb.from("profiles").update({ tg_phone: phone, tg_id: tgid, phone_verified: true }).eq("id", cu.data.user.id);
        if (up.error) { await say(chat, "Bu raqam boshqa akkauntga ulangan.", done); return new Response("ok"); }
        prof = { id: cu.data.user.id, email }; created = true;
      }
      await sb.from("tg_logins").update({ email: prof.email, ready: true, created }).eq("token", lg.data.token);
      await say(chat, "✅ Tasdiqlandi. Saytga qaytsangiz, avtomatik kirasiz.", done);
      return new Response("ok");
    }

    // Mavjud akkauntga raqamni ulash
    const { data } = await sb.from("tg_verifs").select("*").eq("tg_chat", chat).gt("created_at", fresh()).maybeSingle();
    if (!data) { await say(chat, "Avval saytdan boshlang.", done); return new Response("ok"); }
    const r = await sb.from("profiles").update({ tg_phone: phone, tg_id: tgid, phone_verified: true }).eq("id", data.user_id);
    if (r.error) await say(chat, "Bu raqam yoki Telegram boshqa akkauntga ulangan.", done);
    else { await sb.from("tg_verifs").delete().eq("token", data.token); await say(chat, "✅ Raqamingiz tasdiqlandi. Saytga qaytishingiz mumkin.", done); }
  }
  return new Response("ok");
});
