// Telegram bot webhook: foydalanuvchi telefon raqamini tasdiqlaydi.
// Deploy: Supabase -> Edge Functions -> yangi funksiya "tg-verify" -> shu kodni qo'ying -> "Verify JWT" ni O'CHIRING.
// Secrets: BOT_TOKEN (BotFather bergan token), WEBHOOK_SECRET (o'zingiz o'ylab topgan uzun tasodifiy matn).
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const BOT = Deno.env.get("BOT_TOKEN")!;
const SECRET = Deno.env.get("WEBHOOK_SECRET")!;
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

async function say(chat: number, text: string, extra: Record<string, unknown> = {}) {
  await fetch(`https://api.telegram.org/bot${BOT}/sendMessage`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, ...extra }),
  });
}
const fresh = () => new Date(Date.now() - 15 * 60000).toISOString();

Deno.serve(async (req) => {
  if (req.headers.get("x-telegram-bot-api-secret-token") !== SECRET) return new Response("forbidden", { status: 401 });
  let u: any; try { u = await req.json(); } catch { return new Response("ok"); }
  const m = u.message; if (!m) return new Response("ok");
  const chat: number = m.chat.id;

  if (typeof m.text === "string" && m.text.startsWith("/start")) {
    const token = (m.text.split(" ")[1] || "").trim();
    const { data } = await sb.from("tg_verifs").select("token").eq("token", token).gt("created_at", fresh()).maybeSingle();
    if (!data) { await say(chat, "Havola eskirgan yoki noto'g'ri. Saytga qaytib, tasdiqlashni qaytadan boshlang."); return new Response("ok"); }
    await sb.from("tg_verifs").update({ tg_chat: chat }).eq("token", token);
    await say(chat, "Telefon raqamingizni tasdiqlash uchun pastdagi tugmani bosing.", {
      reply_markup: { keyboard: [[{ text: "📱 Raqamni yuborish", request_contact: true }]], resize_keyboard: true, one_time_keyboard: true },
    });
    return new Response("ok");
  }

  if (m.contact) {
    if (m.contact.user_id !== m.from.id) { await say(chat, "Faqat o'zingizning raqamingizni yuboring (tugma orqali)."); return new Response("ok"); }
    const { data } = await sb.from("tg_verifs").select("*").eq("tg_chat", chat).gt("created_at", fresh()).maybeSingle();
    if (!data) { await say(chat, "Avval saytdan tasdiqlashni boshlang."); return new Response("ok"); }
    const phone = "+" + String(m.contact.phone_number).replace(/\D/g, "");
    const r = await sb.from("profiles").update({ tg_phone: phone, tg_id: m.from.id, phone_verified: true }).eq("id", data.user_id);
    if (r.error) {
      await say(chat, "Bu raqam yoki Telegram boshqa akkauntga ulangan.", { reply_markup: { remove_keyboard: true } });
    } else {
      await sb.from("tg_verifs").delete().eq("token", data.token);
      await say(chat, "✅ Raqamingiz tasdiqlandi. Saytga qaytishingiz mumkin.", { reply_markup: { remove_keyboard: true } });
    }
  }
  return new Response("ok");
});
