// Telegram Mini App avtomatik kirish + telefon raqamini saqlash.
// Secrets: BOT_TOKEN, WEBHOOK_SECRET (ixtiyoriy so'z). SUPABASE_URL va SERVICE_ROLE_KEY avtomatik beriladi.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const BOT = Deno.env.get("BOT_TOKEN") ?? "";
const WH = Deno.env.get("WEBHOOK_SECRET") ?? "";
const adm = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Content-Type": "application/json" };
const J = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: CORS });
const enc = new TextEncoder();

async function hmac(key: ArrayBuffer | Uint8Array, msg: string): Promise<ArrayBuffer> {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return crypto.subtle.sign("HMAC", k, enc.encode(msg));
}
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");

async function verify(initData: string) {
  const p = new URLSearchParams(initData);
  const hash = p.get("hash"); if (!hash) return null;
  p.delete("hash");
  const dcs = [...p.entries()].map(([k, v]) => `${k}=${v}`).sort().join("\n");
  const secret = await hmac(enc.encode("WebAppData"), BOT);
  if (hex(await hmac(secret, dcs)) !== hash) return null;
  const age = Date.now() / 1000 - Number(p.get("auth_date") || 0);
  if (age > 86400) return null;
  try { return JSON.parse(p.get("user") || "null"); } catch { return null; }
}

async function tgSend(chat: number, text: string) {
  await fetch(`https://api.telegram.org/bot${BOT}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, reply_markup: { remove_keyboard: true } }) }).catch(() => {});
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let body: any = {};
  try { body = await req.json(); } catch { return J({ error: "bad" }, 400); }

  // --- Telegram bot webhook: foydalanuvchi telefon raqamini ulashganda ---
  if (body.update_id !== undefined) {
    if (!WH || req.headers.get("x-telegram-bot-api-secret-token") !== WH) return J({ error: "forbidden" }, 403);
    const m = body.message;
    if (m?.contact && m.from && m.contact.user_id === m.from.id) {
      const phone = String(m.contact.phone_number).replace(/[^\d+]/g, "");
      await adm.from("profiles").update({ tg_phone: phone.startsWith("+") ? phone : "+" + phone }).eq("tg_id", m.from.id);
      await tgSend(m.chat.id, "✅ Raqamingiz saqlandi. Rahmat!");
    }
    return J({ ok: true });
  }

  if (!BOT) return J({ error: "BOT_TOKEN yo'q" }, 500);
  const u = await verify(String(body.initData || ""));
  if (!u?.id) return J({ error: "initData noto'g'ri" }, 401);
  const tgId = Number(u.id);
  const name = [u.first_name, u.last_name].filter(Boolean).join(" ") || u.username || "Telegram";

  // --- Mavjud email akkauntni Telegramga ulash ---
  if (body.link) {
    const jwt = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: ud } = await adm.auth.getUser(jwt);
    if (!ud?.user) return J({ error: "kirish kerak" }, 401);
    await adm.from("tg_links").delete().eq("user_id", ud.user.id);
    await adm.from("tg_links").upsert({ tg_id: tgId, user_id: ud.user.id });
    await adm.from("profiles").update({ tg_id: tgId }).eq("id", ud.user.id);
    return J({ ok: true });
  }

  // --- Kirish: ulangan akkaunt yoki yangi Telegram akkaunt ---
  let uid: string | null = null, email = "";
  const { data: lk } = await adm.from("tg_links").select("user_id").eq("tg_id", tgId).maybeSingle();
  if (lk) {
    uid = lk.user_id;
    const { data: g } = await adm.auth.admin.getUserById(uid!);
    email = g?.user?.email || "";
  }
  if (!email) {
    email = `tg${tgId}@telegram.oxygen`;
    const { data: c } = await adm.auth.admin.createUser({ email, email_confirm: true, user_metadata: { name, tg_username: u.username || null } });
    uid = c?.user?.id || uid;
  }
  const { data: lnk, error: le } = await adm.auth.admin.generateLink({ type: "magiclink", email });
  if (le || !lnk?.properties?.hashed_token) return J({ error: le?.message || "link yaratilmadi" }, 500);
  uid = uid || lnk.user?.id || null;
  if (uid) {
    await adm.from("tg_links").upsert({ tg_id: tgId, user_id: uid });
    await adm.from("profiles").update({ tg_id: tgId }).eq("id", uid);
    await adm.from("profiles").update({ name }).eq("id", uid).or("name.is.null,name.eq.");
  }
  return J({ token_hash: lnk.properties.hashed_token });
});
