/* SAVDO byOXYGEN: static site + Supabase backend. All permissions are enforced by database rules (sql/setup.sql). */
(function(){
"use strict";
var SB_URL = "https://gbofvbpmbzjwhffqkwbc.supabase.co";
var SB_KEY = "sb_publishable_fyUjO56CJqoQfrPnymXskA_-ZhKSiDK";
var sb = window.supabase.createClient(SB_URL, SB_KEY);
window.OX = {sb:sb,SB_URL:SB_URL,SB_KEY:SB_KEY,me:function(){ return ME; },sess:function(){ return SESS; },staff:function(){ return isStaff(); },sale:function(){ return isSale(); }};
window.addEventListener("unhandledrejection",function(e){ try{ e.preventDefault(); }catch(x){} });

/* ---------- i18n ---------- */
var D = {
uz:{nav_mysell:"AKKAUNTIMNI SOTISH",rules_t:"Qoidalar",rules_ok:"Qoidalarni o'qidim va roziman",rules_go:"Davom etish",rules_need:"Avval qoidalarga rozilik belgisini qo'ying.",mn_rules:"Qoidalar",ph_min:"Kamida 5 ta skrinshot yoki video qo'shing",nav_pp:"PP savdo",mn_set:"Sozlamalar",pp_t:"PP savdo",pp_d:"Mashhurlik (PP) sotib olish xizmati. Hammasi bitta ishonchli admin orqali.",pp_ct:"PP adminga murojaat",pp_ct_d:"Savol yoki muammo bo'lsa, PP adminga yozing.",pp_msg:"Adminga xabar yuborish (sayt chati)",pp_sell_t:"PP sotmoqchimisiz?",pp_sell_d:"Quyidagi ikki aloqadan birini tanlang va o'zingiz bog'laning.",pp_unit:"mashhurlik (PP)",pp_empty:"Hozircha PP yo'q.",pp_g_t:"To'lov qo'llanmasi",pp_g1:"Keyingi oynada chiqadigan kartaga to'lovni amalga oshiring.",pp_g2:"To'lov chekini (skrinshot) PP adminga yuborish SHART. Chek bo'lmasa PP berilmaydi.",pp_g3:"To'lovdan KEYIN adminning lichkasi va saytdagi chati beriladi.",pp_read:"O'qidim",pp_pay_t:"To'lov summasi",pp_paid:"To'lovni amalga oshirdim",pp_done_t:"Endi chekni adminga yuboring",pp_done_d:"Chekni (skrinshot) saytdagi chat yoki Telegram orqali yuboring. Admin tekshirib, PP ni topshiradi.",pp_nocard:"Admin hali to'lov kartasini kiritmagan. Keyinroq urinib ko'ring.",pp_adm_t:"PP savdo boshqaruvi",pp_cards_t:"To'lov kartalari",pp_vis:"Visa karta raqami",pp_bin:"Binance Pay ID / USDT manzil",pp_uzs:"UZS milliy karta raqami",pp_holder:"Karta egasi (ixtiyoriy)",pp_save:"Kartalarni saqlash",pp_add_t:"Yangi PP qo'shish",pp_add:"Qo'shish",pp_img:"Rasm",pp_name:"Nomi",pp_amt:"Qancha mashhurlik beriladi",pp_price:"Narxi, so'm",pp_up:"Tepaga",pp_need_img:"Rasm tanlang.",pp_order:"PP buyurtma",pp_admin_n:"PP savdo admini",vid_l:"Akkaunt videosi (ixtiyoriy, 1 GB gacha)",vid_1g:"Video 1 GB dan oshmasin.",vid_up:"Yuklanmoqda",vid_lim:"Video juda katta: Supabase tarifi ruxsat bermadi. Egaga murojaat qiling.",more:"Yana ko'rsatish",remind:"Hisobga kirsangiz xarid, sotuv va chatdan foydalana olasiz. Hozircha saytni erkin ko'rishingiz mumkin.",mn_edit:"Profilni tahrirlash",mn_sell:"Akkauntni sotish",supercar:"Supercar",fsc:"Supercar soni",gate_t:"Xush kelibsiz",gate_s:"Davom etish uchun hisobingizga kiring",or:"yoki",prov_off:"Bu usul hozircha ulanmagan. E-pochta bilan kiring.",del:"O'chirish",del_q:"E'lon o'chirilsinmi?",att:"Rasm yoki video",vid_big:"Video 30 MB dan oshmasin.",nomsg:"Hali xabar yo'q",nav_profile:"Profil",prof_t:"Profil",prof_name:"Ism",prof_nick:"Nikneym (lotin harf, raqam, _)",prof_pfp:"Rasm (PFP) tanlash",prof_rm:"Rasmni olib tashlash",prof_save:"Saqlash",prof_pw:"Parolni o'zgartirish",prof_newpw:"Yangi parol",nick_taken:"Bu nikneym band.",nick_fmt:"Nik 3-24 belgi: lotin harf, raqam yoki _.",saved:"Saqlandi",saved_btn:"Saqlash",forgot:"Parolni unutdim",reset_t:"Parolni tiklash",reset_msg:"Kod yuborildi:",reset_go:"Parolni yangilash",reset_ok:"Parol yangilandi",reset_link:"Xatdagi kodni kiriting yoki xatdagi havolani bosing.",chek_req:"DIQQAT: to'lov chekini (skrinshot) Telegramda egamizga yuborish MAJBURIY. Chek yuborilmasa, to'lov tasdiqlanmaydi va akkaunt berilmaydi.",chek_chk:"Chekni Telegramda yubordim",chek_need:"Avval chekni yuboring va belgini qo'ying.",exists:"Bu e-pochta oldin ro'yxatdan o'tgan. Kirish bo'limidan kiring.",otp_t:"E-pochtani tasdiqlash",otp_msg:"6 xonali kod yuborildi:",otp_ph:"Tasdiqlash kodi",otp_go:"Tasdiqlash",otp_resend:"Kodni qayta yuborish",otp_bad:"Kod noto'g'ri yoki eskirgan.",otp_sent:"Kod qayta yuborildi.",pw2:"Parolni qayta kiriting",pw_mis:"Parollar mos kelmadi.",chek:"To'lov chekini (skrinshot) egamizga Telegramda yuboring:",chek_btn:"Chekni Telegramga yuborish",tr1:"Pul platformada saqlanadi",tr2:"QR orqali topshirish",tr3:"10 kunlik to'lovlar",tr4:"Tekshirilgan sotuvchilar",nav_market:"Bozor",nav_deals:"Bitimlarim",nav_sell:"Sotuvchi kabineti",nav_chat:"Chat",nav_partner:"Hamkor bo'lish",nav_rent:"Ijara akkauntlar",nav_top:"TOP SOTUVCHILAR",nav_garant:"GARANDLAR",nav_uc:"UC xizmati",nav_about:"Biz haqimizda",nav_admin:"Admin paneli",
 login:"Kirish",logout:"Chiqish",signup:"Ro'yxatdan o'tish",email:"E-pochta",password:"Parol (kamida 6 belgi)",name:"Ism",
 soc_report:"Report, takliflar, hamkorlik",soc_chan:"Rasmiy kanal",soc_ig:"Instagram: tez orada",
 h1:"PUBG akkauntlar, tekshirilgan sotuvchilardan",lead:"SAVDO byOXYGEN: PUBG Mobile akkauntlarini xavfsiz sotib olish va sotish uchun ishonchli bozor. To'liq to'lang yoki narxni 10 kunlik to'lovlarga bo'ling. Pul platformada turadi, akkaunt QR kod orqali beriladi.",
 search:"Qidirish",fprice:"Narx, so'mgacha",sort:"Saralash",s_a:"Avval arzonlari",s_d:"Avval qimmatlari",s_l:"Level bo'yicha",empty:"Hozircha akkaunt yo'q. Yangi akkauntlar rasmiy Telegram kanalda e'lon qilinadi.",
 buy:"Sotib olish",lvl:"Level",skins:"Kolleksiya",mythic:"Mythic",full:"To'liq to'lov",inst:"Bo'lib to'lash",term:"Muddat",days:"kun",payn:"ta to'lov, har 10 kunda",total:"Jami",markup:"Ustama",
 verified:"Sotuvchi tekshirilgan",ask:"Sotuvchiga yozish",need_login:"Avval kiring yoki ro'yxatdan o'ting.",own:"Bu sizning e'loningiz.",
 pay_title:"To'lov",pay_card:"Shu kartaga to'lang",pay_note:"To'lovni o'tkazing, izohga bitim raqamini yozing, so'ng 'To'lov qildim' ni bosing. Administrator tasdiqlaydi.",pay_done:"To'lov qildim",copy:"Nusxalash",copied:"Nusxalandi",
 usdt:"USDT bilan to'lash",txid:"Tranzaksiya raqami (TXID)",usdt_send:"USDT yubordim",
 deals_t:"Mening bitimlarim",no_deals:"Hali bitim yo'q.",paid:"To'langan",next:"Keyingi to'lov",pending:"To'lov tekshiruvda",
 rule_t:"Bo'lib to'lash qoidasi",rule:"Muddatgacha to'liq to'lamasangiz, to'langan puldan ijara haqi ushlanadi: 0-10 kunda 15%, 11-30 kunda 25%, 31 kundan keyin 30%. Qolgani qaytariladi. To'lov kuni o'tgach 3 kun kutiladi.",
 gt:"Maqsadlarimiz",g1:"Xaridor puli platformada saqlanadi va akkaunt topshirilgandan keyingina sotuvchiga beriladi.",g2:"Barcha sotuvchi va hamkorlar tekshiriladi.",g3:"Ochiq qoidalar: ustama, ijara haqi va muddatlar oldindan ko'rsatiladi.",g4:"Shikoyat va nizolar tez ko'rib chiqiladi.",
 mt:"Marralarimiz",m1:"Birinchi 10 ta muvaffaqiyatli savdo",m2:"Rasmiy kanalda 1 000 obunachi",m3:"10 ta tekshirilgan hamkor (bloger va gamerlar)",m4:"UC xizmatini ishga tushirish",m5:"Arenda xizmatini ishga tushirish",m6:"Ko'proq til va davlatlarda ishlash",mnote:"Bu rejalar. Raqamlar maqsad, kafolat emas.",
 about_t:"Biz haqimizda",about:"SAVDO byOXYGEN: PUBG Mobile akkauntlarini xavfsiz sotib olish va sotish uchun ishonchli bozor. Rasmiy Telegram kanalimizda faqat yangiliklar, yangi akkauntlar va qoidalardagi o'zgarishlar e'lon qilinadi.",
 soon:"Tez orada",rent_t:"Akkaunt arendasi",rent_d:"Akkauntni soatlik yoki kunlik ijaraga olish: garov bilan, QR orqali kirish, parol berilmaydi. Xizmat tez orada ishga tushadi. Akkauntni ijaraga bermoqchi yoki shu xizmatda ishlamoqchi bo'lsangiz, egamizga yozing.",
 uc_t:"UC xizmati",uc_d:"PUBG Mobile UC sotib olish xizmati tez orada ishga tushadi. Narxlar va usullar rasmiy Telegram kanalimizda e'lon qilinadi.",
 chat_t:"Suhbatlar",support:"Administrator (yordam)",msg_ph:"Xabar yozing",send:"Yuborish",chat_warn:"Faqat shu yerda gaplashing. Parol, QR kod yoki kartani chatda yubormang. To'lov faqat saytdagi kartaga qilinadi.",
 sell_t:"Sotuvchi kabineti",kyc_t:"1. Shaxsni tasdiqlash",kyc_wait:"Hujjatlaringiz tekshirilmoqda. Shu vaqt ichida e'lon qoldirishingiz mumkin, u tasdiqlangach bozorga chiqadi.",kyc_ok:"Shaxsingiz tasdiqlangan.",
 fname:"Ism familiya",floc:"Joylashuv (viloyat, shahar, manzil)",fphone:"Telefon raqam (+998 XX XXX XX XX)",fpass:"Pasport rasmi",consent:"Akkauntni qaytarib olmasligimga roziman. Qaytarib olsam, xaridorning pulini qoplayman va qonun bo'yicha javob beraman.",send_kyc:"Tasdiqlashga yuborish",
 list_t:"2. Akkaunt e'loni",rank:"Rank",fskins:"Kolleksiya soni",fmythic:"Mythic soni",fp:"Narx, so'm (150 000 000 gacha)",fdesc:"Akkaunt haqida",photos:"Skrinshotlar (kamida 5 ta; video qo'ysangiz shart emas)",submit:"E'lonni yuborish",my_list:"Mening e'lonlarim",
 st_tekshiruvda:"tekshiruvda",st_sotuvda:"sotuvda",st_bitimda:"bitimda",st_sotilgan:"sotilgan",st_rad:"rad etildi",
 pt_t:"Hamkor bo'lish",pt_lead:"Blogerlar va gamerlar uchun. O'z kanalingiz (@nik) bilan akkaunt soting, savdodan qolgan foyda sizniki. Ariza yuborasiz, egamiz kanalingizdagi e'lonni va nikni tekshiradi, kirish to'lovidan keyin hamkor qilinasiz.",
 pt_nick:"Nikneym",pt_chan:"Kanal havolasi (https://...)",pt_bio:"Qisqa tavsif",pt_send:"Ariza yuborish",pt_wait:"Arizangiz ko'rib chiqilmoqda.",pt_code:"Kanalingizga arizangiz kodini e'lon qiling: {c}",pt_taken:"Bu nik band yoki juda o'xshash.",pt_is:"Siz tasdiqlangan hamkorsiz",
 pt_ver:"Tasdiqlangan hamkor",pt_open:"Kanalga o'tish",pt_msg:"Hamkorga yozish",pt_none:"Hozircha e'lon yo'q.",pt_nf:"Hamkor topilmadi.",
 ok:"Bajarildi",err:"Xatolik. Qayta urinib ko'ring.",banned:"Hisobingiz bloklangan.",close:"Yopish",rank_all:"Hammasi"},
en:{nav_mysell:"SELL MY ACCOUNT",rules_t:"Rules",rules_ok:"I have read and accept the rules",rules_go:"Continue",rules_need:"Tick the box to accept the rules first.",mn_rules:"Rules",ph_min:"Add at least 5 screenshots or a video",nav_pp:"PP trade",mn_set:"Settings",pp_t:"PP trade",pp_d:"Popularity (PP) purchase service, handled by one trusted admin.",pp_ct:"Contact the PP admin",pp_ct_d:"Questions or problems? Write to the PP admin.",pp_msg:"Message the admin (site chat)",pp_sell_t:"Want to sell PP?",pp_sell_d:"Pick one of the two contacts below and reach out yourself.",pp_unit:"popularity (PP)",pp_empty:"No PP yet.",pp_g_t:"Payment guide",pp_g1:"Pay to the card shown in the next window.",pp_g2:"Sending the receipt (screenshot) to the PP admin is REQUIRED. No receipt, no PP.",pp_g3:"The admin's DM and site chat are given AFTER payment.",pp_read:"I have read it",pp_pay_t:"Amount",pp_paid:"I have paid",pp_done_t:"Now send the receipt to the admin",pp_done_d:"Send the receipt (screenshot) via site chat or Telegram. The admin will check and deliver the PP.",pp_nocard:"The admin has not added payment cards yet. Try later.",pp_adm_t:"PP trade management",pp_cards_t:"Payment cards",pp_vis:"Visa card number",pp_bin:"Binance Pay ID / USDT address",pp_uzs:"UZS national card number",pp_holder:"Card holder (optional)",pp_save:"Save cards",pp_add_t:"Add new PP",pp_add:"Add",pp_img:"Image",pp_name:"Name",pp_amt:"Popularity amount",pp_price:"Price, UZS",pp_up:"To top",pp_need_img:"Choose an image.",pp_order:"PP order",pp_admin_n:"PP trade admin",vid_l:"Account video (optional, up to 1 GB)",vid_1g:"Video must be under 1 GB.",vid_up:"Uploading",vid_lim:"Video too large for the current Supabase plan. Contact the owner.",more:"Show more",remind:"Sign in to buy, sell and chat. For now you can browse freely.",mn_edit:"Edit profile",mn_sell:"Sell an account",supercar:"Supercars",fsc:"Number of supercars",gate_t:"Welcome",gate_s:"Sign in to continue",or:"or",prov_off:"This method is not connected yet. Use email.",del:"Delete",del_q:"Delete this listing?",att:"Photo or video",vid_big:"Video must be under 30 MB.",nomsg:"No messages yet",nav_profile:"Profile",prof_t:"Profile",prof_name:"Name",prof_nick:"Nickname (letters, digits, _)",prof_pfp:"Choose profile picture",prof_rm:"Remove picture",prof_save:"Save",prof_pw:"Change password",prof_newpw:"New password",nick_taken:"This nickname is taken.",nick_fmt:"3-24 characters: letters, digits or _.",saved:"Saved",saved_btn:"Save",forgot:"Forgot password",reset_t:"Reset password",reset_msg:"A code was sent to:",reset_go:"Update password",reset_ok:"Password updated",reset_link:"Enter the code from the email or click the link in the email.",chek_req:"ATTENTION: sending the payment receipt (screenshot) to the owner on Telegram is REQUIRED. Without it the payment will not be confirmed and the account will not be released.",chek_chk:"I sent the receipt on Telegram",chek_need:"Send the receipt first and tick the box.",exists:"This email is already registered. Please sign in.",otp_t:"Verify your email",otp_msg:"A 6-digit code was sent to:",otp_ph:"Verification code",otp_go:"Verify",otp_resend:"Resend code",otp_bad:"Wrong or expired code.",otp_sent:"Code resent.",pw2:"Repeat password",pw_mis:"Passwords do not match.",chek:"Send the payment receipt (screenshot) to the owner on Telegram:",chek_btn:"Send receipt on Telegram",tr1:"Money held by the platform",tr2:"QR handover",tr3:"10-day installments",tr4:"Verified sellers",nav_market:"Market",nav_deals:"My deals",nav_sell:"Seller area",nav_chat:"Chat",nav_partner:"Become a partner",nav_rent:"Rental accounts",nav_top:"TOP SOTUVCHILAR",nav_garant:"GARANDLAR",nav_uc:"UC service",nav_about:"About us",nav_admin:"Admin panel",
 login:"Sign in",logout:"Sign out",signup:"Sign up",email:"Email",password:"Password (min 6 chars)",name:"Name",
 soc_report:"Reports, offers, partnership",soc_chan:"Official channel",soc_ig:"Instagram: coming soon",
 h1:"PUBG accounts from verified sellers",lead:"SAVDO byOXYGEN is a trusted marketplace for buying and selling PUBG Mobile accounts safely. Pay in full or split the price into 10-day payments. Money stays on the platform, the account is handed over by QR code.",
 search:"Search",fprice:"Price up to, UZS",sort:"Sort by",s_a:"Cheapest first",s_d:"Most expensive first",s_l:"By level",empty:"No accounts yet. New accounts are announced on the official Telegram channel.",
 buy:"Buy",lvl:"Level",skins:"Collection",mythic:"Mythic",full:"Pay in full",inst:"Installments",term:"Term",days:"days",payn:"payments, every 10 days",total:"Total",markup:"Markup",
 verified:"Verified seller",ask:"Message the seller",need_login:"Please sign in or sign up first.",own:"This is your own listing.",
 pay_title:"Payment",pay_card:"Pay to this card",pay_note:"Send the payment, put the deal number in the comment, then press 'I have paid'. The administrator will confirm.",pay_done:"I have paid",copy:"Copy",copied:"Copied",
 usdt:"Pay with USDT",txid:"Transaction ID (TXID)",usdt_send:"I sent USDT",
 deals_t:"My deals",no_deals:"No deals yet.",paid:"Paid",next:"Next payment",pending:"Payment under review",
 rule_t:"Installment rule",rule:"If you do not pay in full by the deadline, a rental fee is kept from the paid amount: 15% for 0-10 days, 25% for 11-30 days, 30% after 31 days. The rest is refunded. After a missed due date we wait 3 days.",
 gt:"Our goals",g1:"Buyer money is held by the platform and released to the seller only after the account is handed over.",g2:"Every seller and partner is verified.",g3:"Clear rules: markup, rental fee and deadlines are shown up front.",g4:"Complaints and disputes are handled quickly.",
 mt:"Our milestones",m1:"First 10 successful sales",m2:"1,000 subscribers on the official channel",m3:"10 verified partners (streamers and gamers)",m4:"Launch the UC service",m5:"Launch the rental service",m6:"Work in more languages and countries",mnote:"These are plans. Numbers are targets, not guarantees.",
 about_t:"About us",about:"SAVDO byOXYGEN is a trusted marketplace for buying and selling PUBG Mobile accounts safely. Our official Telegram channel posts only news, new accounts and rule changes.",
 soon:"Coming soon",rent_t:"Account rental",rent_d:"Rent an account by the hour or day: with a deposit and QR login, no password shared. The service launches soon. To lend an account or work on this service, message the owner.",
 uc_t:"UC service",uc_d:"The PUBG Mobile UC purchase service launches soon. Prices and methods will be announced on our official Telegram channel.",
 chat_t:"Conversations",support:"Administrator (support)",msg_ph:"Type a message",send:"Send",chat_warn:"Talk only here. Never send passwords, QR codes or cards in chat. Pay only to the card shown on the site.",
 sell_t:"Seller area",kyc_t:"1. Verify your identity",kyc_wait:"Your documents are under review. You can submit a listing meanwhile; it goes live once approved.",kyc_ok:"Your identity is verified.",
 fname:"Full name",floc:"Location (region, city, address)",fphone:"Phone number (+998 XX XXX XX XX)",fpass:"Passport photo",consent:"I agree not to take the account back. If I do, I will refund the buyer and be legally liable.",send_kyc:"Submit for verification",
 list_t:"2. Account listing",rank:"Rank",fskins:"Collection size",fmythic:"Number of mythics",fp:"Price, UZS (up to 150,000,000)",fdesc:"About the account",photos:"Screenshots (at least 5; not required if you add a video)",submit:"Submit listing",my_list:"My listings",
 st_tekshiruvda:"under review",st_sotuvda:"on sale",st_bitimda:"in a deal",st_sotilgan:"sold",st_rad:"rejected",
 pt_t:"Become a partner",pt_lead:"For streamers and gamers. Sell accounts under your own channel (@nick) and keep the profit. Send an application; the owner checks your channel post and nick, and you become a partner after the entry fee.",
 pt_nick:"Nickname",pt_chan:"Channel link (https://...)",pt_bio:"Short bio",pt_send:"Send application",pt_wait:"Your application is under review.",pt_code:"Post your application code on your channel: {c}",pt_taken:"This nickname is taken or too similar.",pt_is:"You are a verified partner",
 pt_ver:"Verified partner",pt_open:"Open channel",pt_msg:"Message the partner",pt_none:"No listings yet.",pt_nf:"Partner not found.",
 ok:"Done",err:"Error. Please try again.",banned:"Your account is blocked.",close:"Close",rank_all:"All"},
ru:{nav_mysell:"ПРОДАТЬ АККАУНТ",rules_t:"Правила",rules_ok:"Я прочитал правила и согласен",rules_go:"Продолжить",rules_need:"Сначала отметьте согласие с правилами.",mn_rules:"Правила",ph_min:"Добавьте минимум 5 скриншотов или видео",nav_pp:"PP торговля",mn_set:"Настройки",pp_t:"PP торговля",pp_d:"Покупка популярности (PP) через одного доверенного админа.",pp_ct:"Связь с PP-админом",pp_ct_d:"Вопросы или проблемы? Напишите PP-админу.",pp_msg:"Написать админу (чат сайта)",pp_sell_t:"Хотите продавать PP?",pp_sell_d:"Выберите один из двух контактов ниже и свяжитесь сами.",pp_unit:"популярности (PP)",pp_empty:"Пока нет PP.",pp_g_t:"Инструкция по оплате",pp_g1:"Оплатите на карту, которая появится в следующем окне.",pp_g2:"Отправить чек (скриншот) PP-админу ОБЯЗАТЕЛЬНО. Без чека PP не выдаётся.",pp_g3:"Личка админа и чат на сайте выдаются ПОСЛЕ оплаты.",pp_read:"Прочитал",pp_pay_t:"Сумма",pp_paid:"Я оплатил",pp_done_t:"Теперь отправьте чек админу",pp_done_d:"Отправьте чек (скриншот) через чат сайта или Telegram. Админ проверит и передаст PP.",pp_nocard:"Админ ещё не добавил карты. Попробуйте позже.",pp_adm_t:"Управление PP",pp_cards_t:"Платёжные карты",pp_vis:"Номер карты Visa",pp_bin:"Binance Pay ID / адрес USDT",pp_uzs:"Номер нац. карты UZS",pp_holder:"Владелец карты (необязательно)",pp_save:"Сохранить карты",pp_add_t:"Добавить PP",pp_add:"Добавить",pp_img:"Фото",pp_name:"Название",pp_amt:"Сколько популярности",pp_price:"Цена, UZS",pp_up:"Наверх",pp_need_img:"Выберите фото.",pp_order:"Заказ PP",pp_admin_n:"PP админ",vid_l:"Видео аккаунта (необязательно, до 1 ГБ)",vid_1g:"Видео не больше 1 ГБ.",vid_up:"Загрузка",vid_lim:"Видео слишком большое для текущего тарифа Supabase. Свяжитесь с владельцем.",more:"Показать ещё",remind:"Войдите, чтобы покупать, продавать и писать в чат. Пока можно свободно смотреть сайт.",mn_edit:"Редактировать профиль",mn_sell:"Продать аккаунт",supercar:"Суперкары",fsc:"Количество суперкаров",gate_t:"Добро пожаловать",gate_s:"Войдите, чтобы продолжить",or:"или",prov_off:"Этот способ пока не подключён. Войдите по e-mail.",del:"Удалить",del_q:"Удалить объявление?",att:"Фото или видео",vid_big:"Видео не больше 30 МБ.",nomsg:"Сообщений пока нет",nav_profile:"Профиль",prof_t:"Профиль",prof_name:"Имя",prof_nick:"Ник (латиница, цифры, _)",prof_pfp:"Выбрать фото профиля",prof_rm:"Убрать фото",prof_save:"Сохранить",prof_pw:"Сменить пароль",prof_newpw:"Новый пароль",nick_taken:"Этот ник занят.",nick_fmt:"3-24 символа: латиница, цифры или _.",saved:"Сохранено",saved_btn:"Сохранить",forgot:"Забыли пароль",reset_t:"Восстановление пароля",reset_msg:"Код отправлен на:",reset_go:"Обновить пароль",reset_ok:"Пароль обновлён",reset_link:"Введите код из письма или перейдите по ссылке в письме.",chek_req:"ВНИМАНИЕ: отправить чек об оплате (скриншот) владельцу в Telegram ОБЯЗАТЕЛЬНО. Без чека оплата не подтверждается и аккаунт не выдаётся.",chek_chk:"Я отправил чек в Telegram",chek_need:"Сначала отправьте чек и поставьте галочку.",exists:"Этот e-mail уже зарегистрирован. Войдите.",otp_t:"Подтверждение e-mail",otp_msg:"6-значный код отправлен на:",otp_ph:"Код подтверждения",otp_go:"Подтвердить",otp_resend:"Отправить код ещё раз",otp_bad:"Неверный или просроченный код.",otp_sent:"Код отправлен повторно.",pw2:"Повторите пароль",pw_mis:"Пароли не совпадают.",chek:"Отправьте чек об оплате (скриншот) владельцу в Telegram:",chek_btn:"Отправить чек в Telegram",tr1:"Деньги хранятся на платформе",tr2:"Передача по QR",tr3:"Платежи каждые 10 дней",tr4:"Проверенные продавцы",nav_market:"Рынок",nav_deals:"Мои сделки",nav_sell:"Кабинет продавца",nav_chat:"Чат",nav_partner:"Стать партнёром",nav_rent:"Аренда аккаунтов",nav_top:"TOP SOTUVCHILAR",nav_garant:"GARANDLAR",nav_uc:"UC сервис",nav_about:"О нас",nav_admin:"Админ-панель",
 login:"Войти",logout:"Выйти",signup:"Регистрация",email:"E-mail",password:"Пароль (от 6 символов)",name:"Имя",
 soc_report:"Жалобы, предложения, партнёрство",soc_chan:"Официальный канал",soc_ig:"Instagram: скоро",
 h1:"Аккаунты PUBG от проверенных продавцов",lead:"SAVDO byOXYGEN: надёжная площадка для безопасной покупки и продажи аккаунтов PUBG Mobile. Платите сразу или делите цену на платежи каждые 10 дней. Деньги хранятся на платформе, аккаунт передаётся по QR.",
 search:"Поиск",fprice:"Цена до, UZS",sort:"Сортировка",s_a:"Сначала дешёвые",s_d:"Сначала дорогие",s_l:"По уровню",empty:"Аккаунтов пока нет. Новые публикуются в официальном Telegram-канале.",
 buy:"Купить",lvl:"Уровень",skins:"Коллекция",mythic:"Mythic",full:"Оплата сразу",inst:"Рассрочка",term:"Срок",days:"дней",payn:"платежей, каждые 10 дней",total:"Итого",markup:"Наценка",
 verified:"Проверенный продавец",ask:"Написать продавцу",need_login:"Сначала войдите или зарегистрируйтесь.",own:"Это ваше объявление.",
 pay_title:"Оплата",pay_card:"Оплата на эту карту",pay_note:"Переведите оплату, укажите номер сделки в комментарии и нажмите «Я оплатил». Администратор подтвердит.",pay_done:"Я оплатил",copy:"Копировать",copied:"Скопировано",
 usdt:"Оплата USDT",txid:"ID транзакции (TXID)",usdt_send:"Я отправил USDT",
 deals_t:"Мои сделки",no_deals:"Сделок пока нет.",paid:"Оплачено",next:"Следующий платёж",pending:"Платёж на проверке",
 rule_t:"Правило рассрочки",rule:"Если не оплатите полностью к сроку, из оплаченной суммы удерживается плата за аренду: 15% за 0-10 дней, 25% за 11-30 дней, 30% после 31 дня. Остаток возвращается.",
 gt:"Наши цели",g1:"Деньги покупателя хранятся на платформе и передаются продавцу только после передачи аккаунта.",g2:"Все продавцы и партнёры проходят проверку.",g3:"Открытые правила: наценка, плата за аренду и сроки видны заранее.",g4:"Жалобы и споры рассматриваются быстро.",
 mt:"Наши рубежи",m1:"Первые 10 успешных сделок",m2:"1 000 подписчиков в официальном канале",m3:"10 проверенных партнёров",m4:"Запуск сервиса UC",m5:"Запуск сервиса аренды",m6:"Работа на большем числе языков и стран",mnote:"Это планы. Цифры: цели, а не гарантии.",
 about_t:"О нас",about:"SAVDO byOXYGEN: надёжная площадка для безопасной покупки и продажи аккаунтов PUBG Mobile. В официальном Telegram-канале публикуются только новости, новые аккаунты и изменения правил.",
 soon:"Скоро",rent_t:"Аренда аккаунтов",rent_d:"Аренда аккаунта на часы или дни: с залогом и входом по QR, пароль не передаётся. Сервис скоро запустится. Чтобы сдать аккаунт или работать в этом направлении, напишите владельцу.",
 uc_t:"Сервис UC",uc_d:"Сервис покупки UC для PUBG Mobile скоро запустится. Цены и способы оплаты объявим в официальном Telegram-канале.",
 chat_t:"Диалоги",support:"Администратор (поддержка)",msg_ph:"Напишите сообщение",send:"Отправить",chat_warn:"Общайтесь только здесь. Не отправляйте пароли, QR-коды и карты в чате.",
 sell_t:"Кабинет продавца",kyc_t:"1. Подтверждение личности",kyc_wait:"Документы на проверке. Пока можно подать объявление, оно появится после одобрения.",kyc_ok:"Личность подтверждена.",
 fname:"Имя и фамилия",floc:"Местоположение",fphone:"Телефон (+998 XX XXX XX XX)",fpass:"Фото паспорта",consent:"Согласен не забирать аккаунт обратно. Иначе возмещу деньги покупателя и отвечу по закону.",send_kyc:"Отправить на проверку",
 list_t:"2. Объявление",rank:"Ранг",fskins:"Размер коллекции",fmythic:"Количество mythic",fp:"Цена, UZS (до 150 000 000)",fdesc:"Об аккаунте",photos:"Скриншоты (минимум 5; не нужно, если добавите видео)",submit:"Отправить объявление",my_list:"Мои объявления",
 st_tekshiruvda:"на проверке",st_sotuvda:"в продаже",st_bitimda:"в сделке",st_sotilgan:"продан",st_rad:"отклонён",
 pt_t:"Стать партнёром",pt_lead:"Для блогеров и геймеров. Продавайте аккаунты под своим каналом (@ник) и оставляйте прибыль себе.",
 pt_nick:"Ник",pt_chan:"Ссылка на канал (https://...)",pt_bio:"Коротко о себе",pt_send:"Отправить заявку",pt_wait:"Заявка на рассмотрении.",pt_code:"Опубликуйте код заявки на канале: {c}",pt_taken:"Ник занят или слишком похож.",pt_is:"Вы подтверждённый партнёр",
 pt_ver:"Проверенный партнёр",pt_open:"Открыть канал",pt_msg:"Написать партнёру",pt_none:"Объявлений пока нет.",pt_nf:"Партнёр не найден.",
 ok:"Готово",err:"Ошибка. Попробуйте ещё раз.",banned:"Ваш аккаунт заблокирован.",close:"Закрыть",rank_all:"Все"},
tr:{nav_mysell:"HESABIMI SAT",vid_l:"Hesap videosu (isteğe bağlı, en fazla 1 GB)",vid_1g:"Video en fazla 1 GB.",vid_up:"Yükleniyor",vid_lim:"Video mevcut Supabase planı için çok büyük. Sahibiyle iletişime geçin.",more:"Daha fazla",remind:"Satın almak, satmak ve sohbet için giriş yapın. Şimdilik siteyi serbestçe gezebilirsiniz.",mn_edit:"Profili düzenle",mn_sell:"Hesap sat",supercar:"Süper araba",fsc:"Süper araba sayısı",gate_t:"Hoş geldiniz",gate_s:"Devam etmek için giriş yapın",or:"veya",prov_off:"Bu yöntem henüz bağlı değil. E-posta ile girin.",del:"Sil",del_q:"İlan silinsin mi?",att:"Foto veya video",vid_big:"Video en fazla 30 MB.",nomsg:"Henüz mesaj yok",nav_profile:"Profil",prof_t:"Profil",prof_name:"Ad",prof_nick:"Takma ad (harf, rakam, _)",prof_pfp:"Profil resmi seç",prof_rm:"Resmi kaldır",prof_save:"Kaydet",prof_pw:"Şifre değiştir",prof_newpw:"Yeni şifre",nick_taken:"Bu takma ad alınmış.",saved:"Kaydedildi",saved_btn:"Kaydet",forgot:"Şifremi unuttum",reset_t:"Şifre sıfırlama",reset_msg:"Kod gönderildi:",reset_go:"Şifreyi güncelle",reset_ok:"Şifre güncellendi",chek_req:"DİKKAT: ödeme dekontunu (ekran görüntüsü) Telegram'dan sahibe göndermek ZORUNLUDUR. Dekont olmadan ödeme onaylanmaz.",chek_chk:"Dekontu Telegram'dan gönderdim",exists:"Bu e-posta zaten kayıtlı. Giriş yapın.",otp_t:"E-posta doğrulama",otp_msg:"6 haneli kod gönderildi:",otp_ph:"Doğrulama kodu",otp_go:"Doğrula",otp_resend:"Kodu tekrar gönder",otp_bad:"Kod yanlış veya süresi doldu.",otp_sent:"Kod tekrar gönderildi.",pw2:"Şifreyi tekrarlayın",pw_mis:"Şifreler eşleşmiyor.",chek:"Ödeme dekontunu (ekran görüntüsü) Telegram'dan sahibe gönderin:",chek_btn:"Dekontu Telegram'dan gönder",tr1:"Para platformda bekler",tr2:"QR ile teslim",tr3:"10 günlük taksit",tr4:"Doğrulanmış satıcılar",nav_market:"Pazar",nav_deals:"Anlaşmalarım",nav_sell:"Satıcı paneli",nav_chat:"Sohbet",nav_partner:"Ortak ol",nav_rent:"Kiralık hesaplar",nav_top:"TOP SOTUVCHILAR",nav_garant:"GARANDLAR",nav_uc:"UC hizmeti · yakında",nav_about:"Hakkımızda",nav_admin:"Yönetim paneli",
 login:"Giriş",logout:"Çıkış",signup:"Kayıt ol",email:"E-posta",password:"Şifre (en az 6 karakter)",name:"Ad",
 soc_report:"Şikayet, öneri, ortaklık",soc_chan:"Resmi kanal",soc_ig:"Instagram: yakında",
 h1:"Doğrulanmış satıcılardan PUBG hesapları",lead:"SAVDO byOXYGEN: PUBG Mobile hesaplarını güvenle alıp satmak için güvenilir pazar. Peşin ödeyin veya fiyatı 10 günlük taksitlere bölün. Para platformda bekler, hesap QR ile teslim edilir.",
 search:"Ara",fprice:"Fiyat üst sınırı, UZS",sort:"Sırala",s_a:"Önce ucuzlar",s_d:"Önce pahalılar",s_l:"Seviyeye göre",empty:"Henüz hesap yok. Yeni hesaplar resmi Telegram kanalında duyurulur.",
 buy:"Satın al",lvl:"Seviye",skins:"Koleksiyon",mythic:"Mythic",full:"Peşin ödeme",inst:"Taksit",term:"Süre",days:"gün",payn:"ödeme, her 10 günde",total:"Toplam",markup:"Ek ücret",
 verified:"Doğrulanmış satıcı",ask:"Satıcıya yaz",need_login:"Önce giriş yapın veya kayıt olun.",own:"Bu sizin ilanınız.",
 pay_title:"Ödeme",pay_card:"Bu karta ödeyin",pay_note:"Ödemeyi gönderin, açıklamaya anlaşma numarasını yazın, 'Ödedim'e basın. Yönetici onaylayacak.",pay_done:"Ödedim",copy:"Kopyala",copied:"Kopyalandı",
 gt:"Hedeflerimiz",g1:"Alıcının parası platformda tutulur, hesap teslim edildikten sonra satıcıya ödenir.",g2:"Tüm satıcılar ve ortaklar doğrulanır.",g3:"Açık kurallar: ek ücret, kira bedeli ve süreler baştan görünür.",g4:"Şikayet ve anlaşmazlıklar hızla incelenir.",
 mt:"Kilometre taşlarımız",m1:"İlk 10 başarılı satış",m2:"Resmi kanalda 1.000 abone",m3:"10 doğrulanmış ortak",m4:"UC hizmetini başlatmak",m5:"Kiralama hizmetini başlatmak",m6:"Daha fazla dilde ve ülkede çalışmak",mnote:"Bunlar planlardır. Rakamlar hedeftir, garanti değil.",
 about_t:"Hakkımızda",about:"SAVDO byOXYGEN: PUBG Mobile hesaplarını güvenle alıp satmak için güvenilir pazar. Resmi Telegram kanalımızda yalnızca haberler, yeni hesaplar ve kural değişiklikleri paylaşılır.",
 soon:"Yakında",rent_t:"Hesap kiralama",rent_d:"Hesabı saatlik veya günlük kiralayın. Hizmet yakında başlıyor. Sahibe yazın.",uc_t:"UC hizmeti",uc_d:"PUBG Mobile UC satın alma hizmeti yakında başlıyor. Fiyatlar resmi Telegram kanalımızda duyurulacak.",
 chat_t:"Sohbetler",support:"Yönetici (destek)",msg_ph:"Mesaj yazın",send:"Gönder",ok:"Tamam",close:"Kapat",rank_all:"Hepsi",deals_t:"Anlaşmalarım",sell_t:"Satıcı paneli",pt_t:"Ortak ol"}
};
var LG = "uz";
try{ var sl = localStorage.getItem("lg"); if(sl && D[sl]) LG = sl; }catch(e){}
function t(k,p){ var s = (D[LG] && D[LG][k]) || D.en[k] || D.uz[k] || k, x; if(p) for(x in p) s = s.split("{"+x+"}").join(p[x]); return s; }

/* ---------- helpers ---------- */
var $ = function(i){ return document.getElementById(i); };
function h(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function fmt(n){ return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g," "); }
var ST = {rate:12500,markup:20,cards:[],usdt:"",net:"TRC20"};
function usd(n){ var v = n/(ST.rate||12500); return "$"+(v>=100?fmt(v):v.toFixed(2)); }
function pmap(v){ var x = 300000*Math.pow(150e6/300000,v/1000), st = x<1e6?1e4:x<1e7?1e5:1e6; return Math.min(150e6,Math.round(x/st)*st); }
function toast(m){ var e = $("toast"); e.textContent = m; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function(){ e.hidden = true; },3500); }
function errMsg(e){ var m = (e && (e.message||e.error_description)) || ""; if(/exp.{0,12}claim|JWT expired|invalid JWT/i.test(m)){ try{ sb.auth.signOut(); }catch(x){} SESS = null; ME = null; setTimeout(function(){ nav(); render(); },0); return "Sessiya muddati tugadi. Qayta kiring."; } var map = {login_required:t("need_login"),banned:t("banned"),own_account:t("own"),not_available:"Bu akkaunt endi sotuvda emas.",payment_pending:t("pending"),dup_txid:"Bu TXID oldin ishlatilgan.",bad_txid:"TXID noto'g'ri.",forbidden:"Ruxsat yo'q.",deal_closed:"Bitim yopilgan."}; return map[m] || m || t("err"); }
function ago(d){ return Math.floor((Date.now()-new Date(d).getTime())/86400000); }
function openDlg(html){ $("dbody").innerHTML = html; if(!$("dlg").open) $("dlg").showModal(); }
function closeDlg(){ if($("dlg").open) $("dlg").close(); }
var RANKS = ["Crown","Ace","Ace Master","Ace Dominator","Conqueror","Diamond","Platinum","Gold"];
function norm(s){ return String(s||"").toLowerCase().replace(/[^a-z0-9]/g,""); }
function lev(a,b){ var m=[],i,j; for(i=0;i<=a.length;i++) m[i]=[i]; for(j=1;j<=b.length;j++) m[0][j]=j; for(i=1;i<=a.length;i++) for(j=1;j<=b.length;j++) m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return m[a.length][b.length]; }

/* ---------- state ---------- */
var ME = null, SESS = null, PT = {}, NAMES = {};
function isStaff(){ return !!(ME && !ME.banned && (ME.role==="owner"||ME.role==="admin")); }
function isOwner(){ return !!(ME && ME.role==="owner"); }
function perm(p){ return !!(ME && !ME.banned && (ME.role==="owner" || (ME.role==="admin" && ME.perms && ME.perms[p]))); }
async function logA(x){ try{ await sb.rpc("add_log",{t:x}); }catch(e){} }
async function loadSettings(){ var r = await sb.from("settings").select("*").eq("id",1).maybeSingle(); if(r.data) ST = Object.assign(ST,r.data); }
async function loadPartners(){ var r = await sb.from("partners").select("*"); PT = {}; (r.data||[]).forEach(function(p){ PT[p.id] = p; }); }
async function loadMe(){
  var s = await sb.auth.getSession(); SESS = s.data.session;
  if(!SESS){ ME = null; return; }
  var r = await sb.from("profiles").select("*").eq("id",SESS.user.id).maybeSingle();
  ME = r.data || null;
}
var AVT = {};
async function names(ids){
  var need = ids.filter(function(i){ return i && !NAMES[i]; });
  if(!need.length) return;
  var r = await sb.from("public_names").select("id,name,nick,avatar").in("id",need);
  if(r.error) r = await sb.from("public_names").select("id,name").in("id",need);
  (r.data||[]).forEach(function(x){ NAMES[x.id] = x.nick || x.name || "?"; if(x.avatar) AVT[x.id] = x.avatar; });
}
function num(x){ return '<span class="num">'+h(x)+'</span>'; }
function canDel(){ return perm('ads')||perm('ban')||isOwner(); }
function nm(id){ return NAMES[id] || String(id||"").slice(0,6); }
function av(id,sz){ var u = AVT[id]; sz = sz||22; return u ? '<img alt="" src="'+h(u)+'" style="width:'+sz+'px;height:'+sz+'px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:6px">' : ""; }

/* ---------- routing ---------- */
var GM = "in", route = "market", arg = null, poll = null;
function parse(){
  var hs = location.hash.replace(/^#\/?/,"");
  if(hs.charAt(0)==="@"){ route = "kanal"; arg = hs.slice(1); return; }
  var p = hs.split("/"); route = p[0] || "market"; arg = p[1] || null;
}
function initial(){ var s = (ME && (ME.nick||ME.name)) || (SESS && SESS.user.email) || "?"; return String(s).charAt(0).toUpperCase(); }
function nav(){
  var gated = false;
  document.body.classList.toggle("gated",gated);
  var items = [["market","nav_market"],["sell","nav_sell"],["mysell","nav_mysell"],["pp","nav_pp"],["rent","nav_rent"],["uc","nav_uc"],["top","nav_top"],["garant","nav_garant"]];
  var o = gated ? "" : items.map(function(i){ return '<a href="#/'+(i[0]==="market"?"":i[0])+'" class="'+(route===i[0]?"on":"")+'">'+ic({market:"home",sell:"user",mysell:"coins",pp:"coins",rent:"clock",top:"cup",uc:"uc",garant:"shield"}[i[0]])+t(i[1])+'</a>'; }).join("");
  if(isStaff()) o += '<a href="#/admin" class="'+(route==="admin"?"on":"")+'">'+ic("shield")+t("nav_admin")+(isOwner()?" - EGA":"")+'</a>';
  $("nav").innerHTML = o;
  $("soc").innerHTML = gated ? "" : '<a class="btn sm" target="_blank" rel="noopener" href="https://t.me/owner_accSTORE">'+ic("headset")+t("soc_report")+'</a> <a class="btn sm" target="_blank" rel="noopener" href="https://t.me/STOREe_ACC">'+ic("tg")+t("soc_chan")+'</a> <a class="btn sm" target="_blank" rel="noopener" href="https://www.youtube.com/@oxygenpubgmobileGG">'+ic("yt")+'YouTube</a> <a class="btn sm" target="_blank" rel="noopener" href="https://www.instagram.com/oxygenstore_site">'+ic("ig")+'Instagram</a>';
  var ab = $("authBtn"); ab.hidden = false; ab.className = SESS ? "avc" : "btn sm p"; ab.setAttribute("data-act",SESS?"mtoggle":"auth"); ab.setAttribute("data-id","in");
  ab.innerHTML = !SESS ? h(t("login")) : (ME&&ME.avatar ? '<img alt="" src="'+h(ME.avatar)+'">' : '<span>'+h(initial())+'</span>');
  var m = $("umenu"); if(!m){ m = document.createElement("div"); m.id = "umenu"; m.className = "umenu"; m.hidden = true; document.body.appendChild(m); }
  var L = function(href,k,ic){ return '<a href="#/'+href+'" class="mi"><i>'+ic+'</i>'+t(k)+'</a>'; };
  m.innerHTML = SESS ? '<div class="mh">'+(ME&&ME.avatar?'<img alt="" src="'+h(ME.avatar)+'">':'<b>'+h(initial())+'</b>')+'<div><strong>'+h((ME&&(ME.nick||ME.name))||"")+'</strong><small>'+h((ME&&ME.email)||"")+'</small></div></div>'+
    L("profile","mn_edit","✎")+L("sell","mn_sell","＄")+L("chat","nav_chat","✉")+L("deals","nav_deals","❖")+L("partner","nav_partner","★")+L("about","nav_about","ⓘ")+L("rules","mn_rules","📜")+'<button type="button" class="mi" data-act="settings"><i>⚙</i>'+t("mn_set")+'</button>'+
    '<button type="button" class="mi out" data-act="logout"><i>⎋</i>'+t("logout")+'</button>' : "";
  if(gated) m.hidden = true;
  Array.prototype.forEach.call(document.querySelectorAll("#lang button[data-l]"),function(b){ b.style.opacity = b.getAttribute("data-l")===LG?1:.6; });
}
var RB = false, RAG = false, RWD = 0;
async function render(){
  if(RB){ RAG = true; return; }
  RB = true; clearTimeout(RWD); RWD = setTimeout(function(){ RB = false; },12000);
  try{ await render1(); }catch(e){} finally{ clearTimeout(RWD); RB = false; }
  if(RAG){ RAG = false; render(); }
}
async function render1(){
  parse(); clearInterval(poll); nav();
  var v = $("view");
  var rb = $("remind"); if(rb) rb.remove();
  if(!SESS && !sessionStorage.getItem("rmd")){ var d = document.createElement("div"); d.id = "remind"; d.className = "remind"; d.innerHTML = '<span>'+t("remind")+'</span> <button class="btn sm p" type="button" data-act="auth" data-id="in">'+t("login")+'</button> <button class="btn sm" type="button" data-act="rmx">✕</button>'; v.parentNode.insertBefore(d,v); }
  try{
    if(route==="market") await vMarket(v);
    else if(route==="deals") await vDeals(v);
    else if(route==="sell") await vSell(v);
    else if(route==="chat") await vChat(v);
    else if(route==="profile") await vProfile(v);
    else if(route==="pp") await vPP(v);
    else if(route==="rules") vRules(v);
    else if(route==="partner") await vPartner(v);
    else if(route==="kanal") await vKanal(v);
    else if(route==="admin") await vAdmin(v);
    else if(route==="rent") await vRent(v);
    else if(route==="earn") await vEarn(v);
    else if(route==="garant") await vGarant(v);
    else if(route==="top") await vTop(v);
    else if(route==="mysell") await vMySell(v);
    else if(route==="adm") await vAdm(v);
    else if(route==="uc") v.innerHTML = '<span class="chip warn">'+t("soon")+'</span><h2>'+t("uc_t")+'</h2><p class="lead">'+t("uc_d")+'</p><a class="btn p" target="_blank" rel="noopener" href="https://t.me/STOREe_ACC">Telegram</a>';
    else if(route==="about") vAbout(v);
    else await vMarket(v);
  }catch(e){ v.innerHTML = '<p class="err">'+h(errMsg(e))+'</p>'; }
  drawStories(); loadStories().then(drawStories);
}
function vAbout(v){
  var li = function(a){ return "<ul>"+a.map(function(k){ return "<li>"+t(k)+"</li>"; }).join("")+"</ul>"; };
  v.innerHTML = '<h2>'+t("about_t")+'</h2><p class="lead">'+t("about")+'</p><h2>'+t("gt")+'</h2>'+li(["g1","g2","g3","g4"])+'<h2>'+t("mt")+'</h2>'+li(["m1","m2","m3","m4","m5","m6"])+'<p class="note">'+t("mnote")+'</p>';
}

/* ---------- auth ---------- */
function newPwDlg(){
  openDlg('<h3>'+t("reset_t")+'</h3><form id="nf" class="fl" style="grid-template-columns:1fr"><label><span>'+t("prof_newpw")+'</span><input id="n1" type="password" minlength="6" required autocomplete="new-password"></label><label><span>'+t("pw2")+'</span><input id="n2" type="password" minlength="6" required autocomplete="new-password"></label><p class="err" id="nerr"></p><button class="btn p" type="submit">'+t("saved_btn")+'</button></form>');
  $("nf").addEventListener("submit",async function(e){ e.preventDefault(); if($("n1").value!==$("n2").value){ $("nerr").textContent = t("pw_mis"); return; } var r = await sb.auth.updateUser({password:$("n1").value}); if(r.error){ $("nerr").textContent = r.error.message; return; } closeDlg(); toast(t("reset_ok")); await afterAuth(false); });
}
function resetDlg(em){
  openDlg('<h3>'+t("reset_t")+'</h3><p>'+t("reset_msg")+' <b>'+h(em)+'</b></p><form id="rf" class="fl" style="grid-template-columns:1fr"><label><span>'+t("otp_ph")+'</span><input id="rc" inputmode="numeric" maxlength="10" autocomplete="one-time-code"></label><label><span>'+t("prof_newpw")+'</span><input id="r1" type="password" minlength="6" autocomplete="new-password"></label><label><span>'+t("pw2")+'</span><input id="r2" type="password" minlength="6" autocomplete="new-password"></label><p class="err" id="rerr"></p><button class="btn p" type="submit">'+t("reset_go")+'</button></form>');
  $("rf").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("rerr");
    if(!$("rc").value.trim()){ er.textContent = t("reset_link"); return; }
    if($("r1").value!==$("r2").value){ er.textContent = t("pw_mis"); return; }
    var v = await sb.auth.verifyOtp({email:em,token:$("rc").value.trim(),type:"recovery"}); if(v.error){ er.textContent = t("otp_bad"); return; }
    var u = await sb.auth.updateUser({password:$("r1").value}); if(u.error){ er.textContent = u.error.message; return; }
    closeDlg(); toast(t("reset_ok")); await afterAuth(false);
  });
}
function otpDlg(em){
  openDlg('<h3>'+t("otp_t")+'</h3><p>'+t("otp_msg")+' <b>'+h(em)+'</b></p><form id="of" class="fl" style="grid-template-columns:1fr"><label><span>'+t("otp_ph")+'</span><input id="oc" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10" required></label><p class="err" id="oerr"></p><button class="btn p" type="submit">'+t("otp_go")+'</button></form><p class="note"><a href="#" id="ors">'+t("otp_resend")+'</a></p>');
  $("of").addEventListener("submit",async function(e){
    e.preventDefault(); var r = await sb.auth.verifyOtp({email:em,token:$("oc").value.trim(),type:"signup"});
    if(r.error){ $("oerr").textContent = t("otp_bad"); return; } closeDlg(); await afterAuth(true);
  });
  $("ors").addEventListener("click",async function(e){ e.preventDefault(); var r = await sb.auth.resend({type:"signup",email:em}); $("oerr").textContent = r.error ? r.error.message : t("otp_sent"); });
}
var AUTHCFG = null;
async function authCfg(){
  if(AUTHCFG) return AUTHCFG;
  try{ var r = await fetch(SB_URL+"/auth/v1/settings",{headers:{apikey:SB_KEY}}); AUTHCFG = await r.json(); }catch(e){ AUTHCFG = {}; }
  return AUTHCFG;
}
var IC = {
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
 coins:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
 cup:'<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 14v4M8 21h8M10 18h4"/>',
 uc:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 10v3a2 2 0 0 0 4 0v-3M16 10.5a2 2 0 1 0 0 3"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 headset:'<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 2-2 2-5 2"/>',
 tg:'<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l8-6"/>',
 yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>',
 ig:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" fill="currentColor"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 hand:'<path d="M3 12l4-4 4 2 3-2 5 4-5 6-3-1-2 2-5-4z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
};
function ic(k){ return '<svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'; }
var ICO = {
  google:'<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.81z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3a7.2 7.2 0 0 1-10.7-3.78H1.35v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.36 14.31a7.2 7.2 0 0 1 0-4.62V6.59H1.35a12 12 0 0 0 0 10.82z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.58 1.8l3.44-3.44A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.35 6.59l4.01 3.1A7.2 7.2 0 0 1 12 4.77z"/></svg>',
  facebook:'<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88V12h3.33l-.53 3.47h-2.8v8.38A12 12 0 0 0 24 12z"/></svg>',
  apple:'<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M16.37 12.6c0-2.5 2.05-3.7 2.14-3.76-1.17-1.7-2.98-1.94-3.63-1.97-1.54-.16-3.01.91-3.79.91-.79 0-1.99-.89-3.27-.86-1.68.02-3.23.98-4.1 2.48-1.75 3.04-.45 7.52 1.26 9.98.83 1.2 1.82 2.55 3.12 2.5 1.25-.05 1.73-.81 3.25-.81 1.51 0 1.95.81 3.27.79 1.35-.02 2.2-1.22 3.03-2.43a10.8 10.8 0 0 0 1.37-2.8c-.03-.01-2.63-1.01-2.65-4.03zM13.9 5.2c.69-.84 1.16-2 1.03-3.16-1 .04-2.2.66-2.92 1.5-.64.74-1.2 1.93-1.05 3.06 1.11.09 2.24-.57 2.94-1.4z"/></svg>'
};
function authHTML(mode){
  return '<form id="af" class="fl" style="grid-template-columns:1fr">'+
    (mode==="up"?'<label><span>'+t("name")+'</span><input id="an" required maxlength="40"></label>':'')+
    '<label><span>'+t("email")+'</span><input id="ae" type="email" required autocomplete="email"></label>'+
    '<label><span>'+t("password")+'</span><input id="ap" type="password" minlength="6" required autocomplete="'+(mode==="up"?"new-password":"current-password")+'"></label>'+
    (mode==="up"?'<label><span>'+t("pw2")+'</span><input id="ap2" type="password" minlength="6" required autocomplete="new-password"></label>':'')+
    '<p class="err" id="aerr"></p><button class="btn p wide" type="submit">'+(mode==="up"?t("signup"):t("login"))+'</button></form>'+
    '<div class="or"><span>'+t("or")+'</span></div><div class="prov"><button class="btn" type="button" data-act="oauth" data-id="google">'+ICO.google+' Google</button><button class="btn" type="button" data-act="oauth" data-id="facebook">'+ICO.facebook+' Facebook</button><button class="btn" type="button" data-act="oauth" data-id="apple">'+ICO.apple+' iCloud</button></div>'+
    '<p class="note c"><a href="#" data-act="auth-sw" data-id="'+(mode==="up"?"in":"up")+'">'+(mode==="up"?t("login"):t("signup"))+'</a>'+(mode==="in"?' · <a href="#" data-act="forgot">'+t("forgot")+'</a>':"")+'</p>';
}
function authBind(mode){
  $("af").addEventListener("submit",async function(e){
    e.preventDefault();
    var em = $("ae").value.trim(), pw = $("ap").value, nm0 = mode==="up" ? $("an").value.trim() : "";
    if(mode==="up" && pw!==$("ap2").value){ $("aerr").textContent = t("pw_mis"); return; }
    async function go(){
      var r, bad = function(m){ authDlg(mode); setTimeout(function(){ var x = $("aerr"); if(x) x.textContent = m; if($("ae")) $("ae").value = em; if($("an")) $("an").value = nm0; },0); };
      if(mode==="up") r = await sb.auth.signUp({email:em,password:pw,options:{data:{name:nm0}}});
      else r = await sb.auth.signInWithPassword({email:em,password:pw});
      if(r.error){ bad(r.error.message); return; }
      if(mode==="up" && r.data.user && r.data.user.identities && r.data.user.identities.length===0){ bad(t("exists")); return; }
      if(mode==="up" && !r.data.session){ otpDlg(em); return; }
      closeDlg(); await afterAuth(true);
    }
    if(mode==="up") rulesDlg(go); else go();
  });
}
function authDlg(mode){
  GM = mode; if(!SESS && $("gate")){ vGate($("view"),mode); return; }
  openDlg('<h3>'+(mode==="up"?t("signup"):t("login"))+'</h3>'+authHTML(mode)); authBind(mode);
}
function vGate(v,mode){
  GM = mode;
  v.innerHTML = '<div class="gatew" id="gate"><div class="gatec"><div class="gl">SAVDO <b>by</b> OXYGEN</div><h2>'+(mode==="up"?t("signup"):t("gate_t"))+'</h2><p class="note c">'+t("gate_s")+'</p>'+authHTML(mode)+'</div></div>';
  authBind(mode);
}
async function afterAuth(fresh){
  await loadMe(); closeDlg(); nav();
  if(fresh && isOwner()){ location.hash = "#/admin"; } else render();
}
sb.auth.onAuthStateChange(function(ev){ if(ev==="PASSWORD_RECOVERY"){ setTimeout(newPwDlg,0); return; } if(ev==="SIGNED_OUT"){ ME = null; SESS = null; render(); } else if(ev==="SIGNED_IN" && !SESS){ setTimeout(function(){ afterAuth(true); },0); } });

/* ---------- market ---------- */
var MK = {q:"",rk:"",pr:1000,so:"a",n:12}, ACCS = [];
/* ---------- TOP SOTUVCHILAR ---------- */
async function vTop(v){
  var r = await sb.rpc("top_sellers"), L = r.data||[];
  if(r.error){ v.innerHTML = '<h2>TOP SOTUVCHILAR</h2><p class="note">Bu bo\'lim hali yoqilmagan.</p>'; return; }
  await loadRatings();
  v.innerHTML = '<h2>TOP SOTUVCHILAR</h2><p class="note">Reytingi baland sotuvchilar tepada. Eng yaxshi 50 ta ko\'rsatiladi.</p>'+(L.length?'<div class="topl">'+L.map(function(x,i){
    var nm2 = x.nick ? "@"+x.nick : (x.name||"Sotuvchi"), medal = i<3 ? ["🥇","🥈","🥉"][i] : (i+1);
    return '<div class="card toprow"><div class="topn">'+medal+'</div><span class="gav" style="width:64px;height:64px;font-size:26px">'+(x.avatar?'<img alt="" loading="lazy" src="'+h(x.avatar)+'">':'<b>'+h(String(nm2).replace("@","").charAt(0).toUpperCase())+'</b>')+'</span><div class="topi"><p><a class="rtg" href="javascript:void(0)" data-act="rv" data-id="'+h(x.seller_id)+'"><b>'+h(nm2)+'</b></a></p>'+(x.cnt?'<p>'+stH(x.avg)+' <b>'+(+x.avg).toFixed(1)+'</b> <small>('+x.cnt+' ta baho)</small></p>':'<p class="note">Hali baholanmagan</p>')+
      '<p class="tops"><span>Sotgan: <b class="num">'+num(x.sold)+'</b></span><span>Sotib olgan: <b class="num">'+num(x.bought)+'</b></span><span>Daromad: <b class="num">'+fmt(x.revenue)+'</b></span></p></div></div>'; }).join("")+'</div>':'<p class="note">Hozircha ro\'yxat bo\'sh.</p>');
}
function becomeSeller(v){
  var tg = "https://t.me/owner_accSTORE?text="+encodeURIComponent("Assalomu alaykum, men ishga kirmoqchi edim. Qoida va pul topish tizimini o'rgata olasizmi?");
  v.innerHTML = '<h2>Sotuvchi bo\'lish</h2><div class="card"><p>Akkaunt joylash faqat tasdiqlangan sotuvchilar uchun. Sotuvchi bo\'lish uchun adminga yozing, u sizga qoidalar va ish tizimini tushuntiradi.</p><div class="row"><button class="btn p" type="button" data-act="bsell-chat">Sayt orqali adminga yozish</button> <a class="btn" target="_blank" rel="noopener" href="'+h(tg)+'">Telegram orqali adminga yozish</a></div></div>';
}
/* ---------- sotuvchi reytingi ---------- */
var SR = {};
async function loadRatings(){ try{ var r = await sb.from("seller_ratings").select("*"); SR = {}; (r.data||[]).forEach(function(x){ SR[x.seller_id] = x; }); }catch(e){} }
function stH(n){ var f = Math.round(+n||0), o = ""; for(var i=1;i<=5;i++) o += '<span class="'+(i<=f?"on":"")+'">★</span>'; return '<span class="stars">'+o+'</span>'; }
function rtgLink(sid){ var x = SR[sid]; return x ? '<p><a class="rtg" href="javascript:void(0)" data-act="rv" data-id="'+h(sid)+'">'+stH(x.avg)+' <b>'+(+x.avg).toFixed(1)+'</b> <small>('+x.cnt+' ta baho)</small></a></p>' : '<p class="note">Hali baholanmagan</p>'; }
function accCard(a){
  var ph = a.photos||[], p0 = ph[0] ? '<img class="ph" id="ph-'+h(a.id)+'" loading="lazy" alt="PUBG akkaunt '+h(a.id)+'" src="'+h(ph[0])+'">' : "";
  var gal = ph.length>1 ? '<div class="gal">'+ph.slice(0,5).map(function(u){ return '<img loading="lazy" decoding="async" alt="" data-act="gal" data-id="'+h(a.id)+'" data-u="'+h(u)+'" src="'+h(u)+'">'; }).join("")+'</div>' : "";
  var pt = PT[a.seller_id] ? '<p><a href="#@'+h(PT[a.seller_id].nick)+'">@'+h(PT[a.seller_id].nick)+'</a> <span class="chip ok">'+t("pt_ver")+'</span></p>' : '<p class="note">'+av(a.seller_id)+(NAMES[a.seller_id]?'<a href="#/adm/'+h(a.seller_id)+'">'+h(NAMES[a.seller_id])+'</a> · ':"")+t("verified")+'</p>';
  pt += rtgLink(a.seller_id);
  return '<div class="card">'+p0+gal+(a.video?'<video class="avd" controls preload="none" playsinline src="'+h(a.video)+'"></video>':"")+'<div class="chips"><span class="chip">'+h(a.id)+'</span><span class="chip">'+h(a.rank)+'</span>'+(a.top?'<span class="chip warn">TOP</span>':"")+(a.status==="bitimda"?'<span class="chip bad">Bron qilingan</span>':"")+'</div>'+
    '<p class="spec">'+t("lvl")+' '+num(a.level)+' · '+t("skins")+' '+num(a.skins)+' · '+t("mythic")+' '+num(a.mythic)+' · '+t("supercar")+' '+num(a.supercars||0)+'</p>'+(a.description?'<p>'+h(a.description)+'</p>':"")+pt+
    '<div class="price num">'+fmt(a.price)+' <span class="usd">≈ '+usd(a.price)+'</span></div>'+
    '<div class="row">'+(a.status==="bitimda"?'<button class="btn" type="button" disabled>Bron qilingan</button>':'<button class="btn p" type="button" data-act="buy" data-id="'+h(a.id)+'">'+t("buy")+'</button>')+' <button class="btn" type="button" data-act="ask" data-id="'+h(a.id)+'">'+t("ask")+'</button>'+(canDel()?' <button class="btn bad" type="button" data-act="adel" data-id="'+h(a.id)+'">'+t("del")+'</button>':"")+'</div></div>';
}
function h1x(s){ var p = String(s).split(/,\s*/); return p.length>1 ? '<span class="w1">'+h(p[0])+',</span> <span class="w2">'+h(p.slice(1).join(", "))+'</span>' : h(s); }
function drawMarket(){
  var mx = pmap(MK.pr); $("prv").textContent = fmt(mx)+" ≈ "+usd(mx);
  var q = MK.q.trim().toLowerCase();
  var L = ACCS.filter(function(a){ return (!q || a.id.toLowerCase().indexOf(q)>=0) && (!MK.rk || a.rank===MK.rk) && a.price<=mx; });
  L.sort(function(a,b){ return (b.top?1:0)-(a.top?1:0) || (MK.so==="a"?a.price-b.price:MK.so==="d"?b.price-a.price:b.level-a.level); });
  $("list").innerHTML = L.slice(0,MK.n).map(accCard).join("")+(L.length>MK.n?'<div style="grid-column:1/-1;text-align:center"><button class="btn p" type="button" data-act="more">'+t("more")+" ("+(L.length-MK.n)+")</button></div>":"");
  $("empty").hidden = L.length>0;
}
async function vMarket(v){
  v.innerHTML = '<section class="hero hero0"><div class="sr"><h1>'+h1x(t("h1"))+'</h1><p class="lead">'+t("lead")+'</p></div></section>'+
   '<div class="fl h"><label><span>'+t("search")+'</span><input id="mq" class="sq" value="'+h(MK.q)+'" placeholder="A-1001"></label>'+
   '<label><span>Rank</span><select id="mr"><option value="">'+t("rank_all")+'</option>'+RANKS.map(function(r){ return '<option'+(MK.rk===r?" selected":"")+'>'+r+'</option>'; }).join("")+'</select></label>'+
   '<label><span>'+t("fprice")+'</span><input id="mp" type="range" min="0" max="1000" value="'+MK.pr+'"><b id="prv"></b></label>'+
   '<label><span>'+t("sort")+'</span><select id="ms"><option value="a">'+t("s_a")+'</option><option value="d"'+(MK.so==="d"?" selected":"")+'>'+t("s_d")+'</option><option value="l"'+(MK.so==="l"?" selected":"")+'>'+t("s_l")+'</option></select></label><button class="btn p qbtn" type="button" data-act="qsearch">'+ic("search")+t("search")+'</button></div>'+
   '<div class="grid" id="list"><div class="sk"></div><div class="sk"></div><div class="sk"></div></div><p class="note" id="empty" hidden>'+t("empty")+'</p>'+
   '<h2>'+t("rule_t")+'</h2><p class="lead" style="font-size:16px">'+t("rule")+'</p>';
  $("mq").oninput = function(){ MK.q = this.value; drawMarket(); };
  $("mr").onchange = function(){ MK.rk = this.value; drawMarket(); };
  $("mp").oninput = function(){ MK.pr = +this.value; drawMarket(); };
  $("ms").onchange = function(){ MK.so = this.value; drawMarket(); };
  try{ await sb.rpc("expire_deals"); }catch(x){}
  var r = await sb.from("accounts").select("*").in("status",["sotuvda","bitimda"]).order("created_at",{ascending:false}).limit(500);
  ACCS = (r.data || []).filter(function(a){ return a.status==="sotuvda" || (a.reserved_until && new Date(a.reserved_until).getTime()>Date.now()); });
  await loadPartners(); await loadRatings(); await names(ACCS.map(function(x){ return x.seller_id; })); drawMarket();
}

/* ---------- buy / pay ---------- */
function resv(d){ return d.status==="kutilmoqda" && d.paid_n===0 && d.created_at; }
function cdTxt(ms){ if(ms<0) ms = 0; var m = Math.floor(ms/60000), s = Math.floor(ms/1000)%60; return (m<10?"0":"")+m+":"+(s<10?"0":"")+s; }
function cdBox(d){ var end = new Date(d.created_at).getTime()+3600000; return '<div class="cdb"><p class="note">Diqqat: 1 soat ichida to\'lov qilmasangiz, akkaunt bozorga qaytariladi.</p><div class="cdt num" data-end="'+end+'">'+cdTxt(end-Date.now())+'</div></div>'; }
var CDT = null;
function cdStart(){ if(CDT) return; CDT = setInterval(function(){ var els = document.querySelectorAll(".cdt"); if(!els.length) return; var over = false; els.forEach(function(e){ var left = +e.dataset.end-Date.now(); e.textContent = e.dataset.h ? cdTxt3(left) : cdTxt(left); if(left<=0) over = true; }); if(over){ clearInterval(CDT); CDT = null; try{ closeDlg(); }catch(x){} setTimeout(function(){ render(); },800); } },1000); }
var BUY = {a:null,mode:"full",term:60};
function buyDlg(){
  var a = BUY.a, n = BUY.mode==="inst" ? Math.ceil(BUY.term/10) : 1, tot = BUY.mode==="inst" ? Math.ceil(a.price*(1+ST.markup/100)) : a.price, each = Math.ceil(tot/n);
  var s = '<h3>'+h(a.id)+' · '+h(a.rank)+'</h3><div class="row"><button type="button" class="btn '+(BUY.mode==="full"?"p":"")+'" data-act="bm" data-id="full">'+t("full")+'</button><button type="button" class="btn '+(BUY.mode==="inst"?"p":"")+'" data-act="bm" data-id="inst">'+t("inst")+'</button></div>';
  if(BUY.mode==="inst") s += '<label><span>'+t("term")+' ('+t("days")+', 10–365)</span><input id="bt" type="number" inputmode="numeric" min="10" max="365" step="1" value="'+BUY.term+'"></label><p>'+t("markup")+': '+ST.markup+'% · '+n+' '+t("payn")+'</p>';
  s += '<p>'+t("total")+': <b>'+fmt(tot)+'</b> ≈ '+usd(tot)+'</p>'+(BUY.mode==="inst"?'<p class="price">'+fmt(each)+' <span class="usd">≈ '+usd(each)+'</span></p>':"")+
    '<p class="note"><b>Sotib olish bosilgach akkaunt sizga 1 soatga band qilinadi. 1 soat ichida to\'lov qilmasangiz, akkaunt bozorga qaytariladi.</b></p><p class="note">'+t("rule")+'</p><p class="note">'+t("chek")+' @owner_accSTORE</p><button class="btn p" type="button" data-act="bgo">'+t("buy")+'</button>';
  openDlg(s);
  var bt = $("bt"); if(bt) bt.onchange = function(){ var v = Math.round(+this.value)||60; BUY.term = Math.max(10,Math.min(365,v)); buyDlg(); };
}
var PAY = {deal:null,method:"uz"};
function payDlg(){
  var d = PAY.deal, n = d.n, each = Math.ceil(d.total/n), amt = d.paid_n===n-1 ? d.total-each*(n-1) : each;
  var cards = (PAY.ac&&PAY.ac.length)?PAY.ac:(ST.cards||[]), isU = PAY.method==="usdt", c = cards.filter(function(x){ return x.k===PAY.method; })[0] || cards[0];
  var tabs = cards.map(function(x){ return '<button type="button" class="btn '+(PAY.method===x.k?"p":"")+'" data-act="pm" data-id="'+h(x.k)+'">'+h(x.name)+'</button>'; }).join(" ")+(ST.usdt?' <button type="button" class="btn '+(isU?"p":"")+'" data-act="pm" data-id="usdt">USDT</button>':"");
  var s = '<h3>'+t("pay_title")+': '+h(d.id)+'</h3><div class="row">'+tabs+'</div><p class="price">'+fmt(amt)+' <span class="usd">≈ '+usd(amt)+'</span></p>'+(resv(d)?cdBox(d):"");
  if(isU){
    var ua = (Math.ceil(amt/ST.rate*100)/100).toFixed(2);
    s += '<p>'+ua+' USDT ('+h(ST.net||"TRC20")+')</p><div class="num">'+h(ST.usdt)+'</div><label><span>'+t("txid")+'</span><input id="tx" maxlength="100" autocomplete="off"></label><p class="err" id="perr"></p><div class="card" style="border-color:#FFB43A"><p><b>'+t("chek_req")+'</b></p><p><a class="btn sm p" target="_blank" rel="noopener" href="https://t.me/owner_accSTORE?text='+encodeURIComponent(d.id+" · USDT")+'">'+t("chek_btn")+'</a></p><label style="flex-direction:row;gap:8px;align-items:flex-start"><input type="checkbox" id="chk" style="margin-top:4px"><span>'+t("chek_chk")+'</span></label></div><button class="btn p" type="button" data-act="pgo">'+t("usdt_send")+'</button>';
  }else if(c){
    s += '<p>'+t("pay_card")+':</p><div class="num">'+h(c.num)+'</div><div class="row"><button class="btn sm" type="button" data-act="pcopy" data-id="'+h(c.num)+'">'+t("copy")+'</button></div><p class="note">'+t("pay_note")+' ('+h(d.id)+')</p><div class="card" style="border-color:#FFB43A"><p><b>'+t("chek_req")+'</b></p><p><a class="btn sm p" target="_blank" rel="noopener" href="https://t.me/owner_accSTORE?text='+encodeURIComponent(d.id+" · "+fmt(amt)+" UZS")+'">'+t("chek_btn")+'</a></p><label style="flex-direction:row;gap:8px;align-items:flex-start"><input type="checkbox" id="chk" style="margin-top:4px"><span>'+t("chek_chk")+'</span></label></div><p class="err" id="perr"></p><button class="btn p" type="button" data-act="pgo">'+t("pay_done")+'</button>';
  }
  openDlg(s); if(resv(d)) cdStart();
}

/* ---------- deals ---------- */
async function vDeals(v){
  try{ await sb.rpc("expire_deals"); }catch(x){}
  if(!SESS){ v.innerHTML = '<p>'+t("need_login")+'</p><button class="btn p" data-act="auth" data-id="in">'+t("login")+'</button>'; return; }
  var r = await sb.from("deals").select("*, accounts(id,rank,seller_id)").order("created_at",{ascending:false});
  var all = r.data || [], mine = all.filter(function(d){ return d.buyer_id===SESS.user.id; }), sold = all.filter(function(d){ return d.buyer_id!==SESS.user.id; });
  var pr = await sb.from("payments").select("deal_id,status").eq("user_id",SESS.user.id).eq("status","kutilmoqda");
  var pend = {}; (pr.data||[]).forEach(function(p){ pend[p.deal_id] = 1; });
  var RV = {}; try{ var rv = await sb.from("seller_reviews").select("deal_id,stars").eq("buyer_id",SESS.user.id); (rv.data||[]).forEach(function(x){ RV[x.deal_id] = x.stars; }); }catch(e){}
  var STL = {kutilmoqda:"birinchi to'lov kutilmoqda",faol:"faol",topshirish:"to'liq to'langan, topshirish kutilmoqda",yakunlangan:"topshirilgan",chiqarilgan:"akkauntdan chiqarilgan",bekor:"bekor qilingan"};
  var row = function(d){
    var due = new Date(new Date(d.last_paid_at||d.created_at).getTime()+10*86400000), late = Math.floor((Date.now()-due.getTime())/86400000);
    var can = (d.status==="kutilmoqda"||d.status==="faol") && d.paid_n<d.n && d.buyer_id===SESS.user.id;
    return '<div class="card"><div class="chips"><span class="chip">'+h(d.id)+'</span><span class="chip">'+h(d.accounts?d.accounts.id:d.account_id)+'</span><span class="chip '+(d.status==="yakunlangan"?"ok":d.status==="chiqarilgan"?"bad":"warn")+'">'+h(STL[d.status]||d.status)+'</span></div>'+
      '<p>'+t("paid")+': '+d.paid_n+'/'+d.n+' · '+t("total")+': '+fmt(d.total)+' ≈ '+usd(d.total)+'</p>'+
      (can?'<p>'+t("next")+': '+due.toLocaleDateString()+(late>0?' <span class="chip bad">'+late+' kun kechikdi</span>':"")+'</p>':"")+
      (resv(d)&&!pend[d.id]&&d.buyer_id===SESS.user.id?cdBox(d):"")+(d.buyer_id===SESS.user.id&&d.status==="yakunlangan"?(RV[d.id]?'<p>Sizning bahongiz: '+stH(RV[d.id])+'</p>':'<button class="btn p" type="button" data-act="rate" data-id="'+h(d.id)+'">Sotuvchini baholash</button>'):"")+(pend[d.id]?'<p class="chip warn">'+t("pending")+'</p>':(can?'<button class="btn p" data-act="pay" data-id="'+h(d.id)+'">'+t("pay_title")+'</button>':""))+'</div>';
  };
  v.innerHTML = '<h2>'+t("deals_t")+'</h2>'+(mine.length?'<div class="grid">'+mine.map(row).join("")+'</div>':'<p class="note">'+t("no_deals")+'</p>')+
    (sold.length?'<h2>Mening akkauntlarim bo\'yicha bitimlar</h2><div class="grid">'+sold.map(row).join("")+'</div>':"")+'<p class="note">'+t("rule")+'</p>';
  window.__deals = all; cdStart();
}

/* ---------- sell ---------- */
function upVideo(file,prog){
  return new Promise(function(res,rej){
    var ext = (file.name.split(".").pop()||"mp4").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,5)||"mp4", p = SESS.user.id+"/"+rid()+"."+ext, x = new XMLHttpRequest();
    x.open("POST",SB_URL+"/storage/v1/object/videos/"+p);
    x.setRequestHeader("Authorization","Bearer "+SESS.access_token); x.setRequestHeader("apikey",SB_KEY); x.setRequestHeader("x-upsert","false");
    x.setRequestHeader("Content-Type",file.type||"video/mp4");
    x.upload.onprogress = function(e){ if(e.lengthComputable) prog(Math.round(e.loaded/e.total*100)); };
    x.onload = function(){ if(x.status>=200&&x.status<300) res(SB_URL+"/storage/v1/object/public/videos/"+p); else { var m = ""; try{ m = JSON.parse(x.responseText).message; }catch(e){} rej(new Error(/exceeded|too large|payload|413/i.test(m+x.status) ? t("vid_lim") : (m||"upload "+x.status))); } };
    x.onerror = function(){ rej(new Error(t("err"))); };
    x.send(file);
  });
}
var DRAFT = [];
async function compress(file,maxs){
  return new Promise(function(res,rej){
    var img = new Image(), u = URL.createObjectURL(file);
    img.onload = function(){ var k = Math.min(1,(maxs||1280)/Math.max(img.width,img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width*k); c.height = Math.round(img.height*k); c.getContext("2d").drawImage(img,0,0,c.width,c.height); c.toBlob(function(b){ URL.revokeObjectURL(u); b?res(b):rej(new Error("img")); },"image/jpeg",.82); };
    img.onerror = function(){ rej(new Error("Rasm o'qilmadi")); }; img.src = u;
  });
}
function rid(){ return Math.random().toString(36).slice(2,10)+Date.now().toString(36); }
var MYA = [];
async function vSell(v){
  if(!SESS || !ME){ v.innerHTML = '<p>'+t("need_login")+'</p><button class="btn p" data-act="auth" data-id="in">'+t("login")+'</button>'; return; }
  if(!isStaff()){ var sq = await sb.from("sellers").select("user_id").eq("user_id",SESS.user.id).maybeSingle(); if(!sq.error && !sq.data){ becomeSeller(v); return; } }
  var ks = ME.kyc_status, ed = !!ME.kyc_edit && (ks==="tasdiq"||ks==="kutilmoqda"), pre = ed && ME.kyc ? ME.kyc : null, locked = (ks==="tasdiq"||ks==="kutilmoqda") && !ed, KQ = null;
  if(locked){ try{ var kq = await sb.from("kyc_edit_requests").select("*").eq("user_id",SESS.user.id).order("created_at",{ascending:false}).limit(1); KQ = kq.data && kq.data[0]; }catch(x){} }
  await loadRatings(); var s = '<h2>'+t("sell_t")+'</h2>'+(SR[SESS.user.id]?'<p>Sizning reytingingiz: <a class="rtg" href="javascript:void(0)" data-act="rv" data-id="'+h(SESS.user.id)+'">'+stH(SR[SESS.user.id].avg)+' <b>'+(+SR[SESS.user.id].avg).toFixed(1)+'</b> <small>('+SR[SESS.user.id].cnt+' ta baho)</small></a></p>':"")+'<div class="card"><h3>'+t("kyc_t")+'</h3>';
  if(locked){
    s += (ks==="tasdiq"?'<p class="chip ok">'+t("kyc_ok")+'</p>':'<p class="chip warn">'+t("kyc_wait")+'</p>');
    if(KQ && KQ.status==="kutilmoqda") s += '<p class="note">Tahrirlash arizangiz yuborilgan. Egadan javob kuting.</p>';
    else s += (KQ && KQ.status==="rad"?'<p class="err">Oldingi ariza rad etildi.</p>':"")+'<button class="btn" type="button" data-act="kreq">HUJJATLARNI TAHRIRLASH</button>';
  } else {
    if(ed) s += '<p class="chip ok">Tahrirlashga ruxsat berildi. Ma\'lumotlarni o\'zgartirib qayta yuboring.</p>';
    else if(ks==="rad") s += '<p class="err">Rad etildi. Ma\'lumotlarni tuzatib qayta yuboring.</p>';
    s += '<form id="kf" class="fl" style="grid-template-columns:1fr"><label><span>'+t("fname")+'</span><input id="kn" required maxlength="80" value="'+h(pre?pre.name:"")+'"></label><label><span>'+t("floc")+'</span><input id="kl" required maxlength="200" value="'+h(pre?pre.loc:"")+'"></label><label><span>'+t("fphone")+'</span><input id="kp" required pattern="\\+998[0-9 ]{9,13}" placeholder="+998 90 123 45 67" value="'+h(pre?(ME.phone||""):"")+'"></label><label><span>'+t("fpass")+(pre?' (o\'zgartirmasangiz eskisi qoladi)':'')+'</span><input id="kf1" type="file" accept="image/*"'+(pre?"":" required")+'></label><label style="flex-direction:row;gap:8px;align-items:flex-start"><input id="kc" type="checkbox" required style="margin-top:4px"><span>'+t("consent")+'</span></label><p class="err" id="kerr"></p><button class="btn p" type="submit">'+t("send_kyc")+'</button></form>';
  }
  s += '</div>';
  if(ks==="kutilmoqda" || ks==="tasdiq" || isStaff()){
    s += '<div class="card" style="margin-top:12px"><h3>'+t("list_t")+'</h3><form id="lf" class="fl" style="grid-template-columns:1fr"><label><span>'+t("rank")+'</span><select id="lr">'+RANKS.map(function(r){ return '<option>'+r+'</option>'; }).join("")+'</select></label>'+
      '<label><span>'+t("lvl")+'</span><input id="ll" type="number" min="1" max="100" required></label><label><span>'+t("fskins")+'</span><input id="lk" type="number" min="0" max="5000" required></label><label><span>'+t("fmythic")+'</span><input id="lm" type="number" min="0" max="2000" required></label><label><span>'+t("fsc")+'</span><input id="lsc" type="number" min="0" max="500" value="0" required></label>'+
      '<label><span>'+t("fp")+'</span><input id="lp" type="number" min="10000" max="150000000" step="10000" required><b id="lpu"></b></label><label><span>'+t("fdesc")+'</span><textarea id="ld" maxlength="500" rows="3"></textarea></label>'+
      '<label><span>'+t("photos")+'</span><input id="lph" type="file" accept="image/*" multiple></label><div class="ph-row" id="phr"></div><label><span>'+t("vid_l")+'</span><input id="lvd" type="file" accept="video/*"></label><div class="vp" id="vpg" hidden><i></i></div><p class="note" id="vnote"></p><p class="err" id="lerr"></p><button class="btn p" type="submit">'+t("submit")+'</button></form></div>';
  }
  var mr = await sb.from("accounts").select("*").eq("seller_id",SESS.user.id).order("created_at",{ascending:false});
  s += '<h2>'+t("my_list")+'</h2><div class="tw"><table><tr><th>ID</th><th>Rank</th><th>'+t("fp").split(",")[0]+'</th><th></th><th></th></tr>'+(mr.data||[]).map(function(a){ return '<tr><td>'+h(a.id)+'</td><td>'+h(a.rank)+'</td><td>'+fmt(a.price)+'</td><td><span class="chip '+(a.status==="sotuvda"?"ok":a.status==="rad"?"bad":"warn")+'">'+t("st_"+a.status)+'</span></td><td>'+(["tekshiruvda","rad","sotuvda"].indexOf(a.status)>=0?'<button class="btn sm" type="button" data-act="sedit" data-id="'+h(a.id)+'">Tahrirlash</button> <button class="btn sm bad" type="button" data-act="sdel" data-id="'+h(a.id)+'">O\'chirish</button>':"")+'</td></tr>'; }).join("")+'</table></div>';
  MYA = mr.data||[]; v.innerHTML = s; DRAFT = [];
  if($("kf")) $("kf").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("kerr"); er.textContent = "";
    try{
      var f = $("kf1").files[0], path = pre && pre.passport;
      if(f || !path){ var b = await compress(f); path = SESS.user.id+"/passport-"+rid()+".jpg"; var up = await sb.storage.from("kyc").upload(path,b,{contentType:"image/jpeg"}); if(up.error) throw up.error; }
      var r = await sb.from("profiles").update({phone:$("kp").value.trim(),kyc:{name:$("kn").value.trim(),loc:$("kl").value.trim(),passport:path,consent:true,ts:Date.now()},kyc_status:"kutilmoqda"}).eq("id",SESS.user.id);
      if(r.error) throw r.error; await loadMe(); toast(t("ok")); render();
    }catch(x){ er.textContent = errMsg(x); }
  });
  if($("lf")){
    $("lp").oninput = function(){ $("lpu").textContent = this.value ? "≈ "+usd(+this.value) : ""; };
    $("lph").onchange = async function(){
      var fs = Array.prototype.slice.call(this.files).slice(0,15-DRAFT.length), er = $("lerr"); er.textContent = "";
      try{ for(var i=0;i<fs.length;i++){ var b = await compress(fs[i]); DRAFT.push(b); } }catch(x){ er.textContent = errMsg(x); }
      $("phr").innerHTML = DRAFT.map(function(b){ return '<img alt="" src="'+URL.createObjectURL(b)+'">'; }).join(""); this.value = "";
    };
    $("lf").addEventListener("submit",async function(e){
      e.preventDefault(); var er = $("lerr"); er.textContent = "";
      if(DRAFT.length<5 && !$("lvd").files[0]){ er.textContent = t("ph_min")+" ("+DRAFT.length+"/5)"; return; }
      try{
        var urls = [];
        for(var i=0;i<DRAFT.length;i++){ var p = SESS.user.id+"/"+rid()+".jpg", up = await sb.storage.from("photos").upload(p,DRAFT[i],{contentType:"image/jpeg"}); if(up.error) throw up.error; urls.push(sb.storage.from("photos").getPublicUrl(p).data.publicUrl); }
        var vurl = null, vf = $("lvd").files[0];
        if(vf){
          if(vf.size>1073741824){ er.textContent = t("vid_1g"); return; }
          vurl = await upVideo(vf,function(p){ $("vpg").hidden = false; $("vpg").firstChild.style.width = p+"%"; $("vnote").textContent = t("vid_up")+" "+p+"%"; });
        }
        var pl = {video:vurl,seller_id:SESS.user.id,rank:$("lr").value,level:+$("ll").value,skins:+$("lk").value,mythic:+$("lm").value,supercars:+$("lsc").value,price:+$("lp").value,description:$("ld").value.trim(),photos:urls,status:isStaff()?"sotuvda":"tekshiruvda"}, r = await sb.from("accounts").insert(pl);
        if(r.error && /schema cache|column/i.test(r.error.message||"")){ delete pl.video; delete pl.supercars; r = await sb.from("accounts").insert(pl); if(!r.error && vurl) toast("Video saqlanmadi: avval v4.sql ni Run qiling."); }
        if(r.error) throw r.error; toast(t("ok")); render();
      }catch(x){ er.textContent = errMsg(x); }
    });
  }
}

/* ---------- profile ---------- */
async function vProfile(v){
  if(!SESS || !ME){ v.innerHTML = '<p>'+t("need_login")+'</p><button class="btn p" data-act="auth" data-id="in">'+t("login")+'</button>'; return; }
  v.innerHTML = '<h2>'+t("prof_t")+'</h2><div class="card" style="max-width:520px"><div class="row" style="align-items:center">'+(ME.avatar?'<img alt="" src="'+h(ME.avatar)+'" style="width:84px;height:84px;border-radius:50%;object-fit:cover;border:2px solid var(--cy)">':'<div style="width:84px;height:84px;border-radius:50%;border:2px dashed var(--line);display:flex;align-items:center;justify-content:center;font-size:30px">'+h((ME.name||"?").charAt(0).toUpperCase())+'</div>')+
    '<div><button class="btn sm" type="button" id="avpick">'+t("prof_pfp")+'</button>'+(ME.avatar?' <button class="btn sm bad" type="button" data-act="av-rm">'+t("prof_rm")+'</button>':"")+'<input type="file" id="avf" accept="image/*" hidden></div></div>'+
    '<form id="pff" class="fl" style="grid-template-columns:1fr;margin-top:10px"><label><span>'+t("prof_name")+'</span><input id="pfn" maxlength="40" required value="'+h(ME.name||"")+'"></label><label><span>'+t("prof_nick")+'</span><input id="pfk" maxlength="24" pattern="[A-Za-z0-9_]{3,24}" placeholder="oxygen_gamer" value="'+h(ME.nick||"")+'"></label><label><span>'+t("email")+'</span><input value="'+h(ME.email||"")+'" disabled></label><p class="err" id="pferr"></p><button class="btn p" type="submit">'+t("prof_save")+'</button></form></div>'+
    '<div class="card" style="max-width:520px;margin-top:12px"><h3>'+t("prof_pw")+'</h3><form id="pwf" class="fl" style="grid-template-columns:1fr"><label><span>'+t("prof_newpw")+'</span><input id="pp1" type="password" minlength="6" required autocomplete="new-password"></label><label><span>'+t("pw2")+'</span><input id="pp2" type="password" minlength="6" required autocomplete="new-password"></label><p class="err" id="pwerr"></p><button class="btn" type="submit">'+t("prof_pw")+'</button></form></div>';
  $("avpick").onclick = function(){ $("avf").click(); };
  if(isStaff()) $("avpick").parentNode.insertAdjacentHTML("beforeend",' <button class="btn sm p" type="button" data-act="po-new">🎬 Post qo\'yish</button>');
  $("avf").onchange = async function(){
    var f = this.files[0]; if(!f) return;
    try{
      var b = window.OxEdit ? await window.OxEdit.open(f,{ratio:1,w:512,round:true}) : await compress(f,320); if(!b) return; var p = SESS.user.id+"/avatar-"+rid()+".jpg", up = await sb.storage.from("photos").upload(p,b,{contentType:"image/jpeg"}); if(up.error) throw up.error;
      var url = sb.storage.from("photos").getPublicUrl(p).data.publicUrl, r = await sb.from("profiles").update({avatar:url}).eq("id",SESS.user.id); if(r.error) throw r.error;
      await loadMe(); toast(t("saved")); nav(); render();
    }catch(x){ $("pferr").textContent = errMsg(x); }
  };
  $("pff").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("pferr"), nk = $("pfk").value.trim();
    var r = await sb.from("profiles").update({name:$("pfn").value.trim(),nick:nk||null}).eq("id",SESS.user.id);
    if(r.error){ er.textContent = /duplicate|unique/i.test(r.error.message) ? t("nick_taken") : /nick_fmt|check/i.test(r.error.message) ? t("nick_fmt") : errMsg(r.error); return; }
    delete NAMES[SESS.user.id]; await loadMe(); nav(); toast(t("saved"));
  });
  $("pwf").addEventListener("submit",async function(e){ e.preventDefault(); if($("pp1").value!==$("pp2").value){ $("pwerr").textContent = t("pw_mis"); return; } var r = await sb.auth.updateUser({password:$("pp1").value}); if(r.error){ $("pwerr").textContent = r.error.message; return; } $("pp1").value = ""; $("pp2").value = ""; toast(t("reset_ok")); });
}

/* ---------- PP savdo ---------- */
var PPB = null, PPC = {};
function isPP(){ return !!(ME && !ME.banned && (ME.pp_admin || ME.role==="owner")); }
var PPK = [["visa","pp_vis"],["binance","pp_bin"],["uzs","pp_uzs"]];
async function vPP(v){
  var r = await sb.from("pp_items").select("*").order("pos",{ascending:false}).order("created_at",{ascending:false}), L = r.data||[];
  var s = '<h2>'+t("pp_t")+'</h2><p class="lead">'+t("pp_d")+'</p>';
  s += '<div class="card"><h3>'+t("pp_ct")+'</h3><p class="note">'+t("pp_ct_d")+'</p><div class="row"><button class="btn p" type="button" data-act="pp-chat">'+t("pp_msg")+'</button> <a class="btn" target="_blank" rel="noopener" href="https://t.me/OXYGEN_PP">Telegram</a></div></div>';
  s += '<div class="card" style="margin-top:10px"><h3>'+t("pp_sell_t")+'</h3><p class="note">'+t("pp_sell_d")+'</p><div class="row"><a class="btn" target="_blank" rel="noopener" href="https://t.me/owner_accSTORE">'+t("soc_report")+'</a> <a class="btn" target="_blank" rel="noopener" href="https://t.me/STOREe_ACC">'+t("soc_chan")+'</a></div></div>';
  if(isPP()){
    var cr = await sb.from("pp_cards").select("*"); PPC = {}; (cr.data||[]).forEach(function(c){ PPC[c.k] = c; });
    s += '<div class="card" style="margin-top:10px;border-color:var(--cy)"><h3>'+t("pp_adm_t")+'</h3><h4>'+t("pp_cards_t")+'</h4><form id="ppcf" class="fl" style="grid-template-columns:1fr">'+PPK.map(function(k){ var c = PPC[k[0]]||{}; return '<label><span>'+k[0].toUpperCase()+' · '+t(k[1])+'</span><input id="ppv-'+k[0]+'" maxlength="120" value="'+h(c.value||"")+'"></label><label><span>'+t("pp_holder")+'</span><input id="pph-'+k[0]+'" maxlength="80" value="'+h(c.holder||"")+'"></label>'; }).join("")+'<button class="btn p" type="submit">'+t("pp_save")+'</button></form>'+
      '<h4>'+t("pp_add_t")+'</h4><form id="ppaf" class="fl" style="grid-template-columns:1fr"><label><span>'+t("pp_img")+'</span><input id="ppi" type="file" accept="image/*" required></label><label><span>'+t("pp_name")+'</span><input id="ppn" maxlength="80" required></label><label><span>'+t("pp_amt")+'</span><input id="ppa" type="number" min="1" max="1000000000" required></label><label><span>'+t("pp_price")+'</span><input id="ppp" type="number" min="1000" max="150000000" step="1000" required></label><p class="err" id="pperr"></p><button class="btn p" type="submit">'+t("pp_add")+'</button></form></div>';
  }
  s += '<div class="grid" style="margin-top:12px" id="ppl">'+(L.map(function(x){
    return '<div class="card"><img class="ph" loading="lazy" alt="'+h(x.name)+'" src="'+h(x.image)+'"><h3>'+h(x.name)+'</h3><p class="spec"><span class="num">'+fmt(x.amount)+'</span> '+t("pp_unit")+'</p><div class="price num">'+fmt(x.price)+' <span class="usd">≈ '+usd(x.price)+'</span></div><div class="row"><button class="btn p" type="button" data-act="pp-buy" data-id="'+h(x.id)+'">'+t("buy")+'</button>'+(isPP()?' <button class="btn sm" type="button" data-act="pp-up" data-id="'+h(x.id)+'">↑ '+t("pp_up")+'</button> <button class="btn sm bad" type="button" data-act="pp-del" data-id="'+h(x.id)+'">'+t("del")+'</button>':"")+'</div></div>'; }).join("")||'<p class="note">'+t("pp_empty")+'</p>')+'</div>';
  window.__PP = L; v.innerHTML = s;
  if($("ppcf")) $("ppcf").addEventListener("submit",async function(e){
    e.preventDefault();
    var rows = PPK.map(function(k){ return {k:k[0],value:$("ppv-"+k[0]).value.trim(),holder:$("pph-"+k[0]).value.trim(),updated_at:new Date().toISOString()}; });
    var r2 = await sb.from("pp_cards").upsert(rows); if(r2.error){ toast(errMsg(r2.error)); return; } toast(t("saved"));
  });
  if($("ppaf")) $("ppaf").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("pperr"); er.textContent = "";
    try{
      var f = $("ppi").files[0]; if(!f){ er.textContent = t("pp_need_img"); return; }
      var bl = window.OxEdit ? await window.OxEdit.open(f,{w:1000}) : await compress(f,1000); if(!bl) return;
      var p = SESS.user.id+"/pp-"+rid()+".jpg", up = await sb.storage.from("photos").upload(p,bl,{contentType:"image/jpeg"}); if(up.error) throw up.error;
      var url = sb.storage.from("photos").getPublicUrl(p).data.publicUrl;
      var r3 = await sb.from("pp_items").insert({name:$("ppn").value.trim(),amount:+$("ppa").value,price:+$("ppp").value,image:url}); if(r3.error) throw r3.error;
      toast(t("ok")); render();
    }catch(x){ er.textContent = errMsg(x); }
  });
}
function ppDlg(){
  var it = PPB.it, st = PPB.step, head = '<h3>'+h(it.name)+'</h3><p><b class="num">'+fmt(it.amount)+'</b> '+t("pp_unit")+' · <b class="num">'+fmt(it.price)+'</b> ≈ '+usd(it.price)+'</p>';
  if(st===1){
    openDlg(head+'<div class="card" style="border-color:#FFB43A"><h4>'+t("pp_g_t")+'</h4><ol><li>'+t("pp_g1")+'</li><li><b>'+t("pp_g2")+'</b></li></ol><p><b>'+t("pp_g3")+'</b></p></div><button class="btn p wide" type="button" data-act="pp-read">'+t("pp_read")+'</button>'); return;
  }
  if(st===2){
    var K = PPK.filter(function(k){ return PPC[k[0]] && PPC[k[0]].value; });
    if(!K.length){ openDlg(head+'<p class="err">'+t("pp_nocard")+'</p>'); return; }
    if(!K.some(function(k){ return k[0]===PPB.m; })) PPB.m = K[0][0];
    var c = PPC[PPB.m], amt = PPB.m==="uzs" ? fmt(it.price)+" UZS" : usd(it.price);
    openDlg(head+'<div class="row">'+K.map(function(k){ return '<button class="btn sm '+(PPB.m===k[0]?"p":"")+'" type="button" data-act="pp-m" data-id="'+k[0]+'">'+k[0].toUpperCase()+'</button>'; }).join("")+'</div>'+
      '<div class="card"><p class="note">'+t("pp_pay_t")+': <b class="num">'+amt+'</b></p><p class="num" style="font-size:18px;overflow-wrap:anywhere">'+h(c.value)+'</p>'+(c.holder?'<p class="note">'+h(c.holder)+'</p>':"")+'<button class="btn sm" type="button" data-act="pcopy" data-id="'+h(c.value)+'">'+t("copy")+'</button></div>'+
      '<p class="note"><b>'+t("pp_g2")+'</b></p><button class="btn p wide" type="button" data-act="pp-paid">'+t("pp_paid")+'</button>'); return;
  }
  openDlg(head+'<div class="card" style="border-color:#FFB43A"><p><b>'+t("pp_done_t")+'</b></p><p class="note">'+t("pp_done_d")+'</p><div class="row"><button class="btn p" type="button" data-act="pp-chat" data-id="buy">'+t("pp_msg")+'</button> <a class="btn" target="_blank" rel="noopener" href="https://t.me/OXYGEN_PP">Telegram</a></div></div>');
}

/* ---------- GARANDLAR ---------- */
async function vGarant(v){
  var r = await sb.from("garants").select("*").order("pos",{ascending:false}).order("created_at",{ascending:true}), L = r.data||[];
  v.innerHTML = '<h2>GARANDLAR</h2><div class="garg">'+(L.map(function(g){
    return '<a class="gar" target="_blank" rel="noopener noreferrer" href="'+h(safeUrl(g.link))+'"><span class="gav">'+(g.avatar?'<img alt="" loading="lazy" src="'+h(g.avatar)+'">':'<b>'+h((g.name||"?").charAt(0).toUpperCase())+'</b>')+'</span><span class="gnm">'+h(g.name)+'</span></a>'; }).join("")||'<p class="note">Hozircha garandlar yo\'q.</p>')+'</div>';
}
async function aGarant(b){
  var r = await sb.from("garants").select("*").order("pos",{ascending:false}).order("created_at",{ascending:true}), L = r.data||[];
  if(r.error){ b.innerHTML = '<p class="err">'+h(errMsg(r.error))+' (v15.sql ni Run qiling)</p>'; return; }
  b.innerHTML = '<h3>Garand qo\'shish</h3><div class="card"><form id="gf" class="fl" style="grid-template-columns:1fr"><label><span>1) Blogerning linki (YouTube kanal)</span><input id="gl" type="url" required maxlength="300" placeholder="https://youtube.com/@..."></label><label><span>2) Blogerning profil rasmi</span><input id="gp" type="file" accept="image/*" required></label><label><span>3) Blogerning nomi (faoliyat nomi)</span><input id="gn" required maxlength="80"></label><p class="err" id="gerr"></p><button class="btn p" type="submit">Qo\'shish</button></form></div>'+
    '<h4>Garandlar</h4>'+(L.length?'<div class="garg">'+L.map(function(g){ return '<div class="gar"><span class="gav">'+(g.avatar?'<img alt="" src="'+h(g.avatar)+'">':'<b>'+h((g.name||"?").charAt(0))+'</b>')+'</span><span class="gnm">'+h(g.name)+'</span><button class="btn sm bad" type="button" data-act="gar-del" data-id="'+g.id+'">'+t("del")+'</button></div>'; }).join("")+'</div>':'<p class="note">Hozircha yo\'q.</p>');
  $("gf").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("gerr"); er.textContent = "";
    try{
      var link = $("gl").value.trim(); if(!/^https?:\/\//i.test(link)){ er.textContent = "Link https:// bilan boshlansin."; return; }
      var f = $("gp").files[0]; if(!f) return;
      var bl = window.OxEdit ? await window.OxEdit.open(f,{ratio:1,w:512,round:true}) : await compress(f,512); if(!bl) return;
      var p = SESS.user.id+"/garant-"+rid()+".jpg", up = await sb.storage.from("photos").upload(p,bl,{contentType:"image/jpeg"}); if(up.error) throw up.error;
      var url = sb.storage.from("photos").getPublicUrl(p).data.publicUrl;
      var x = await sb.from("garants").insert({name:$("gn").value.trim(),link:link,avatar:url}); if(x.error) throw x.error;
      toast(t("ok")); render();
    }catch(x){ er.textContent = errMsg(x); }
  });
}

/* ---------- PUL ISHLASH ---------- */
var EB = null;
var EST = {yangi:["Tekshirilmoqda","warn"],"1k":["1K bo'ldi","ok"],tolandi:["To'landi","ok"],rad:["Rad etildi","bad"]};
function okLink(u,k){ var re = {yt:/^https?:\/\/(?:[a-z0-9-]+\.)*(youtube\.com|youtu\.be)\//i, ig:/^https?:\/\/(?:[a-z0-9-]+\.)*instagram\.com\//i, tt:/^https?:\/\/(?:[a-z0-9-]+\.)*tiktok\.com\//i}[k]; return re.test(u); }
function safeUrl(u){ return /^https?:\/\//i.test(u||"") ? u : "#"; }
async function vEarn(v){
  var r = await sb.from("earn_ads").select("*").order("pos",{ascending:false}).order("created_at",{ascending:false}), L = r.data||[], mine = [], card = {};
  if(SESS){
    var m = await sb.from("earn_links").select("*").eq("user_id",SESS.user.id).order("created_at",{ascending:false}); mine = m.data||[];
    var c = await sb.from("earn_cards").select("*").eq("user_id",SESS.user.id).maybeSingle(); card = c.data||{};
  }
  var AD = {}; L.forEach(function(x){ AD[x.id] = x; });
  var s = '<h2>PUL ISHLASH</h2><div class="card earnh"><div class="earnt">HAR BITTA 1K TOMOSHA UCHUN 0.01 SENT</div><p class="note">1K tomosha = 0.01 sent, 2K = 0.02 sent, 4K = 0.04 sent. Har bir to\'liq 1K uchun 0.01 sent qo\'shiladi.</p><p>Bizning reklama videoni qisqa videongizning o\'rtasiga qo\'shing va YouTube, Instagram yoki TikTok\'ga joylang.</p></div>';
  s += '<h3 style="margin-top:14px">Reklama videolar</h3><div class="grid">'+(L.map(function(x){
    return '<div class="card"><video class="avd" controls preload="metadata" playsinline src="'+h(x.video)+'"></video>'+(x.title?'<h3>'+h(x.title)+'</h3>':"")+'<button class="btn p wide" type="button" data-act="earn-start" data-id="'+h(x.id)+'">BOSHLASH !</button></div>'; }).join("")||'<p class="note">Hozircha reklama video yo\'q.</p>')+'</div>';
  if(mine.length) s += '<div class="card" style="margin-top:14px"><h3>Mening ulangan videolarim</h3>'+mine.map(function(x){ var st = EST[x.status]||EST.yangi; return '<p><b>'+h((AD[x.ad_id]||{}).title||"Reklama")+'</b> <span class="chip '+st[1]+'">'+st[0]+'</span>'+(x.status==="yangi"?' <button class="btn sm bad" type="button" data-act="earn-del" data-id="'+x.id+'">'+t("del")+'</button>':"")+'</p>'; }).join("")+'</div>';
  s += '<div class="card" style="margin-top:14px"><h3>Karta sozlamalari</h3><p class="note">Pul shu kartaga o\'tkaziladi. Faqat 2 ta karta kiritiladi.</p>'+(SESS?'<form id="ecf" class="fl" style="grid-template-columns:1fr"><label><span>1. O\'zbek milliy kartasi (UzCard / Humo)</span><input id="ec1" inputmode="numeric" maxlength="23" placeholder="8600 0000 0000 0000" value="'+h(card.uz||"")+'"></label><label><span>2. VISA karta</span><input id="ec2" inputmode="numeric" maxlength="23" placeholder="4000 0000 0000 0000" value="'+h(card.visa||"")+'"></label><label><span>Karta egasining ismi</span><input id="ec3" maxlength="80" value="'+h(card.holder||"")+'"></label><p class="err" id="ecerr"></p><button class="btn p" type="submit">Saqlash</button></form>':'<button class="btn p" type="button" data-act="auth" data-id="in">'+t("login")+'</button>')+'</div>';
  s += '<p class="note" style="margin-top:12px">Hamma narsani tugatib, link ulangach va videongiz 1K tomoshaga yetganda, Telegram orqali ogohlantiriladi.</p>';
  window.__EARN = L; v.innerHTML = s;
  if($("ecf")) $("ecf").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("ecerr"); er.textContent = "";
    var pl = {user_id:SESS.user.id,uz:$("ec1").value.trim(),visa:$("ec2").value.trim(),holder:$("ec3").value.trim(),updated_at:new Date().toISOString()};
    if(!pl.uz && !pl.visa){ er.textContent = "Kamida bitta karta raqamini kiriting."; return; }
    var x = await sb.from("earn_cards").upsert(pl); if(x.error){ er.textContent = errMsg(x.error); return; } toast(t("saved"));
  });
}
function earnDlg(){
  var ad = EB.ad, head = '<h3>'+h(ad.title||"Reklama")+'</h3>';
  if(EB.step===0){
    openDlg(head+'<div class="card" style="border-color:#FFB43A"><p><b>QOIDA:</b> BIRINCHI BO\'LIB REKLAMA VIDEONI YUKLAB OLING VA UNI YT/INSTAGRAMGA QO\'YMOQCHI BO\'LGAN QISQA VIDEONGIZNING O\'RTASIGA REKLAMA TARZIDA QO\'SHING.</p><a class="btn sm" target="_blank" rel="noopener" download href="'+h(ad.video)+'">Reklama videoni yuklab olish</a></div><label style="flex-direction:row;gap:8px;align-items:flex-start;margin:10px 0"><input type="checkbox" id="eok" style="margin-top:4px"><span>O\'qib chiqdim</span></label><button class="btn p wide" type="button" data-act="earn-go">BOSHLASH</button>');
    return;
  }
  openDlg(head+'<p><b>YT VA INSTAGRAMGA QO\'YGAN VIDEOINGIZ LINKINI ULANG</b></p><form id="elf" class="fl" style="grid-template-columns:1fr"><label><span>YouTube link</span><input id="el1" type="url" maxlength="300" placeholder="https://youtube.com/shorts/..."></label><label><span>Instagram link</span><input id="el2" type="url" maxlength="300" placeholder="https://instagram.com/reel/..."></label><label><span>TikTok link</span><input id="el3" type="url" maxlength="300" placeholder="https://tiktok.com/@.../video/..."></label><label><span>Telegram (ogohlantirish uchun)</span><input id="el4" required maxlength="40" placeholder="@username"></label><p class="note">Kamida bitta link kiriting. Linkni faqat adminlar ko\'ra oladi.</p><p class="err" id="elerr"></p><button class="btn p wide" type="submit">Ulash</button></form>');
  $("elf").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("elerr"); er.textContent = "";
    var yt = $("el1").value.trim(), ig = $("el2").value.trim(), tt = $("el3").value.trim(), tg = $("el4").value.trim();
    if(!yt && !ig && !tt){ er.textContent = "Kamida bitta link kiriting."; return; }
    if(yt && !okLink(yt,"yt")){ er.textContent = "YouTube link noto'g'ri."; return; }
    if(ig && !okLink(ig,"ig")){ er.textContent = "Instagram link noto'g'ri."; return; }
    if(tt && !okLink(tt,"tt")){ er.textContent = "TikTok link noto'g'ri."; return; }
    var x = await sb.from("earn_links").insert({user_id:SESS.user.id,ad_id:ad.id,yt:yt,ig:ig,tt:tt,tg:tg});
    if(x.error){ er.textContent = /duplicate|unique/i.test(x.error.message||"") ? "Bu reklama uchun linkingiz allaqachon ulangan." : errMsg(x.error); return; }
    closeDlg(); toast("Link ulandi. Tekshirilgach Telegram orqali xabar beramiz."); render();
  });
}
async function aEarn(b){
  var ra = await sb.from("earn_ads").select("*").order("pos",{ascending:false}).order("created_at",{ascending:false}), L = ra.data||[];
  if(ra.error){ b.innerHTML = '<p class="err">'+h(errMsg(ra.error))+' (v14.sql ni Run qiling)</p>'; return; }
  var rl = await sb.from("earn_links").select("*").order("created_at",{ascending:false}).limit(300), K = rl.data||[], ids = K.map(function(x){ return x.user_id; });
  var pr = ids.length ? await sb.from("profiles").select("id,name,email").in("id",ids) : {data:[]}, P = {}; (pr.data||[]).forEach(function(p){ P[p.id] = p; });
  var cr = ids.length ? await sb.from("earn_cards").select("*").in("user_id",ids) : {data:[]}, C = {}; (cr.data||[]).forEach(function(c){ C[c.user_id] = c; });
  var AD = {}; L.forEach(function(x){ AD[x.id] = x; });
  var can = perm("ads"), lk = function(u,n){ return u ? '<a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+h(safeUrl(u))+'">'+n+'</a> ' : ""; };
  b.innerHTML = '<h3>PUL ISHLASH BOSHQARUVI</h3>'+
    (can?'<div class="card"><h4>Yangi reklama video</h4><form id="eaf" class="fl" style="grid-template-columns:1fr"><label><span>Video (1 GB gacha, MP4 / H.264 formatda)</span><input id="eav" type="file" accept="video/*" required></label><label><span>Nomi</span><input id="eat" maxlength="120"></label><div class="vp" id="evp" hidden><i></i></div><p class="note" id="evn"></p><p class="err" id="eaerr"></p><button class="btn p" type="submit">Qo\'shish</button></form></div>':"")+
    '<h4>Reklama videolar</h4>'+(L.length?'<div class="grid">'+L.map(function(x){ return '<div class="card"><video class="avd" controls preload="metadata" playsinline src="'+h(x.video)+'"></video><p><b>'+h(x.title||"Nomsiz")+'</b></p>'+(can?'<button class="btn sm bad" type="button" data-act="earn-adel" data-id="'+x.id+'">'+t("del")+'</button>':"")+'</div>'; }).join("")+'</div>':'<p class="note">Hozircha yo\'q.</p>')+
    '<h4>Ulangan linklar</h4>'+(K.length?'<div class="tw"><table><tr><th>Sana</th><th>Foydalanuvchi</th><th>Reklama</th><th>Linklar</th><th>Telegram</th><th>Karta</th><th>Holat</th></tr>'+K.map(function(x){ var p = P[x.user_id]||{}, c = C[x.user_id]||{}, st = EST[x.status]||EST.yangi;
      return '<tr><td>'+h(new Date(x.created_at).toLocaleDateString())+'</td><td>'+h(p.name||"")+'<br><small>'+h(p.email||"")+'</small></td><td>'+h((AD[x.ad_id]||{}).title||"")+'</td><td>'+lk(x.yt,"YouTube")+lk(x.ig,"Instagram")+lk(x.tt,"TikTok")+'</td><td>'+h(x.tg)+'</td><td><small>'+(c.uz?'UZ: '+h(c.uz)+'<br>':"")+(c.visa?'VISA: '+h(c.visa)+'<br>':"")+h(c.holder||"")+'</small></td><td><span class="chip '+st[1]+'">'+st[0]+'</span><br>'+["1k","tolandi","rad"].map(function(s2){ return '<button class="btn sm" type="button" data-act="earn-st" data-id="'+x.id+'|'+s2+'">'+EST[s2][0]+'</button>'; }).join(" ")+'</td></tr>'; }).join("")+'</table></div>':'<p class="note">Hozircha link ulanmagan.</p>');
  if($("eaf")) $("eaf").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("eaerr"); er.textContent = "";
    try{
      var f = $("eav").files[0]; if(!f) return; if(f.size>1073741824){ er.textContent = t("vid_1g"); return; }
      var url = await upVideo(f,function(p){ $("evp").hidden = false; $("evp").firstChild.style.width = p+"%"; $("evn").textContent = t("vid_up")+" "+p+"%"; });
      var x = await sb.from("earn_ads").insert({title:$("eat").value.trim(),video:url}); if(x.error) throw x.error;
      toast(t("ok")); render();
    }catch(x){ er.textContent = errMsg(x); }
  });
}

/* ---------- rent (ijara akkauntlar) ---------- */
var RB = null, RC = {};
function isRent(){ return !!(ME && !ME.banned && (ME.rent_admin || ME.role==="owner")); }
function cdTxt3(ms){ if(ms<0) ms = 0; var s = Math.floor(ms/1000), hh = Math.floor(s/3600), m = Math.floor(s/60)%60, ss = s%60, p = function(n){ return (n<10?"0":"")+n; }; return p(hh)+":"+p(m)+":"+p(ss); }
function cdH(end,label){ return '<div class="cdb"><p class="note">'+label+'</p><div class="cdt num" data-h="1" data-end="'+end+'">'+cdTxt3(end-Date.now())+'</div></div>'; }
async function vRent(v){
  var r = await sb.from("rent_items").select("*").order("pos",{ascending:false}).order("created_at",{ascending:false}), L = r.data||[];
  var O = []; if(SESS){ var so = await sb.from("rent_orders").select("*").order("created_at",{ascending:false}).limit(300); O = so.data||[]; }
  var me = SESS ? SESS.user.id : "", now = Date.now(), IT = {}; L.forEach(function(x){ IT[x.id] = x; });
  if(isRent()) await names(O.map(function(o){ return o.user_id; }));
  var s = '<h2>Ijara akkauntlar</h2><p class="lead">Akkauntlarni soatlab ijaraga oling. Videoni ko\'ring, akkauntni tanlang, to\'lang. To\'lov tasdiqlangach vaqt hisoblanadi.</p>';
  s += '<div class="card"><h3>Ijara admini bilan bog\'lanish</h3><p class="note">Savol yoki muammo bo\'lsa, adminga yozing.</p><div class="row"><button class="btn p" type="button" data-act="rent-chat">Admin bilan chat (sayt)</button> <a class="btn" target="_blank" rel="noopener" href="https://t.me/oxygen_umidxan">Telegram</a></div></div>';
  var mine = O.filter(function(o){ return o.user_id===me; });
  var act = mine.filter(function(o){ return o.status==="faol" && new Date(o.ends_at).getTime()>now; }), pend = mine.filter(function(o){ return o.status==="kutilmoqda"; });
  if(act.length || pend.length){
    s += '<div class="card" style="margin-top:10px;border-color:var(--cy)"><h3>Mening ijaralarim</h3>'+act.map(function(o){ return '<p><b>'+h((IT[o.item_id]||{}).name||"Akkaunt")+'</b></p>'+cdH(new Date(o.ends_at).getTime(),"Akkauntda qolgan vaqtingiz:"); }).join("")+
      pend.map(function(o){ return '<p><b>'+h((IT[o.item_id]||{}).name||"Akkaunt")+'</b> · '+o.hours+' soat · <span class="chip warn">to\'lov tekshirilmoqda</span></p>'; }).join("")+'</div>';
  }
  if(isRent()){
    var cr = await sb.from("rent_cards").select("*"); RC = {}; (cr.data||[]).forEach(function(c){ RC[c.k] = c; });
    var pw = O.filter(function(o){ return o.status==="kutilmoqda"; }), ac = O.filter(function(o){ return o.status==="faol" && new Date(o.ends_at).getTime()>now; });
    s += '<div class="card" style="margin-top:10px;border-color:var(--cy)"><h3>Ijara admini paneli</h3><h4>To\'lov kartalari</h4><form id="rcf" class="fl" style="grid-template-columns:1fr">'+PPK.map(function(k){ var c = RC[k[0]]||{}; return '<label><span>'+k[0].toUpperCase()+' · '+t(k[1])+'</span><input id="rcv-'+k[0]+'" maxlength="120" value="'+h(c.value||"")+'"></label><label><span>'+t("pp_holder")+'</span><input id="rch-'+k[0]+'" maxlength="80" value="'+h(c.holder||"")+'"></label>'; }).join("")+'<button class="btn p" type="submit">'+t("pp_save")+'</button></form>'+
      '<h4>To\'lov kutayotganlar</h4>'+(pw.length?'<div class="tw"><table><tr><th>Kim</th><th>Akkaunt</th><th>Soat</th><th>Summa</th><th></th></tr>'+pw.map(function(o){ return '<tr><td>'+h(nm(o.user_id))+'</td><td>'+h((IT[o.item_id]||{}).name||"")+'</td><td>'+o.hours+'</td><td>'+fmt(o.amount)+'</td><td><button class="btn sm ok" type="button" data-act="rent-ok" data-id="'+o.id+'">Qabul qilish</button> <button class="btn sm bad" type="button" data-act="rent-no" data-id="'+o.id+'">Rad etish</button></td></tr>'; }).join("")+'</table></div>':'<p class="note">Hozircha yo\'q.</p>')+
      '<h4>Hozir ijarada</h4>'+(ac.length?ac.map(function(o){ return '<p><b>'+h(nm(o.user_id))+'</b> · '+h((IT[o.item_id]||{}).name||"")+'</p>'+cdH(new Date(o.ends_at).getTime(),"Shu vaqtdan keyin uni akkauntdan chiqarib tashlang:"); }).join(""):'<p class="note">Hozircha yo\'q.</p>')+
      '<h4>Yangi akkaunt (video) qo\'shish</h4><form id="raf" class="fl" style="grid-template-columns:1fr"><label><span>Video (1 GB gacha, MP4 / H.264 formatda)</span><input id="rav" type="file" accept="video/*" required></label><label><span>Nomi</span><input id="ran" maxlength="80" required></label><label><span>Narxi, 1 soat uchun (so\'m)</span><input id="rap" type="number" min="1000" max="150000000" step="500" required></label><div class="vp" id="rvp" hidden><i></i></div><p class="note" id="rvn"></p><p class="err" id="raerr"></p><button class="btn p" type="submit">Qo\'shish</button></form></div>';
  }
  s += '<div class="grid" style="margin-top:12px">'+(L.map(function(x){
    var busy = x.rented_until && new Date(x.rented_until).getTime()>now;
    return '<div class="card"><video class="avd" controls preload="metadata" playsinline src="'+h(x.video)+'"></video><h3>'+h(x.name)+'</h3><div class="price num">'+fmt(x.price_hour)+' <span class="usd">≈ '+usd(x.price_hour)+'</span> <small>/ soat</small></div>'+
      (busy?cdH(new Date(x.rented_until).getTime(),"Band. Akkaunt shuncha vaqtdan keyin bo'shaydi:"):'<span class="chip ok">Bo\'sh</span>')+
      '<div class="row">'+(busy?'<button class="btn" type="button" disabled>Band</button>':'<button class="btn p" type="button" data-act="rent-buy" data-id="'+h(x.id)+'">Ijaraga olish</button>')+(isRent()?' <button class="btn sm" type="button" data-act="rent-up" data-id="'+h(x.id)+'">↑ '+t("pp_up")+'</button> <button class="btn sm bad" type="button" data-act="rent-del" data-id="'+h(x.id)+'">'+t("del")+'</button>':"")+'</div></div>'; }).join("")||'<p class="note">Hozircha ijara akkauntlar yo\'q.</p>')+'</div>';
  window.__RENT = L; v.innerHTML = s; cdStart();
  if($("rcf")) $("rcf").addEventListener("submit",async function(e){
    e.preventDefault();
    var rows = PPK.map(function(k){ return {k:k[0],value:$("rcv-"+k[0]).value.trim(),holder:$("rch-"+k[0]).value.trim(),updated_at:new Date().toISOString()}; });
    var r2 = await sb.from("rent_cards").upsert(rows); if(r2.error){ toast(errMsg(r2.error)); return; } toast(t("saved"));
  });
  if($("raf")) $("raf").addEventListener("submit",async function(e){
    e.preventDefault(); var er = $("raerr"); er.textContent = "";
    try{
      var f = $("rav").files[0]; if(!f) return; if(f.size>1073741824){ er.textContent = t("vid_1g"); return; }
      var url = await upVideo(f,function(p){ $("rvp").hidden = false; $("rvp").firstChild.style.width = p+"%"; $("rvn").textContent = t("vid_up")+" "+p+"%"; });
      var r3 = await sb.from("rent_items").insert({name:$("ran").value.trim(),video:url,price_hour:+$("rap").value}); if(r3.error) throw r3.error;
      toast(t("ok")); render();
    }catch(x){ er.textContent = errMsg(x); }
  });
}
function rentDlg(){
  var it = RB.it, st = RB.step, tot = it.price_hour*RB.h, head = '<h3>'+h(it.name)+'</h3>';
  if(st===0){
    openDlg(head+'<label><span>Necha soatga ijaraga olasiz?</span><input id="rh" type="number" min="1" max="720" step="1" value="'+RB.h+'"></label><div class="row">'+[1,3,6,12,24].map(function(x){ return '<button class="btn sm" type="button" data-act="rent-h" data-id="'+x+'">'+x+' soat</button>'; }).join(" ")+'</div><p class="price num" id="rtot">'+fmt(tot)+' <span class="usd">≈ '+usd(tot)+'</span></p><button class="btn p wide" type="button" data-act="rent-go">Davom etish</button>');
    $("rh").oninput = function(){ var v = Math.max(1,Math.min(720,Math.round(+this.value)||1)); RB.h = v; $("rtot").innerHTML = fmt(it.price_hour*v)+' <span class="usd">≈ '+usd(it.price_hour*v)+'</span>'; };
    return;
  }
  head += '<p><b>'+RB.h+' soat</b> · <b class="num">'+fmt(tot)+'</b> ≈ '+usd(tot)+'</p>';
  if(st===1){
    openDlg(head+'<div class="card" style="border-color:#FFB43A"><h4>To\'lov qo\'llanmasi</h4><ol><li>Keyingi oynada ko\'rsatilgan kartaga to\'lang.</li><li><b>To\'lov chekini (skrinshot) adminga yuborish MAJBURIY. Chek bo\'lmasa akkaunt berilmaydi.</b></li><li>Chekni sayt chati yoki Telegram orqali yuborasiz.</li><li>To\'lov tekshirilib qabul qilingach, ijara vaqti teskari sanay boshlaydi.</li></ol></div><button class="btn p wide" type="button" data-act="rent-read">O\'qidim</button>'); return;
  }
  if(st===2){
    var K = PPK.filter(function(k){ return RC[k[0]] && RC[k[0]].value; });
    if(!K.length){ openDlg(head+'<p class="err">Admin hali to\'lov kartalarini kiritmagan. Keyinroq urinib ko\'ring.</p>'); return; }
    if(!K.some(function(k){ return k[0]===RB.m; })) RB.m = K[0][0];
    var c = RC[RB.m], amt = RB.m==="uzs" ? fmt(tot)+" UZS" : usd(tot);
    openDlg(head+'<div class="row">'+K.map(function(k){ return '<button class="btn sm '+(RB.m===k[0]?"p":"")+'" type="button" data-act="rent-m" data-id="'+k[0]+'">'+k[0].toUpperCase()+'</button>'; }).join("")+'</div><div class="card"><p class="note">To\'lov summasi: <b class="num">'+amt+'</b></p><p class="num" style="font-size:18px;overflow-wrap:anywhere">'+h(c.value)+'</p>'+(c.holder?'<p class="note">'+h(c.holder)+'</p>':"")+'<button class="btn sm" type="button" data-act="pcopy" data-id="'+h(c.value)+'">'+t("copy")+'</button></div><p class="note"><b>Chek (skrinshot) yuborish majburiy.</b></p><button class="btn p wide" type="button" data-act="rent-paid">To\'lov qildim</button>'); return;
  }
  openDlg(head+'<div class="card" style="border-color:#FFB43A"><p><b>Endi to\'lov chekini adminga yuboring</b></p><p class="note">Quyidagi usullardan birini tanlang. Admin to\'lovni tekshirib qabul qilgach, vaqtingiz sanalishni boshlaydi.</p><div class="row"><button class="btn p" type="button" data-act="rent-chat" data-id="order">Sayt orqali yuborish</button> <a class="btn" target="_blank" rel="noopener" href="https://t.me/oxygen_umidxan">Telegram orqali yuborish</a></div></div>');
}

/* ---------- rules ---------- */
var RULES = [
 ["1) AKKAUNT SOTAYOTGANLAR UCHUN ‼️",["Akkauntingiz kanalga qo'yilgandan keyin «e aka akkauntimni sota olmayman, uzr» degan gap qilmang. Kanalga qo'yib beraman, jiddiy bo'ling ✨","Agar akkauntingizni sotib qo'ysangiz, boshqa odamga sotganingizni ogohlantirish yodingizdan chiqmasin ‼️","Akkaunt kanalga qo'yilgandan keyin mas'uliyatli bo'ling: mijoz chiqsa, siz offline bo'lmasligingiz kerak ‼️","Va adminlardan doim so'rab turing ‼️"]],
 ["2) AKKAUNT SOTIB OLAYOTGANLAR UCHUN ‼️",["Akkauntga to'lov qildingiz, lekin akkaunt siz o'ylagandek chiqmadi va pulni qaytarmoqchisiz. Bunday paytda pulingizning faqat 50% qismi qaytariladi ‼️","Agar akkaunt smenadan (topshirishdan) AVVAL shu gapni aytsangiz, pulingiz qaytarilmaydi, o'rniga boshqa akkaunt qilib beriladi ‼️"]],
 ["3) AKKAUNTNI VAREANTGA (BO'LIB TO'LASHGA) OLAYOTGANLAR UCHUN ‼️",["Narxiga qarab ma'lum miqdorda pul qo'shiladi (ustama) ‼️","Siz akkauntni ma'lum muddatga variantga oldingiz. Shu muddat ichida pulni to'liq to'lamasangiz, pulingiz kuyadi (berilgan muddatdan 1 soniya kechiksa ham) ‼️","Har 10 (yoki 7) kunda pul tashlab berishingiz kerak. Akkauntni olgan muddatingizdan boshlab yarmigacha akkaunt pulining yarmini to'lagan bo'lishingiz kerak. Qilmasangiz, akkauntdan chiqarib yuborilasiz va to'liq to'lamaguningizcha akkauntga kira olmaysiz. Bu imkoniyat faqat akkaunt berilgan vaqtgacha bo'ladi 👎","Variantga olib, akkauntda o'ynab yurgan bo'lsangiz va pulni qaytarmoqchi bo'lsangiz, buning iloji umuman yo'q, o'rniga akkaunt ham qilib berilmaydi ‼️"]],
 ["4) AKKAUNTNI SMENA QILISHDAN AVVAL TO'LIQ O'QING ‼️",["Akkauntni smena qilishdan avval nimaga ulangan bo'lsa (Google / Facebook / Twitter / Apple), shuni UNLINK qiling, ya'ni uzib tashlang ‼️","Agar akkauntingizda shularni qilmasdan smena qilib bersangiz, akkauntingiz 7 kun banga kirib qoladi 💥","Bu degani pulingizni 7 kundan keyin olasiz ‼️","«Bilmagan edim, ko'rmagan edim» degan gaplar o'tmaydi ‼️","Pulingizni faqat TO'LIQ smenadan keyin olasiz ‼️"]]
];
function rulesHTML(){ return RULES.map(function(r){ return '<h4>'+h(r[0])+'</h4><ul class="rl">'+r[1].map(function(x){ return '<li>'+h(x)+'</li>'; }).join("")+'</ul>'; }).join(""); }
var RCB = null;
function rulesDlg(cb){
  RCB = cb;
  openDlg('<h3>'+t("rules_t")+'</h3><div class="rbox">'+rulesHTML()+'</div><label style="flex-direction:row;gap:8px;align-items:flex-start;margin:10px 0"><input type="checkbox" id="rok" style="margin-top:4px"><span>'+t("rules_ok")+'</span></label><button class="btn p wide" type="button" data-act="rules-go">'+t("rules_go")+'</button>');
}
function vRules(v){ v.innerHTML = '<h2>'+t("rules_t")+'</h2><div class="card">'+rulesHTML()+'</div>'; }

/* ---------- partner ---------- */
async function vPartner(v){
  var s = '<h2>'+t("pt_t")+'</h2><p class="lead">'+t("pt_lead")+'</p>';
  if(!SESS){ v.innerHTML = s+'<button class="btn p" data-act="auth" data-id="in">'+t("login")+'</button>'; return; }
  await loadPartners();
  if(PT[SESS.user.id]){ v.innerHTML = s+'<p class="chip ok">'+t("pt_is")+': <a href="#@'+h(PT[SESS.user.id].nick)+'">@'+h(PT[SESS.user.id].nick)+'</a></p>'; return; }
  var ap = await sb.from("applications").select("*").eq("user_id",SESS.user.id).maybeSingle();
  if(ap.data){ v.innerHTML = s+'<div class="card"><p class="chip warn">'+t("pt_wait")+'</p><p>@'+h(ap.data.nick)+'</p><p>'+t("pt_code",{c:SESS.user.id.slice(-6).toUpperCase()})+'</p></div>'; return; }
  v.innerHTML = s+'<form id="pf" class="fl" style="grid-template-columns:1fr;max-width:480px"><label><span>'+t("pt_nick")+'</span><input id="pn" required minlength="3" maxlength="24" pattern="[A-Za-z0-9_]+"></label><label><span>'+t("pt_chan")+'</span><input id="pc" required pattern="https://.+"></label><label><span>'+t("pt_bio")+'</span><textarea id="pb" maxlength="300" rows="3"></textarea></label><p class="err" id="perr"></p><button class="btn p" type="submit">'+t("pt_send")+'</button></form>';
  $("pf").addEventListener("submit",async function(e){
    e.preventDefault(); var nk = $("pn").value.trim(), nn = norm(nk), er = $("perr");
    var clash = Object.keys(PT).some(function(k){ var o = norm(PT[k].nick); return o===nn || lev(o,nn)<=1; });
    if(clash){ er.textContent = t("pt_taken"); return; }
    var r = await sb.from("applications").insert({user_id:SESS.user.id,nick:nk,channel:$("pc").value.trim(),bio:$("pb").value.trim()});
    if(r.error){ er.textContent = errMsg(r.error); return; } toast(t("ok")); render();
  });
}
async function vKanal(v){
  await loadPartners();
  var p = Object.keys(PT).map(function(k){ return PT[k]; }).filter(function(x){ return x.nick.toLowerCase()===String(arg).toLowerCase(); })[0];
  if(!p){ v.innerHTML = '<p>'+t("pt_nf")+'</p>'; return; }
  var r = await sb.from("accounts").select("*").eq("seller_id",p.id).eq("status","sotuvda");
  ACCS = r.data || [];
  v.innerHTML = '<h1>@'+h(p.nick)+' <span class="chip ok">'+t("pt_ver")+'</span></h1><p class="lead">'+h(p.bio||"")+'</p><div class="row">'+(/^https:\/\//.test(p.channel)?'<a class="btn" target="_blank" rel="noopener nofollow" href="'+h(p.channel)+'">'+t("pt_open")+'</a>':"")+'<button class="btn p" data-act="chat-pt" data-id="'+h(p.id)+'">'+t("pt_msg")+'</button></div><h2>'+t("nav_market")+'</h2><div class="grid">'+(ACCS.length?ACCS.map(accCard).join(""):'<p class="note">'+t("pt_none")+'</p>')+'</div>';
}

/* ---------- chat ---------- */
var CH = {cur:null,msgs:[],sig:"",open:false};
function thTitle(th){
  if(th.indexOf("sup:")===0) return isStaff()&&th.slice(4)!==(SESS&&SESS.user.id) ? "Yordam: "+nm(th.slice(4)) : t("support");
  var p = th.split(":");
  if(p[0]==="dm") return "Akkaunt "+p[1]+" · "+nm(p[2]);
  if(p[0]==="sr") return "Sotish · "+nm(p[1]===(SESS&&SESS.user.id)?p[2]:p[1]);
  if(p[0]==="pp") return (isPP() && p[1]!==(SESS&&SESS.user.id)) ? "PP · "+nm(p[1]) : t("pp_admin_n");
  if(p[0]==="rt") return (isRent() && p[1]!==(SESS&&SESS.user.id)) ? "Ijara · "+nm(p[1]) : "Ijara admini";
  if(p[0]==="pt") return (PT[p[1]]?"@"+PT[p[1]].nick:"Hamkor")+" · "+nm(p[2]);
  return th;
}
async function vChat(v){
  if(!SESS){ v.innerHTML = '<p>'+t("need_login")+'</p><button class="btn p" data-act="auth" data-id="in">'+t("login")+'</button>'; return; }
  await loadPartners(); CH.sig = "";
  v.innerHTML = '<h2>'+t("chat_t")+'</h2><p class="note">'+t("chat_warn")+'</p><div class="cols tg'+(CH.open?" open":"")+'" id="tgw"><div id="ths"></div><div id="conv"></div></div>';
  await chatRefresh(true); poll = setInterval(function(){ chatRefresh(false); },3000);
}
function hm(d){ var x = new Date(d); return ("0"+x.getHours()).slice(-2)+":"+("0"+x.getMinutes()).slice(-2); }
function peerOf(th,ms){
  var me = SESS.user.id, p = th.split(":");
  if(p[0]==="sup" && p[1]!==me) return p[1];
  if(p[0]==="pp" && p[1]!==me) return p[1];
  if(p[0]==="rt" && p[1]!==me) return p[1];
  if(p[0]==="sr") return p[1]!==me ? p[1] : p[2];
  for(var i=ms.length-1;i>=0;i--) if(ms[i].sender!==me) return ms[i].sender;
  return null;
}
function unread(th){ return CH.msgs.filter(function(m){ return m.thread===th && m.sender!==SESS.user.id && !m.read_at; }).length; }
async function chatRefresh(first){
  var r = await sb.from("messages").select("*").order("id",{ascending:false}).limit(500);
  var rows = (r.data||[]).reverse(), ths = {}, my = "sup:"+SESS.user.id;
  ths[my] = 1; rows.forEach(function(m){ ths[m.thread] = 1; });
  if(CH.cur && !ths[CH.cur]) ths[CH.cur] = 1;
  var ids = []; Object.keys(ths).forEach(function(k){ k.split(":").forEach(function(x){ if(x.length>20) ids.push(x); }); });
  rows.forEach(function(m){ ids.push(m.sender); });
  await names(ids);
  if(!CH.cur) CH.cur = my;
  CH.msgs = rows;
  if(!$("ths")) return;
  var by = {}; rows.forEach(function(m){ (by[m.thread] = by[m.thread]||[]).push(m); });
  var order = Object.keys(ths).sort(function(x,y){ var lx = by[x] ? by[x][by[x].length-1].id : 0, ly = by[y] ? by[y][by[y].length-1].id : 0; return ly-lx; });
  CH.by = by;
  $("ths").innerHTML = order.map(function(k){
    var ms = by[k]||[], l = ms[ms.length-1], pe = peerOf(k,ms), u = k===CH.cur ? 0 : unread(k), fl = isStaff() && ms.some(function(m){ return m.flag; });
    var pv = l ? (l.media ? (l.mtype==="video"?"🎬 ":"📷 ")+(l.body||"") : l.body) : t("nomsg");
    var nmx = pe ? nm(pe) : thTitle(k), kind = pe ? thTitle(k) : "";
    return '<button class="th2 '+(k===CH.cur?"on":"")+'" data-act="th" data-id="'+h(k)+'">'+(pe?mav(pe):'<span class="mav big">✉</span>')+'<span class="tb"><span class="t1"><b>'+h(nmx)+(fl?" ⚑":"")+'</b><small>'+(l?hm(l.created_at):"")+'</small></span><span class="t2"><span class="pv">'+(kind?'<em>'+h(kind)+'</em> · ':"")+(l&&l.sender===SESS.user.id?'<i class="tk '+(l.read_at?"rd":"")+'">'+(l.read_at?"✓✓":"✓")+'</i> ':"")+h(String(pv).slice(0,60))+'</span>'+(u?'<b class="bdg">'+u+'</b>':"")+'</span></span></button>';
  }).join("");
  drawConv(first);
  if(unread(CH.cur)) sb.rpc("mark_read",{t:CH.cur}).then(function(){ });
}
function mav(id,nmx){ var u = AVT[id]; return u ? '<img class="mav" alt="" src="'+h(u)+'">' : '<span class="mav">'+h(String(NAMES[id]||nmx||"?").charAt(0).toUpperCase())+'</span>'; }
function msgHTML(m){
  var me = m.sender===SESS.user.id, md = "";
  if(m.media) md = m.mtype==="video" ? '<video class="mm" controls preload="metadata" src="'+h(m.media)+'"></video>' : '<a href="'+h(m.media)+'" target="_blank" rel="noopener"><img class="mm" loading="lazy" alt="" src="'+h(m.media)+'"></a>';
  var tick = me ? '<i class="tk '+(m.read_at?"rd":"")+'">'+(m.read_at?"✓✓":"✓")+'</i>' : "";
  return '<div class="mrow '+(me?"me":"")+'">'+(me?"":mav(m.sender,m.sender_name))+'<div class="msg '+(me?"me":"")+(m.flag&&isStaff()?" fl":"")+'">'+(me?"":'<small>'+h(m.is_staff?"Administrator":(NAMES[m.sender]||m.sender_name||""))+'</small>')+md+(m.body?'<span class="bd">'+h(m.body)+'</span>':"")+'<span class="mt">'+(m.flag&&isStaff()?"⚑ ":"")+hm(m.created_at)+tick+'</span></div></div>';
}
function drawConv(force){
  var el = $("conv"); if(!el) return;
  var ms = CH.msgs.filter(function(m){ return m.thread===CH.cur; });
  if(el.getAttribute("data-th")!==CH.cur){
    el.setAttribute("data-th",CH.cur); CH.sig = "";
    var pe = peerOf(CH.cur,CH.msgs.filter(function(m){ return m.thread===CH.cur; }));
    el.innerHTML = '<div class="chh"><button class="btn sm bk" type="button" data-act="chback">‹</button>'+(pe?mav(pe):'<span class="mav">✉</span>')+'<div><b>'+h(pe?nm(pe):thTitle(CH.cur))+'</b><small>'+h(pe?thTitle(CH.cur):"")+'</small></div></div><div class="msgs" id="mbox"></div><form id="mf" class="row tgf"><button class="btn" type="button" data-act="att" title="'+t("att")+'">📎</button><input type="file" id="mfile" accept="image/*,video/*" hidden><input id="mt" style="flex:1" maxlength="1000" placeholder="'+t("msg_ph")+'" autocomplete="off"><button class="btn p" type="submit">'+t("send")+'</button></form><p class="err" id="merr"></p>';
    $("mf").addEventListener("submit",async function(e){ e.preventDefault(); var body = $("mt").value.trim(); if(!body) return; $("mt").value = ""; var r = await sb.from("messages").insert({thread:CH.cur,body:body}); if(r.error){ toast(errMsg(r.error)); return; } chatRefresh(true); });
    $("mfile").addEventListener("change",async function(){
      var f = this.files[0]; this.value = ""; if(!f) return; var er = $("merr"); er.textContent = "";
      try{
        var vid = /^video\//.test(f.type); if(vid && f.size>30*1048576){ er.textContent = t("vid_big"); return; }
        var blob = vid ? f : await compress(f,1280), ext = vid ? (f.name.split(".").pop()||"mp4").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,5) : "jpg";
        er.textContent = "…"; var p = SESS.user.id+"/"+rid()+"."+ext, up = await sb.storage.from("chat").upload(p,blob,{contentType:vid?(f.type||"video/mp4"):"image/jpeg"}); if(up.error) throw up.error;
        var url = sb.storage.from("chat").getPublicUrl(p).data.publicUrl, cap = $("mt").value.trim(); $("mt").value = "";
        var r = await sb.from("messages").insert({thread:CH.cur,body:cap,media:url,mtype:vid?"video":"image"}); if(r.error) throw r.error; er.textContent = ""; chatRefresh(true);
      }catch(x){ er.textContent = errMsg(x); }
    });
  }
  var sig = ms.map(function(m){ return m.id+(m.read_at?"r":""); }).join(",");
  if(sig===CH.sig && !force) return;
  var box = $("mbox"), atEnd = box.scrollTop+box.clientHeight>=box.scrollHeight-40 || !CH.sig;
  CH.sig = sig; box.innerHTML = ms.map(msgHTML).join("") || '<p class="note">'+t("nomsg")+'</p>';
  if(force || atEnd) box.scrollTop = box.scrollHeight;
}

/* ---------- ADMIN ---------- */
var AT = "dash";
async function vAdmin(v){
  if(!SESS){ v.innerHTML = '<p>Admin paneli faqat administratorlar uchun. Avval kiring.</p><button class="btn p" data-act="auth" data-id="in">'+t("login")+'</button>'; return; }
  if(!isStaff()){ v.innerHTML = '<p>Bu bo\'lim faqat administratorlar uchun.</p>'; return; }
  var tabs = [["dash","Umumiy",true],["users","Foydalanuvchilar",perm("ban")||perm("pay")],["list","E'lonlar",perm("ban")],["pay","To'lovlar va bitimlar",perm("pay")],["ads","Reklama (TOP)",perm("ads")],["chat","Chat",true],["req","Arizalar",perm("ban")],["sreq","Sotish so'rovlari",isSale()],["earn","PUL ISHLASH BOSHQARUVI",true],["garant","Garand qo'shish",true],["partners","Hamkorlar",isOwner()],["team","Adminlar va huquqlar",isOwner()||perm("audit")],["set","Sozlamalar",isStaff()],["log","Jurnal",isOwner()]].filter(function(x){ return x[2]; });
  if(!tabs.some(function(x){ return x[0]===AT; })) AT = "dash";
  v.innerHTML = '<h2>'+(isOwner()?"EGA paneli":"Admin paneli")+'</h2><div class="row">'+tabs.map(function(x){ return '<button class="btn sm '+(AT===x[0]?"p":"")+'" data-act="at" data-id="'+x[0]+'">'+x[1]+'</button>'; }).join("")+'</div><div id="ab"></div>';
  var b = $("ab");
  if(AT==="dash") await aDash(b); else if(AT==="users") await aUsers(b); else if(AT==="list") await aList(b); else if(AT==="pay") await aPay(b); else if(AT==="ads") await aAds(b);
  else if(AT==="chat") await vChat(b); else if(AT==="req") await aReq(b); else if(AT==="sreq") await aSreq(b); else if(AT==="myinfo") await aMyInfo(b); else if(AT==="earn") await aEarn(b); else if(AT==="garant") await aGarant(b); else if(AT==="partners") await aPartners(b); else if(AT==="team") await aTeam(b); else if(AT==="set") await aSet(b); else if(AT==="log") await aLog(b);
}
async function aReq(b){
  var r = await sb.from("kyc_edit_requests").select("*").order("created_at",{ascending:false}).limit(200);
  if(r.error){ b.innerHTML = '<p class="err">'+h(errMsg(r.error))+' (v8.sql ni Run qiling)</p>'; return; }
  var R = r.data||[], ids = R.map(function(x){ return x.user_id; }), pr = ids.length ? await sb.from("profiles").select("id,name,email,kyc").in("id",ids) : {data:[]}, P = {};
  (pr.data||[]).forEach(function(p){ P[p.id] = p; });
  b.innerHTML = '<h3>Hujjatni tahrirlash arizalari</h3>'+(R.length?'<div class="tw"><table><tr><th>Foydalanuvchi</th><th>Sabab</th><th>Sana</th><th>Holat</th><th></th></tr>'+R.map(function(x){ var p = P[x.user_id]||{}; return '<tr><td>'+h(p.name||"")+'<br><small>'+h(p.email||"")+'</small></td><td>'+h(x.reason)+'</td><td>'+h(new Date(x.created_at).toLocaleString())+'</td><td><span class="chip '+(x.status==="ruxsat"?"ok":x.status==="rad"?"bad":"warn")+'">'+h(x.status)+'</span></td><td>'+(x.status==="kutilmoqda"?'<button class="btn sm ok" type="button" data-act="kreq-ok" data-id="'+x.id+'">Ruxsat berish</button> <button class="btn sm bad" type="button" data-act="kreq-no" data-id="'+x.id+'">Rad etish</button>':"")+'</td></tr>'; }).join("")+'</table></div>':'<p class="note">Hozircha ariza yo\'q.</p>');
}
async function cnt(tbl,f){ var q = sb.from(tbl).select("id",{count:"exact",head:true}); if(f) q = f(q); var r = await q; return r.count||0; }
async function aDash(b){
  var c = await Promise.all([cnt("profiles"),cnt("accounts",function(q){ return q.eq("status","tekshiruvda"); }),cnt("accounts",function(q){ return q.eq("status","sotuvda"); }),cnt("payments",function(q){ return q.eq("status","kutilmoqda"); }),cnt("deals"),cnt("profiles",function(q){ return q.eq("kyc_status","kutilmoqda"); })]);
  b.innerHTML = '<div class="grid"><div class="card"><h3>'+c[0]+'</h3><p>Foydalanuvchilar</p></div><div class="card"><h3>'+c[5]+'</h3><p>Tekshiruvdagi hujjatlar</p></div><div class="card"><h3>'+c[1]+'</h3><p>Tekshiruvdagi e\'lonlar</p></div><div class="card"><h3>'+c[2]+'</h3><p>Sotuvdagi akkauntlar</p></div><div class="card"><h3>'+c[3]+'</h3><p>Kutilayotgan to\'lovlar</p></div><div class="card"><h3>'+c[4]+'</h3><p>Bitimlar</p></div></div>';
}
async function aUsers(b){
  var r = await sb.from("profiles").select("*").order("created_at",{ascending:false}).limit(500), U = r.data||[];
  var SEL = {}; try{ var sl = await sb.from("sellers").select("user_id"); (sl.data||[]).forEach(function(x){ SEL[x.user_id] = 1; }); }catch(e){}
  b.innerHTML = '<label><span>Qidirish</span><input id="uq" placeholder="ism yoki e-pochta"></label><div class="tw"><table><thead><tr><th>Foydalanuvchi</th><th>Rol</th><th>Sotuvchi</th><th>Hujjat</th><th>Holat</th><th></th></tr></thead><tbody id="ur"></tbody></table></div>';
  var draw = function(){
    var q = $("uq").value.trim().toLowerCase();
    $("ur").innerHTML = U.filter(function(u){ return !q || (u.name||"").toLowerCase().indexOf(q)>=0 || (u.email||"").toLowerCase().indexOf(q)>=0; }).map(function(u){
      var kc = u.kyc_status; return '<tr><td>'+h(u.name)+'<br><small>'+h(u.email)+(u.phone?" · "+h(u.phone):"")+'</small></td><td>'+h(u.role)+'</td><td>'+(SEL[u.id]?'<span class="chip ok">ha</span> '+(perm("ban")?'<button class="btn sm bad" type="button" data-act="sel-off" data-id="'+u.id+'">Olish</button>':""):(perm("ban")?'<button class="btn sm ok" type="button" data-act="sel-on" data-id="'+u.id+'">Ruxsat berish</button>':'<span class="chip">yo\'q</span>'))+'</td><td><span class="chip '+(kc==="tasdiq"?"ok":kc==="rad"?"bad":kc==="kutilmoqda"?"warn":"")+'">'+h(kc)+'</span>'+(u.kyc?'<br><small>'+h(u.kyc.name)+', '+h(u.kyc.loc)+'</small>':"")+'</td><td>'+(u.banned?'<span class="chip bad">bloklangan: '+h(u.ban_reason||"")+'</span>':'<span class="chip ok">faol</span>')+'</td><td>'+
        (perm("ban")&&u.id!==SESS.user.id&&u.role!=="owner"?(u.banned?'<button class="btn sm ok" data-act="unban" data-id="'+u.id+'">Blokdan chiqarish</button>':'<button class="btn sm bad" data-act="ban" data-id="'+u.id+'">Bloklash</button>')+(u.kyc?' <button class="btn sm" data-act="kdoc" data-id="'+u.id+'">Pasport</button> <button class="btn sm ok" data-act="kok" data-id="'+u.id+'">Tasdiqlash</button> <button class="btn sm bad" data-act="kno" data-id="'+u.id+'">Rad</button>':""):"")+'</td></tr>';
    }).join("");
  };
  $("uq").oninput = draw; draw(); window.__U = U;
}
async function aList(b){
  var r = await sb.from("accounts").select("*").in("status",["tekshiruvda","sotuvda","rad"]).order("created_at",{ascending:false}).limit(300), A = r.data||[];
  await names(A.map(function(a){ return a.seller_id; }));
  b.innerHTML = '<div class="tw"><table><tr><th>ID</th><th>Sotuvchi</th><th>Rank</th><th>Narx</th><th>Rasmlar</th><th>Holat</th><th></th></tr>'+A.map(function(a){ return '<tr><td>'+h(a.id)+'</td><td>'+h(nm(a.seller_id))+'</td><td>'+h(a.rank)+' · '+h(a.level)+'</td><td>'+fmt(a.price)+'</td><td>'+(a.photos||[]).slice(0,3).map(function(u){ return '<a target="_blank" rel="noopener" href="'+h(u)+'"><img alt="" src="'+h(u)+'" style="width:40px;height:40px;object-fit:cover"></a>'; }).join("")+'</td><td>'+h(a.status)+'</td><td>'+(a.status!=="sotuvda"?'<button class="btn sm ok" data-act="aok" data-id="'+h(a.id)+'">Tasdiqlash</button> ':"")+(a.status==="tekshiruvda"?'<button class="btn sm bad" data-act="ano" data-id="'+h(a.id)+'">Rad</button> ':"")+(canDel()?'<button class="btn sm bad" data-act="adel" data-id="'+h(a.id)+'">'+t("del")+'</button>':"")+'</td></tr>'; }).join("")+'</table></div>';
}
async function aAds(b){
  var r = await sb.from("accounts").select("*").eq("status","sotuvda").order("created_at",{ascending:false}), A = r.data||[];
  b.innerHTML = '<p class="note">TOP qilingan e\'lon bozorda eng tepada ko\'rinadi. Reklama to\'lovini xaridordan qo\'lda olasiz.</p><div class="tw"><table><tr><th>ID</th><th>Rank</th><th>Narx</th><th></th></tr>'+A.map(function(a){ return '<tr><td>'+h(a.id)+'</td><td>'+h(a.rank)+'</td><td>'+fmt(a.price)+'</td><td><button class="btn sm '+(a.top?"":"ok")+'" data-act="top" data-id="'+h(a.id)+'" data-v="'+(a.top?0:1)+'">'+(a.top?"TOP dan olish":"TOP qilish")+'</button> '+(canDel()?'<button class="btn sm bad" data-act="adel" data-id="'+h(a.id)+'">'+t("del")+'</button>':"")+'</td></tr>'; }).join("")+'</table></div>';
}
async function aPay(b){
  var rp = await sb.from("payments").select("*").order("id",{ascending:false}).limit(200), rd = await sb.from("deals").select("*").order("created_at",{ascending:false}).limit(200);
  var P = rp.data||[], Dl = rd.data||[];
  await names(P.map(function(p){ return p.user_id; }).concat(Dl.map(function(d){ return d.buyer_id; })));
  b.innerHTML = '<h3>To\'lovlar</h3><div class="tw"><table><tr><th>ID</th><th>Xaridor</th><th>Bitim</th><th>Summa</th><th>Usul</th><th>Holat</th><th></th></tr>'+P.map(function(p){ return '<tr><td>P-'+p.id+'</td><td>'+h(nm(p.user_id))+'</td><td>'+h(p.deal_id)+'</td><td>'+fmt(p.amount)+'<br><small>≈ '+usd(p.amount)+'</small></td><td>'+h(p.method)+(p.txid?'<br><small>'+h(p.txid)+'</small>':"")+'</td><td>'+h(p.status)+'</td><td>'+(p.status==="kutilmoqda"?'<button class="btn sm ok" data-act="pok" data-id="'+p.id+'">Tasdiqlash</button> <button class="btn sm bad" data-act="pno" data-id="'+p.id+'">Rad</button>':"")+'</td></tr>'; }).join("")+'</table></div>'+
   '<h3>Bitimlar</h3><div class="tw"><table><tr><th>ID</th><th>Xaridor</th><th>Akkaunt</th><th>To\'langan</th><th>Holat</th><th></th></tr>'+Dl.map(function(d){ return '<tr><td>'+h(d.id)+'</td><td>'+h(nm(d.buyer_id))+'</td><td>'+h(d.account_id)+'</td><td>'+d.paid_n+'/'+d.n+' · '+fmt(d.total)+'</td><td>'+h(d.status)+(d.status==="faol"?' · '+Math.max(0,Math.floor((Date.now()-new Date(d.last_paid_at||d.created_at).getTime())/86400000)-10)+' kun kechikish':"")+'</td><td>'+
     (d.status==="topshirish"?'<button class="btn sm ok" data-act="dact" data-id="'+h(d.id)+'" data-v="finish">Topshirildi, yakunlash</button> ':"")+(d.status==="faol"?'<button class="btn sm bad" data-act="dact" data-id="'+h(d.id)+'" data-v="remove">Akkauntdan chiqarish</button> ':"")+(d.status==="kutilmoqda"?'<button class="btn sm bad" data-act="dact" data-id="'+h(d.id)+'" data-v="cancel">Bekor qilish</button>':"")+'</td></tr>'; }).join("")+'</table></div>';
}
async function aPartners(b){
  var ra = await sb.from("applications").select("*"), A = ra.data||[]; await loadPartners();
  await names(A.map(function(a){ return a.user_id; }));
  b.innerHTML = '<h3>Arizalar</h3>'+(A.length?'<div class="tw"><table><tr><th>Nik</th><th>Kanal</th><th>Kod</th><th>O\'xshash nik</th><th></th></tr>'+A.map(function(a){ var nn = norm(a.nick), sim = Object.keys(PT).filter(function(k){ var o = norm(PT[k].nick); return o===nn||lev(o,nn)<=1; }).map(function(k){ return "@"+PT[k].nick; }); return '<tr><td>@'+h(a.nick)+'<br><small>'+h(nm(a.user_id))+'</small><br><small>'+h(a.bio)+'</small></td><td><a target="_blank" rel="noopener nofollow" href="'+h(a.channel)+'">'+h(a.channel)+'</a></td><td>'+h(a.user_id.slice(-6).toUpperCase())+'</td><td>'+(sim.length?'<span class="chip bad">'+h(sim.join(", "))+'</span>':"yo'q")+'</td><td><button class="btn sm ok" data-act="pt-ok" data-id="'+a.user_id+'">Tasdiqlash (to\'lov olindi)</button> <button class="btn sm bad" data-act="pt-no" data-id="'+a.user_id+'">Rad</button></td></tr>'; }).join("")+'</table></div>':'<p class="note">Ariza yo\'q.</p>')+
   '<h3>Hamkorlar</h3><div class="tw"><table><tr><th>Nik</th><th>Kanal</th><th></th></tr>'+Object.keys(PT).map(function(k){ var p = PT[k]; return '<tr><td>@'+h(p.nick)+'</td><td>'+h(p.channel)+'</td><td><button class="btn sm bad" data-act="pt-del" data-id="'+k+'">Olib tashlash</button></td></tr>'; }).join("")+'</table></div>';
}
async function aTeam(b){
  var r = await sb.from("profiles").select("*").in("role",["admin","owner"]), T = r.data||[];
  var ur = isOwner() ? await sb.from("profiles").select("id,name,email,role").neq("role","owner").order("created_at",{ascending:false}).limit(2000) : {data:[]};
  window.__UL = ur.data||[];
  var pq = isOwner() ? await sb.from("profiles").select("id,name,email").eq("pp_admin",true).limit(1) : {data:[]}, PPA = (pq.data||[])[0];
  var rq = isOwner() ? await sb.from("profiles").select("id,name,email").eq("rent_admin",true).limit(1) : {data:[]}, RTA = (rq.data||[])[0];
  var PN = {ban:"Bloklash, hujjat va e'lonlarni tekshirish",pay:"To'lov va bitimlarni boshqarish",audit:"Boshqa adminlarni ko'rish",ads:"Reklama (TOP)"};
  b.innerHTML = '<p class="note">Huquqlarni faqat ega o\'zgartiradi. Hamkor qo\'shish, admin tayinlash, sozlamalar va jurnal faqat egada qoladi.</p><div class="tw"><table><tr><th>Admin</th><th>Huquqlar</th><th></th></tr>'+T.map(function(u){ return '<tr><td>'+h(u.name)+(u.role==="owner"?' <span class="chip ok">EGA</span>':"")+'<br><small>'+h(u.email)+'</small></td><td>'+(u.role==="owner"?"hamma huquq":Object.keys(PN).map(function(k){ return '<label style="flex-direction:row;gap:6px"><input type="checkbox" data-act="perm" data-id="'+u.id+'" data-p="'+k+'"'+((u.perms&&u.perms[k])?" checked":"")+(isOwner()?"":" disabled")+'> '+PN[k]+'</label>'; }).join(""))+'</td><td>'+(isOwner()&&u.role==="admin"?'<button class="btn sm bad" data-act="adm-del" data-id="'+u.id+'">Olib tashlash</button>':"")+'</td></tr>'; }).join("")+'</table></div>'+
   (isOwner()?'<h3>PP savdo admini (faqat bitta)</h3><div class="row">'+(PPA?'<span>'+h(PPA.name)+' <small>'+h(PPA.email)+'</small></span> <button class="btn sm bad" data-act="pp-adm-del">Olib tashlash</button>':'<span class="note">Hozircha tayinlanmagan</span>')+'</div><h3>Ijara akkauntlar admini (faqat bitta)</h3><div class="row">'+(RTA?'<span>'+h(RTA.name)+' <small>'+h(RTA.email)+'</small></span> <button class="btn sm bad" data-act="rent-adm-del">Olib tashlash</button>':'<span class="note">Hozircha tayinlanmagan</span>')+'</div><h3>Yangi admin tayinlash</h3><p class="note">Avval qaysi xizmat bo\'yicha admin bo\'lishini tanlang.</p><div class="row"><select id="nsv"><option value="site">Sayt admini (huquqlarni keyin berasiz)</option><option value="pp">PP savdo admini</option><option value="rent">Ijara akkauntlar admini</option></select><input id="nu" list="ulist" placeholder="E-pochta yoki ism" style="min-width:240px" autocomplete="off"><datalist id="ulist">'+(ur.data||[]).map(function(u){ return '<option value="'+h(u.email)+'">'+h(u.name)+'</option>'; }).join("")+'</datalist><button class="btn p" data-act="adm-add">Tayinlash</button></div>':"");
  window.__T = T;
  await aSaleTeam(b);
}
async function aSet(b){
  if(isOwner()) aSetOwner(b); else b.innerHTML = "";
  var d = document.createElement("div"); d.style.marginTop = "14px"; b.appendChild(d); await aMyInfo(d);
}
function aSetOwner(b){
  var c = ST.cards||[];
  b.innerHTML = '<form id="sf" class="fl" style="grid-template-columns:1fr;max-width:520px"><label><span>1 dollar necha so\'m</span><input id="sr" type="number" min="1000" value="'+h(ST.rate)+'"></label><label><span>Bo\'lib to\'lash ustamasi, %</span><input id="sm" type="number" min="0" max="100" value="'+h(ST.markup)+'"></label>'+
   [0,1].map(function(i){ var x = c[i]||{}; return '<label><span>Karta '+(i+1)+' nomi</span><input id="cn'+i+'" value="'+h(x.name||"")+'"></label><label><span>Karta '+(i+1)+' raqami</span><input id="cu'+i+'" value="'+h(x.num||"")+'"></label>'; }).join("")+
   '<label><span>USDT manzil (bo\'sh bo\'lsa USDT usuli ko\'rinmaydi)</span><input id="su" value="'+h(ST.usdt||"")+'"></label><label><span>Tarmoq</span><input id="sn" value="'+h(ST.net||"TRC20")+'"></label><button class="btn p" type="submit">Saqlash</button></form><div class="card" id="diag" style="margin-top:14px"><h3>Kirish tizimi holati</h3><p class="note">Tekshirilmoqda...</p></div>';
  authCfg().then(function(c){ var d = $("diag"); if(!d) return; var ex = c.external||{}; d.innerHTML = '<h3>Kirish tizimi holati</h3><p>Pochta tasdiqlash: '+(c.mailer_autoconfirm?'<span class="chip ok">o\'chiq (xat kerak emas)</span>':'<span class="chip bad">YOQILGAN: yangi foydalanuvchilar kira olmaydi. Supabase, Authentication, Sign In / Providers, Email, Confirm email ni o\'chiring</span>')+'</p><p>Google bilan kirish: '+(ex.google?'<span class="chip ok">yoqilgan</span>':'<span class="chip warn">ulanmagan</span>')+'</p><p>Ro\'yxatdan o\'tish: '+(c.disable_signup?'<span class="chip bad">o\'chirilgan</span>':'<span class="chip ok">ochiq</span>')+'</p>'; });
  $("sf").addEventListener("submit",async function(e){
    e.preventDefault();
    var cards = [0,1].map(function(i){ return {k:i===0?"uz":"visa",name:$("cn"+i).value.trim(),num:$("cu"+i).value.trim()}; }).filter(function(x){ return x.name&&x.num; });
    var r = await sb.from("settings").update({rate:+$("sr").value,markup:+$("sm").value,cards:cards,usdt:$("su").value.trim(),net:$("sn").value.trim()}).eq("id",1);
    if(r.error){ toast(errMsg(r.error)); return; } await loadSettings(); logA("Sozlamalar o'zgardi"); toast(t("ok"));
  });
}
async function aLog(b){
  var r = await sb.from("logs").select("*").order("id",{ascending:false}).limit(200);
  b.innerHTML = '<div class="tw"><table>'+(r.data||[]).map(function(l){ return '<tr><td><small>'+new Date(l.created_at).toLocaleString()+'</small></td><td>'+h(l.actor_name||"")+'</td><td>'+h(l.text)+'</td></tr>'; }).join("")+'</table></div>';
}

/* ---------- actions ---------- */
async function needLogin(){ if(!SESS){ authDlg("in"); return true; } if(ME && ME.banned){ toast(t("banned")); } return false; }
/* ---------- v19: savdo adminlari, "Akkauntimni sotish", admin ma'lumotlari, postlar, baholash ---------- */
function isSale(){ return !!(ME && !ME.banned && (ME.sale_admin || ME.role==="owner")); }
function safeTg(x){ x = String(x||"").trim(); if(!x) return ""; var u = /^https?:\/\//i.test(x) ? x : "https://t.me/"+x.replace(/^@/,"").replace(/^(https?:\/\/)?t\.me\//i,""); return /^https:\/\/(t|telegram)\.me\/[A-Za-z0-9_+\/?=.&-]+$/i.test(u) ? u : ""; }
function mapLink(s){ var m = String(s||"").match(/^\s*(-?\d{1,3}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/); return m ? "https://www.google.com/maps?q="+m[1]+","+m[2] : ""; }
function avBubble(url,name,cls){ return url ? '<img class="'+(cls||"adv")+'" alt="" src="'+h(url)+'">' : '<span class="'+(cls||"adv")+' adx">'+h(String(name||"?").charAt(0).toUpperCase())+'</span>'; }
var SQ = {adm:null,step:1,pass:null,loc:"",phone:"",photos:[],video:null,note:"",done:null};
async function vMySell(v){
  if(!SESS || !ME){ v.innerHTML = '<p>'+t("need_login")+'</p><button class="btn p" data-act="auth" data-id="in">'+t("login")+'</button>'; return; }
  var s = '<h2>Akkauntimni sotish</h2>';
  if(SQ.step===1){
    var r = await sb.rpc("sale_admins");
    if(r.error){ v.innerHTML = s+'<p class="err">'+h(/function|schema cache/i.test(r.error.message||"")?"Avval v19.sql ni Supabase SQL Editor'da Run qiling.":errMsg(r.error))+'</p>'; return; }
    var L = r.data||[];
    s += '<p class="note">Akkauntingizni sotish uchun akkaunt savdo adminlaridan birini tanlang. Tanlaganingizdan so\'ng unga "akkaunt sotmoqchiman" degan xabar boradi.</p>';
    s += L.length ? '<div class="adl">'+L.map(function(a){ var tg = safeTg(a.tg);
      return '<div class="card adc"><div class="adh">'+avBubble(a.avatar,a.nick||a.name)+'<div><b>'+h(a.name||a.nick||"Admin")+'</b>'+(a.nick?'<small>@'+h(a.nick)+'</small>':"")+(a.cnt?'<div>'+stH(a.avg)+' <small>'+(+a.avg).toFixed(1)+' ('+a.cnt+')</small></div>':'<div><small>Hali baholanmagan</small></div>')+'</div></div>'+
        (a.phone?'<p>📞 <a href="tel:'+h(String(a.phone).replace(/[^\d+]/g,""))+'">'+h(a.phone)+'</a></p>':"")+(tg?'<p>✈️ <a target="_blank" rel="noopener" href="'+h(tg)+'">Telegram</a></p>':"")+
        '<div class="row"><button class="btn p" type="button" data-act="sq-pick" data-id="'+h(a.id)+'">Tanlash</button><button class="btn" type="button" data-act="adm-go" data-id="'+h(a.id)+'">Profil</button></div></div>'; }).join("")+'</div>' : '<p class="note">Hozircha savdo adminlari tayinlanmagan.</p>';
    window.__SA = L;
    var mr = await sb.from("sell_requests").select("*").eq("user_id",SESS.user.id).order("created_at",{ascending:false}).limit(20), M = mr.data||[];
    if(M.length){ await names(M.map(function(x){ return x.admin_id; })); s += '<h3>Mening so\'rovlarim</h3>'+M.map(function(x){ return '<div class="card"><p><b>'+h(nm(x.admin_id))+'</b> <span class="chip '+(x.status==="sotildi"?"ok":x.status==="rad"?"bad":"warn")+'">'+h({kutilmoqda:"kutilmoqda",qabul:"qabul qilindi",sotildi:"sotildi",rad:"rad etildi"}[x.status]||x.status)+'</span> <small>'+h(new Date(x.created_at).toLocaleDateString())+'</small></p><div class="row"><button class="btn sm" type="button" data-act="sq-chat" data-id="'+h(x.admin_id)+'">Adminga yozish</button>'+(x.status==="sotildi"&&!x.stars?' <button class="btn sm p" type="button" data-act="sq-rate" data-id="'+h(x.id)+'">Adminni baholash</button>':(x.stars?' '+stH(x.stars):""))+'</div></div>'; }).join(""); }
    v.innerHTML = s; return;
  }
  var a = SQ.adm || {};
  var head = '<div class="card adc"><div class="adh">'+avBubble(a.avatar,a.nick||a.name)+'<div><b>'+h(a.name||"Admin")+'</b><small>tanlangan admin</small></div><button class="btn sm" type="button" data-act="sq-back" style="margin-left:auto">O\'zgartirish</button></div></div>';
  if(SQ.step===2){
    v.innerHTML = s+head+'<div class="card"><h3>1-qadam: shaxsingizni tasdiqlang</h3><p class="note">Ma\'lumotlar faqat tanlangan admin va egaga ko\'rinadi.</p><div class="fl" style="grid-template-columns:1fr">'+
      '<label><span>Pasport rasmi (majburiy)</span><input type="file" id="sqp" accept="image/*"></label><p class="note" id="sqpn">'+(SQ.pass?"✓ "+h(SQ.pass.name):"")+'</p>'+
      '<label><span>Joylashuv (shahar, manzil yoki xarita nuqtasi)</span><input id="sql" maxlength="200" value="'+h(SQ.loc)+'" placeholder="Toshkent, Chilonzor"></label><button class="btn sm" type="button" data-act="sq-geo">📍 Joylashuvimni aniqlash</button>'+
      '<label><span>Telefon raqami</span><input id="sqt" type="tel" maxlength="30" value="'+h(SQ.phone||(ME&&(ME.phone||ME.tg_phone))||"")+'" placeholder="+998 90 123 45 67"></label></div><p class="err" id="sqe"></p><div class="row"><button class="btn" type="button" data-act="sq-back">Orqaga</button><button class="btn p" type="button" data-act="sq-next">Davom etish</button></div></div>';
    $("sqp").onchange = function(){ SQ.pass = this.files[0]||null; $("sqpn").textContent = SQ.pass ? "✓ "+SQ.pass.name : ""; };
    return;
  }
  if(SQ.step===3){
    v.innerHTML = s+head+'<div class="card"><h3>2-qadam: akkaunt rasmlari va videosi</h3><div class="fl" style="grid-template-columns:1fr"><label><span>Akkaunt rasmlari (kamida 5 ta, majburiy)</span><input type="file" id="sqf" accept="image/*" multiple></label><div id="sqth" class="gal"></div><p class="note" id="sqcn"></p>'+
      '<label><span>Video (ixtiyoriy, MP4 / H.264, 300 MB gacha)</span><input type="file" id="sqv" accept="video/*"></label><p class="note" id="sqvn">'+(SQ.video?"✓ "+h(SQ.video.name):"")+'</p>'+
      '<label><span>Izoh (ixtiyoriy)</span><textarea id="sqn" rows="3" maxlength="500" placeholder="Rank, narx, qo\'shimcha ma\'lumot">'+h(SQ.note)+'</textarea></label></div><div class="pbar" id="sqpb" hidden><i></i></div><p class="note" id="sqps"></p><p class="err" id="sqe"></p><div class="row"><button class="btn" type="button" data-act="sq-prev">Orqaga</button><button class="btn p" type="button" data-act="sq-send" id="sqgo">Yuborish</button></div></div>';
    var drawTh = function(){ $("sqth").innerHTML = SQ.photos.map(function(f,i){ return '<span class="sqt"><img alt="" src="'+URL.createObjectURL(f)+'"><button type="button" data-act="sq-rm" data-id="'+i+'">×</button></span>'; }).join(""); $("sqcn").textContent = "Tanlandi: "+SQ.photos.length+" / kamida 5"; };
    drawTh();
    $("sqf").onchange = function(){ Array.prototype.forEach.call(this.files,function(f){ if(SQ.photos.length<12) SQ.photos.push(f); }); this.value = ""; drawTh(); };
    $("sqv").onchange = function(){ SQ.video = this.files[0]||null; $("sqvn").textContent = SQ.video ? "✓ "+SQ.video.name : ""; };
    window.__sqDraw = drawTh; return;
  }
  var tg = safeTg(a.tg), thr = "sr:"+SESS.user.id+":"+a.id;
  v.innerHTML = s+'<div class="card"><h3>✅ So\'rovingiz yuborildi</h3><p>Admin <b>'+h(a.name||"")+'</b> ma\'lumotlaringizni ko\'rib chiqadi. Suhbat sayt orqali olib boriladi (majburiy). Telegram ixtiyoriy.</p><div class="row"><button class="btn p" type="button" data-act="sq-chat" data-id="'+h(a.id)+'">Adminga sayt orqali yozish</button>'+(tg?' <a class="btn" target="_blank" rel="noopener" href="'+h(tg)+'">Telegram (ixtiyoriy)</a>':"")+'</div></div>';
}
function srThread(aid){ return "sr:"+SESS.user.id+":"+aid; }
function starDlg(title,sub,fn){
  var st = 0;
  openDlg('<h3>'+h(title)+'</h3>'+(sub?'<p class="note">'+h(sub)+'</p>':"")+'<div class="rate" id="rst">'+[1,2,3,4,5].map(function(i){ return '<button type="button" class="rs" data-n="'+i+'">★</button>'; }).join("")+'</div><label><span>Izoh (ixtiyoriy, 200 belgigacha)</span><textarea id="rcm" maxlength="200" rows="3"></textarea></label><p class="err" id="rerr"></p><button class="btn p wide" type="button" id="rsub">Yuborish</button>');
  var paint = function(){ document.querySelectorAll("#rst .rs").forEach(function(b){ b.classList.toggle("on",+b.dataset.n<=st); }); };
  document.querySelectorAll("#rst .rs").forEach(function(b){ b.addEventListener("click",function(){ st = +b.dataset.n; paint(); }); });
  $("rsub").addEventListener("click",async function(){
    if(!st){ $("rerr").textContent = "Yulduzni tanlang."; return; }
    var r = await fn(st,$("rcm").value.trim());
    if(r && r.error){ $("rerr").textContent = /already_rated/.test(r.error.message||"")?"Allaqachon baholangan.":(/function|schema cache/i.test(r.error.message||"")?"Baholash hali yoqilmagan (v19.sql).":errMsg(r.error)); return; }
    closeDlg(); toast("Rahmat! Bahoyingiz qabul qilindi."); loadRatings().then(function(){ render(); }); });
}
async function promptRatings(){
  if(!SESS || window.__rpDone) return; window.__rpDone = 1;
  var uid = SESS.user.id, seen = function(k){ try{ return sessionStorage.getItem("rp:"+k); }catch(e){ return 1; } }, mark = function(k){ try{ sessionStorage.setItem("rp:"+k,"1"); }catch(e){} };
  try{
    var d = await sb.from("deals").select("id,account_id").eq("buyer_id",uid).eq("status","yakunlangan").limit(30), D1 = d.data||[];
    if(D1.length){ var rv = await sb.from("seller_reviews").select("deal_id").in("deal_id",D1.map(function(x){ return x.id; })), done = {}; (rv.data||[]).forEach(function(x){ done[x.deal_id] = 1; });
      var nx = D1.filter(function(x){ return !done[x.id] && !seen(x.id); })[0];
      if(nx){ mark(nx.id); ACT.rate(nx.id); return; } }
    var q = await sb.from("sell_requests").select("id,admin_id").eq("user_id",uid).eq("status","sotildi").is("stars",null).limit(5), Q = q.data||[];
    var qn = Q.filter(function(x){ return !seen(x.id); })[0];
    if(qn){ mark(qn.id); ACT["sq-rate"](qn.id); return; }
    var ma = await sb.from("accounts").select("id").eq("seller_id",uid).eq("status","sotilgan").limit(50), MA = (ma.data||[]).map(function(x){ return x.id; });
    if(MA.length){ var sd = await sb.from("deals").select("id,account_id,buyer_id").in("account_id",MA).eq("status","yakunlangan").limit(30), S1 = sd.data||[];
      if(S1.length){ var br = await sb.from("buyer_reviews").select("deal_id").in("deal_id",S1.map(function(x){ return x.id; })), dn = {}; (br.data||[]).forEach(function(x){ dn[x.deal_id] = 1; });
        var sn = S1.filter(function(x){ return !dn[x.id] && !seen(x.id); })[0];
        if(sn){ mark(sn.id); starDlg("Xaridorni baholang","Akkaunt sotildi. Xaridor bilan savdo qanday o'tdi?",function(st,cm){ return sb.rpc("rate_buyer",{p_deal:sn.id,p_stars:st,p_comment:cm}); }); } } }
  }catch(e){}
}
/* admin: sotish so'rovlari */
async function aSreq(b){
  var r = await sb.from("sell_requests").select("*").order("created_at",{ascending:false}).limit(100);
  if(r.error){ b.innerHTML = '<p class="err">'+h(errMsg(r.error))+' (v19.sql ni Run qiling)</p>'; return; }
  var R = r.data||[]; await names(R.map(function(x){ return x.user_id; }).concat(R.map(function(x){ return x.admin_id; })));
  var chip = {kutilmoqda:"warn",qabul:"ok",sotildi:"ok",rad:"bad"};
  b.innerHTML = R.length ? R.map(function(x){ var ml = mapLink(x.location);
    return '<div class="card"><p><b>'+h(nm(x.user_id))+'</b> <span class="chip '+(chip[x.status]||"")+'">'+h(x.status)+'</span>'+(isOwner()?' <small>→ '+h(nm(x.admin_id))+'</small>':"")+' <small>'+h(new Date(x.created_at).toLocaleString())+'</small></p>'+
    '<p>📞 <a href="tel:'+h(String(x.phone).replace(/[^\d+]/g,""))+'">'+h(x.phone)+'</a> · 📍 '+(ml?'<a target="_blank" rel="noopener" href="'+h(ml)+'">'+h(x.location)+'</a>':h(x.location))+'</p>'+(x.note?'<p>'+h(x.note)+'</p>':"")+
    '<div class="gal">'+(x.photos||[]).map(function(u){ return '<a target="_blank" rel="noopener" href="'+h(u)+'"><img alt="" loading="lazy" src="'+h(u)+'"></a>'; }).join("")+'</div>'+(x.video?'<p><a target="_blank" rel="noopener" href="'+h(x.video)+'">🎬 Videoni ochish</a></p>':"")+
    (x.stars?'<p>'+stH(x.stars)+(x.comment?' '+h(x.comment):"")+'</p>':"")+
    '<div class="row"><button class="btn sm" type="button" data-act="sq-pass" data-id="'+h(x.passport)+'">🛂 Pasport</button> <button class="btn sm" type="button" data-act="sq-open" data-id="'+h(x.user_id)+'" data-a="'+h(x.admin_id)+'">Chat</button>'+
    ['qabul','sotildi','rad'].map(function(s){ return x.status===s?"":' <button class="btn sm '+(s==="rad"?"bad":"p")+'" type="button" data-act="sq-st" data-id="'+h(x.id)+'" data-s="'+s+'">'+({qabul:"Qabul",sotildi:"Sotildi",rad:"Rad"})[s]+'</button>'; }).join("")+'</div></div>'; }).join("") : '<p class="note">Hozircha so\'rov yo\'q.</p>';
}
/* admin: o'z ma'lumotlari va kartalari */
async function aMyInfo(b){
  var r = await sb.from("admin_cards").select("*").eq("admin_id",SESS.user.id).order("created_at"), C = r.data||[], er = r.error;
  b.innerHTML = '<div class="card"><h3>Mening ma\'lumotlarim</h3><p class="note">Telefon va Telegram "Akkauntimni sotish" sahifasida mijozlarga ko\'rinadi.</p><form id="mif" class="fl" style="grid-template-columns:1fr"><label><span>Telefon raqami</span><input id="mip" type="tel" maxlength="30" value="'+h(ME.adm_phone||"")+'" placeholder="+998 90 123 45 67"></label><label><span>Telegram (havola yoki @nik)</span><input id="mit" maxlength="100" value="'+h(ME.adm_tg||"")+'" placeholder="@nikingiz"></label><p class="err" id="mie"></p><button class="btn p" type="submit">Saqlash</button></form></div>'+
   '<div class="card"><h3>Mening kartalarim</h3><p class="note">Sizning e\'lonlaringiz uchun to\'lov shu kartalarga qabul qilinadi.</p>'+(er?'<p class="err">'+h(errMsg(er))+' (v19.sql)</p>':"")+(C.length?C.map(function(c){ return '<div class="row" style="justify-content:space-between"><span><b>'+h(c.label)+'</b> <span class="num">'+h(c.number)+'</span>'+(c.holder?' <small>'+h(c.holder)+'</small>':"")+'</span><button class="btn sm bad" type="button" data-act="mc-del" data-id="'+h(c.id)+'">'+t("del")+'</button></div>'; }).join(""):'<p class="note">Karta qo\'shilmagan.</p>')+
   '<form id="mcf" class="fl" style="grid-template-columns:1fr;margin-top:10px"><label><span>Karta turi</span><input id="mcl" maxlength="30" placeholder="UzCard / Humo / VISA" required></label><label><span>Karta raqami</span><input id="mcn" maxlength="60" inputmode="numeric" placeholder="8600 0000 0000 0000" required></label><label><span>Karta egasi</span><input id="mch" maxlength="60"></label><button class="btn p" type="submit">Karta qo\'shish</button></form></div>';
  $("mif").onsubmit = async function(e){ e.preventDefault(); var ph = $("mip").value.trim(), tg = $("mit").value.trim();
    if(tg && !safeTg(tg)){ $("mie").textContent = "Telegram manzili noto'g'ri."; return; }
    var u = await sb.from("profiles").update({adm_phone:ph,adm_tg:tg}).eq("id",SESS.user.id); if(u.error){ $("mie").textContent = /column|schema/i.test(u.error.message||"")?"Avval v19.sql ni Run qiling.":errMsg(u.error); return; } ME.adm_phone = ph; ME.adm_tg = tg; toast(t("ok")); };
  $("mcf").onsubmit = async function(e){ e.preventDefault(); var u = await sb.from("admin_cards").insert({admin_id:SESS.user.id,label:$("mcl").value.trim(),number:$("mcn").value.trim(),holder:$("mch").value.trim()}); if(u.error){ toast(errMsg(u.error)); return; } toast(t("ok")); render(); };
}
async function aSaleTeam(b){
  if(!isOwner()) return;
  var r = await sb.from("profiles").select("id,name,email").eq("sale_admin",true), L = r.data||[], d = document.createElement("div");
  d.innerHTML = '<h3>Akkaunt savdo adminlari (bir nechta bo\'lishi mumkin)</h3><p class="note">Ular "Akkauntimni sotish" ro\'yxatida chiqadi, e\'lonlari tekshiruvsiz joylanadi.</p>'+(L.length?L.map(function(u){ return '<div class="row"><span>'+h(u.name)+' <small>'+h(u.email)+'</small></span> <button class="btn sm bad" type="button" data-act="sale-del" data-id="'+h(u.id)+'">Olib tashlash</button></div>'; }).join(""):'<p class="note">Hozircha yo\'q.</p>')+
    '<div class="row"><input id="sau" list="ulist" placeholder="E-pochta yoki ism" autocomplete="off" style="min-width:200px"><button class="btn p" type="button" data-act="sale-add">Savdo admini qilish</button></div>';
  b.appendChild(d);
}
/* ---------- admin ommaviy profili ---------- */
var AP = {tab:"acc"};
async function vAdm(v){
  var id = arg; if(!id){ v.innerHTML = '<p>?</p>'; return; }
  await loadRatings(); await names([id]);
  var info = null; try{ var sa = await sb.rpc("sale_admins"); info = (sa.data||[]).filter(function(x){ return x.id===id; })[0]; }catch(e){}
  var ar = await sb.from("accounts").select("*").eq("seller_id",id).order("created_at",{ascending:false}).limit(200);
  var A = (ar.data||[]).filter(function(a){ return a.status==="sotuvda" || (a.reserved_until && new Date(a.reserved_until).getTime()>Date.now()); });
  ACCS = A; await loadStories(); var P = PO.list.filter(function(p){ return p.author_id===id; });
  var name = (info&&info.name)||nm(id), nick = info&&info.nick, avt = (info&&info.avatar)||AVT[id], x = SR[id], tg = info ? safeTg(info.tg) : "";
  v.innerHTML = '<div class="apf"><button type="button" class="bk" data-act="bk" aria-label="Orqaga">‹</button><div class="apav">'+(avt?'<img alt="" src="'+h(avt)+'">':'<b>'+h(String(name).charAt(0).toUpperCase())+'</b>')+'</div><h2>'+h(name)+'</h2>'+(nick?'<p class="note">@'+h(nick)+'</p>':"")+
    '<button type="button" class="rvbtn" data-act="rv" data-id="'+h(id)+'">'+(x?stH(x.avg)+' <b>'+(+x.avg).toFixed(1)+'</b> · ':'★ ')+'Reyting va izohlarni ko\'rish</button>'+
    ((info&&info.phone)||tg?'<div class="apc2">'+(info&&info.phone?'<a class="btn sm" href="tel:'+h(String(info.phone).replace(/[^\d+]/g,""))+'">📞 '+h(info.phone)+'</a>':"")+(tg?'<a class="btn sm" target="_blank" rel="noopener" href="'+h(tg)+'">✈️ Telegram</a>':"")+'</div>':"")+
    '<div class="seg"><button type="button" class="'+(AP.tab==="acc"?"on":"")+'" data-act="ap-tab" data-id="acc">Akkauntlar <i>'+A.length+'</i></button><button type="button" class="'+(AP.tab==="post"?"on":"")+'" data-act="ap-tab" data-id="post">Postlar <i>'+P.length+'</i></button></div>'+
    (AP.tab==="acc" ? (A.length?'<div class="mg3">'+A.map(function(a){ var ph = (a.photos||[])[0]; return '<button type="button" class="mt" data-act="ap-acc" data-id="'+h(a.id)+'"><span class="mtp"'+(ph?' style="background-image:url(\''+h(ph)+'\')"':"")+'><em>'+h(a.rank)+'</em></span><span class="mti"><b>'+fmt(a.price)+'</b><small>Lv '+h(a.level)+' · '+h(a.id)+'</small></span></button>'; }).join("")+'</div>':'<p class="note ctr">Hozircha e\'lon yo\'q.</p>')
      : (P.length?'<div class="mg3">'+P.map(function(p,i){ return '<button type="button" class="mt pv" data-act="po-view" data-id="'+h(id)+'" data-i="'+i+'"><span class="mtp vid"><video muted playsinline preload="metadata" src="'+h(p.video)+'#t=0.5"></video><u>▶</u></span><span class="mti"><b>'+h((p.caption||"Video").slice(0,22))+'</b><small>'+h(new Date(p.created_at).toLocaleDateString())+'</small></span></button>'; }).join("")+'</div>':'<p class="note ctr">Hozircha post yo\'q.</p>'))+'</div>';
}

/* postlar (hikoyalar) */
var PO = {list:[],at:0};
async function loadStories(force){
  if(!force && Date.now()-PO.at<45000) return; PO.at = Date.now();
  try{ var r = await sb.from("posts").select("*").order("created_at",{ascending:false}).limit(120); PO.list = r.error ? [] : (r.data||[]); await names(PO.list.map(function(p){ return p.author_id; })); }catch(e){ PO.list = []; }
}
function drawStories(){
  var el = $("stories"); if(!el) return;
  var show = route==="market" || route==="home", by = {}, order = [];
  PO.list.forEach(function(p){ if(!by[p.author_id]){ by[p.author_id] = []; order.push(p.author_id); } by[p.author_id].push(p); });
  var add = isStaff() ? '<button type="button" class="stb" data-act="po-new"><span class="str add">+</span><span class="stn">Post</span></button>' : "";
  el.hidden = !show || (!order.length && !add);
  el.innerHTML = add+order.map(function(id){ return '<button type="button" class="stb" data-act="adm-go" data-id="'+h(id)+'"><span class="str">'+(AVT[id]?'<img alt="" src="'+h(AVT[id])+'">':'<b>'+h(String(nm(id)).charAt(0).toUpperCase())+'</b>')+'</span><span class="stn">'+h(String(nm(id)).slice(0,12))+'</span></button>'; }).join("");
}

var ACT = {
  "bk":function(){ if(history.length>1) history.back(); else location.hash = "#/"; },
  "adm-go":function(id){ location.hash = "#/adm/"+id; },
  "ap-tab":function(id){ AP.tab = id; render(); },
  "ap-acc":function(id){ var a = ACCS.filter(function(x){ return x.id===id; })[0]; if(a) openDlg(accCard(a)); },
  "sq-pick":async function(id){ var a = (window.__SA||[]).filter(function(x){ return x.id===id; })[0]; if(!a) return; SQ.adm = a; SQ.step = 2;
    try{ if(!sessionStorage.getItem("srm"+id)){ var m = await sb.from("messages").insert({thread:srThread(id),body:"Assalomu alaykum, akkaunt sotmoqchiman."}); if(!m.error) sessionStorage.setItem("srm"+id,"1"); } }catch(e){}
    render(); },
  "sq-back":function(){ SQ.step = 1; SQ.adm = null; render(); },
  "sq-prev":function(){ SQ.note = ($("sqn")||{}).value||""; SQ.step = 2; render(); },
  "sq-geo":function(){ if(!navigator.geolocation){ toast("Joylashuvni qo'lda yozing."); return; } toast("Aniqlanmoqda..."); navigator.geolocation.getCurrentPosition(function(p){ $("sql").value = p.coords.latitude.toFixed(5)+","+p.coords.longitude.toFixed(5); },function(){ toast("Aniqlab bo'lmadi. Manzilni qo'lda yozing."); },{timeout:10000}); },
  "sq-next":function(){ var er = $("sqe"), loc = $("sql").value.trim(), ph = $("sqt").value.trim(); SQ.loc = loc; SQ.phone = ph;
    if(!SQ.pass){ er.textContent = "Pasport rasmini yuklang."; return; } if(loc.length<2){ er.textContent = "Joylashuvni kiriting."; return; } if(ph.replace(/\D/g,"").length<7){ er.textContent = "Telefon raqamini to'g'ri kiriting."; return; }
    SQ.step = 3; render(); },
  "sq-rm":function(i){ SQ.photos.splice(+i,1); if(window.__sqDraw) window.__sqDraw(); },
  "sq-send":async function(){ var er = $("sqe"), go = $("sqgo"); SQ.note = $("sqn").value.trim(); er.textContent = "";
    if(SQ.photos.length<5){ er.textContent = "Kamida 5 ta rasm kerak ("+SQ.photos.length+"/5)."; return; }
    if(SQ.video && SQ.video.size>314572800){ er.textContent = "Video 300 MB dan oshmasin."; return; }
    go.disabled = true; var ps = $("sqps"), pb = $("sqpb");
    try{
      var uid = SESS.user.id; ps.textContent = "Pasport yuklanmoqda...";
      var pb1 = await compress(SQ.pass,1600), pp = uid+"/sr-"+rid()+".jpg", u1 = await sb.storage.from("kyc").upload(pp,pb1,{contentType:"image/jpeg"}); if(u1.error) throw u1.error;
      var urls = []; for(var i=0;i<SQ.photos.length;i++){ ps.textContent = "Rasmlar: "+(i+1)+"/"+SQ.photos.length; var bl = await compress(SQ.photos[i]), p = uid+"/"+rid()+".jpg", up = await sb.storage.from("photos").upload(p,bl,{contentType:"image/jpeg"}); if(up.error) throw up.error; urls.push(sb.storage.from("photos").getPublicUrl(p).data.publicUrl); }
      var vurl = null; if(SQ.video){ pb.hidden = false; vurl = await upVideo(SQ.video,function(q){ pb.firstChild.style.width = q+"%"; ps.textContent = "Video yuklanmoqda "+q+"%"; }); }
      var ins = await sb.from("sell_requests").insert({user_id:uid,admin_id:SQ.adm.id,phone:SQ.phone,location:SQ.loc,passport:pp,photos:urls,video:vurl,note:SQ.note}); if(ins.error) throw ins.error;
      await sb.from("messages").insert({thread:srThread(SQ.adm.id),body:"Akkaunt sotish so'rovi yuborildi. Telefon: "+SQ.phone+" · Joylashuv: "+SQ.loc+" · Rasmlar: "+urls.length+(vurl?" · Video bor":"")+(SQ.note?" · Izoh: "+SQ.note:"")});
      SQ.step = 4; SQ.pass = null; SQ.photos = []; SQ.video = null; SQ.note = ""; render();
    }catch(e){ er.textContent = /schema|relation|policy|violates/i.test(e.message||"") ? "Yuborib bo'lmadi: "+errMsg(e)+" (v19.sql Run qilinganmi?)" : errMsg(e); go.disabled = false; }
  },
  "sq-chat":function(id){ CH.cur = srThread(id); location.hash = "#/chat"; },
  "sq-open":function(id,el){ CH.cur = "sr:"+id+":"+el.getAttribute("data-a"); location.hash = "#/chat"; },
  "sq-pass":async function(path){ var r = await sb.storage.from("kyc").createSignedUrl(path,120); if(r.error){ toast(errMsg(r.error)); return; } window.open(r.data.signedUrl,"_blank"); },
  "sq-st":async function(id,el){ var s = el.getAttribute("data-s"); var r = await sb.from("sell_requests").update({status:s}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } toast(t("ok")); render(); },
  "sq-rate":function(id){ starDlg("Adminni baholang","Akkauntingiz sotildi. Admin ishidan qanchalik mamnunsiz?",function(st,cm){ return sb.rpc("rate_request",{p_id:id,p_stars:st,p_comment:cm}); }); },
  "mc-del":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.from("admin_cards").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "sale-add":async function(){ var q = ($("sau").value||"").trim().toLowerCase(); if(!q) return; var UL = window.__UL||[], u = UL.filter(function(x){ return String(x.email||"").toLowerCase()===q; })[0] || UL.filter(function(x){ return String(x.name||"").toLowerCase()===q; })[0]; if(!u){ toast("Foydalanuvchi topilmadi."); return; }
    if(!confirm("Bu foydalanuvchi akkaunt savdo admini bo'ladi. Davom etilsinmi?")) return; var r = await sb.rpc("set_sale_admin",{p_uid:u.id,p_on:true}); if(r.error){ toast(/function|schema cache/i.test(r.error.message||"")?"Avval v19.sql ni Run qiling.":errMsg(r.error)); return; } logA("Savdo admini: "+u.id.slice(0,8)); render(); },
  "sale-del":async function(id){ if(!confirm("Savdo admini olib tashlansinmi?")) return; var r = await sb.rpc("set_sale_admin",{p_uid:id,p_on:false}); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "po-new":function(){ openDlg('<h3>Video post qo\'yish</h3><p class="note">MP4 / H.264, 300 MB gacha. Masalan: sotuvdan keyingi izohlar yoki savdo videolari.</p><label><span>Video</span><input type="file" id="pov" accept="video/*"></label><label><span>Izoh (200 belgigacha)</span><textarea id="poc" maxlength="200" rows="3"></textarea></label><div class="pbar" id="pob" hidden><i></i></div><p class="note" id="pon"></p><p class="err" id="poe"></p><button class="btn p wide" type="button" data-act="po-go">Joylash</button>'); },
  "po-go":async function(id,el){ var f = ($("pov").files||[])[0], er = $("poe"); if(!f){ er.textContent = "Video tanlang."; return; } if(f.size>314572800){ er.textContent = "Video 300 MB dan oshmasin."; return; }
    el.disabled = true; try{ $("pob").hidden = false; var url = await upVideo(f,function(p){ $("pob").firstChild.style.width = p+"%"; $("pon").textContent = "Yuklanmoqda "+p+"%"; });
      var r = await sb.from("posts").insert({author_id:SESS.user.id,video:url,caption:$("poc").value.trim()}); if(r.error) throw r.error; closeDlg(); toast("Post joylandi."); await loadStories(true); drawStories();
    }catch(e){ er.textContent = /relation|schema/i.test(e.message||"")?"Avval v19.sql ni Run qiling.":errMsg(e); el.disabled = false; } },
  "po-view":function(id,el){ var L = PO.list.filter(function(p){ return p.author_id===id; });
    openDlg('<h3>'+h(nm(id))+'</h3><div class="pol">'+L.map(function(p,i){ return '<div class="poi" data-i="'+i+'"><video controls playsinline preload="metadata" src="'+h(p.video)+'"></video>'+(p.caption?'<p>'+h(p.caption)+'</p>':"")+'<p class="note">'+h(new Date(p.created_at).toLocaleDateString())+((SESS&&(SESS.user.id===p.author_id||isOwner()))?' · <a href="javascript:void(0)" data-act="po-del" data-id="'+h(p.id)+'">'+t("del")+'</a>':"")+'</p></div>'; }).join("")+'</div>'); var ix = el && el.getAttribute ? el.getAttribute("data-i") : null; if(ix!==null){ var tg = document.querySelector('.poi[data-i="'+ix+'"]'); if(tg) tg.scrollIntoView({block:"start"}); } },
  "po-del":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.from("posts").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } closeDlg(); await loadStories(true); drawStories(); },
  "auth":function(id){ authDlg(id); },
  "auth-sw":function(id){ authDlg(id); },
  "forgot":async function(){ var em = ($("ae")&&$("ae").value.trim()) || prompt(t("email")); if(!em) return; var r = await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname}); if(r.error){ toast(r.error.message); return; } resetDlg(em); },
  "av-rm":async function(){ var r = await sb.from("profiles").update({avatar:null}).eq("id",SESS.user.id); if(r.error){ toast(errMsg(r.error)); return; } await loadMe(); render(); },
  "oauth":async function(id){
    var m0 = t("prov_off"), e2 = $("aerr"), ua = navigator.userAgent||"";
    if(/Telegram|Instagram|FBAN|FBAV|Line\/|; wv\)/i.test(ua) && id!=="facebook"){ var mm = "Telegram/Instagram ichidagi brauzerda Google kirishi ishlamaydi. Saytni Safari yoki Chrome'da oching (⋯ → Brauzerda ochish)."; toast(mm); if(e2) e2.textContent = mm; return; }
    var cfg = null; try{ var rr = await fetch(SB_URL+"/auth/v1/settings",{headers:{apikey:SB_KEY}}); cfg = await rr.json(); }catch(x){}
    if(cfg && cfg.external && cfg.external[id]===false){ toast(m0); if(e2) e2.textContent = m0; return; }
    var r = await sb.auth.signInWithOAuth({provider:id,options:{redirectTo:location.origin+location.pathname}});
    if(r.error){ var m = /not enabled|Unsupported provider/i.test(r.error.message||"") ? m0 : r.error.message; toast(m); if(e2) e2.textContent = m; }
  },  "adel":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.rpc("delete_account",{p_id:id}); if(r.error){ toast(errMsg(r.error)); return; } ACCS = ACCS.filter(function(x){ return x.id!==id; }); toast(t("ok")); render(); },
  "sedit":function(id){ var a = MYA.filter(function(x){ return x.id===id; })[0]; if(!a) return;
    openDlg('<h3>'+h(a.id)+'</h3><form id="sef" class="fl" style="grid-template-columns:1fr"><label><span>'+t("rank")+'</span><select id="er">'+RANKS.map(function(r){ return '<option'+(r===a.rank?" selected":"")+'>'+r+'</option>'; }).join("")+'</select></label><label><span>'+t("lvl")+'</span><input id="el" type="number" min="1" max="100" required value="'+(+a.level||1)+'"></label><label><span>'+t("fskins")+'</span><input id="ek" type="number" min="0" max="5000" required value="'+(+a.skins||0)+'"></label><label><span>'+t("fmythic")+'</span><input id="em" type="number" min="0" max="2000" required value="'+(+a.mythic||0)+'"></label><label><span>'+t("fsc")+'</span><input id="esc" type="number" min="0" max="500" required value="'+(+a.supercars||0)+'"></label><label><span>'+t("fp")+'</span><input id="ep" type="number" min="10000" max="150000000" step="10000" required value="'+(+a.price||10000)+'"></label><label><span>'+t("fdesc")+'</span><textarea id="ed" maxlength="500" rows="3">'+h(a.description||"")+'</textarea></label><p class="err" id="eerr"></p><button class="btn p" type="submit">'+t("saved_btn")+'</button></form>');
    $("sef").addEventListener("submit",async function(e){ e.preventDefault(); var pl = {rank:$("er").value,level:+$("el").value,skins:+$("ek").value,mythic:+$("em").value,supercars:+$("esc").value,price:+$("ep").value,description:$("ed").value.trim()};
      var r = await sb.from("accounts").update(pl).eq("id",id).eq("seller_id",SESS.user.id);
      if(r.error && /schema cache|column/i.test(r.error.message||"")){ delete pl.supercars; r = await sb.from("accounts").update(pl).eq("id",id).eq("seller_id",SESS.user.id); }
      if(r.error){ $("eerr").textContent = errMsg(r.error); return; } closeDlg(); toast(t("saved")); render(); }); },
  "sdel":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.rpc("seller_delete_account",{p_id:id}); if(r.error){ toast(/deal_active/.test(r.error.message||"")?"Bitim ketayotgan e'lonni o'chirib bo'lmaydi.":errMsg(r.error)); return; } toast(t("ok")); render(); },
  "kreq":function(){ openDlg('<h3>HUJJATLARNI TAHRIRLASH</h3><form id="krf" class="fl" style="grid-template-columns:1fr"><label><span>Nima uchun tahrirlamoqchisiz? (50 ta belgigacha)</span><input id="krr" maxlength="50" required autocomplete="off"></label><p class="note" id="krc">0/50</p><p class="err" id="krerr"></p><button class="btn p" type="submit">Arizani yuborish</button></form>');
    $("krr").oninput = function(){ $("krc").textContent = this.value.length+"/50"; };
    $("krf").addEventListener("submit",async function(e){ e.preventDefault(); var v = $("krr").value.trim(); if(!v) return;
      var r = await sb.from("kyc_edit_requests").insert({user_id:SESS.user.id,reason:v.slice(0,50)});
      if(r.error){ $("krerr").textContent = /duplicate|unique/i.test(r.error.message||"")?"Ariza allaqachon yuborilgan.":errMsg(r.error); return; } closeDlg(); toast("Ariza yuborildi"); render(); }); },
  "kreq-ok":async function(id){ var r = await sb.rpc("decide_kyc_edit",{p_id:id,p_ok:true}); if(r.error){ toast(errMsg(r.error)); return; } toast(t("ok")); render(); },
  "kreq-no":async function(id){ var r = await sb.rpc("decide_kyc_edit",{p_id:id,p_ok:false}); if(r.error){ toast(errMsg(r.error)); return; } toast(t("ok")); render(); },
  "rent-buy":async function(id){ if(await needLogin()) return; var it = (window.__RENT||[]).filter(function(x){ return x.id===id; })[0]; if(!it) return; RB = {it:it,step:0,h:1,m:"uzs",oid:null}; rentDlg(); },
  "rent-h":function(id){ RB.h = +id; rentDlg(); },
  "rent-go":function(){ RB.step = 1; rentDlg(); },
  "rent-read":async function(){ var r = await sb.from("rent_cards").select("*"); RC = {}; (r.data||[]).forEach(function(c){ RC[c.k] = c; }); RB.step = 2; rentDlg(); },
  "rent-m":function(id){ RB.m = id; rentDlg(); },
  "rent-paid":async function(){ var r = await sb.rpc("rent_order",{p_item:RB.it.id,p_hours:RB.h}); if(r.error){ toast(/rented/.test(r.error.message||"")?"Bu akkaunt hozir band.":errMsg(r.error)); return; } RB.oid = r.data && r.data.id; RB.step = 3; rentDlg(); },
  "rent-chat":async function(id){ if(await needLogin()) return; var th = "rt:"+SESS.user.id; if(id==="order" && RB && RB.it){ await sb.from("messages").insert({thread:th,body:"Ijara to'lovi: "+RB.it.name+" · "+RB.h+" soat · "+fmt(RB.it.price_hour*RB.h)+" UZS. Chek quyida:"}); } closeDlg(); CH.cur = th; location.hash = "#/chat"; },
  "rent-ok":async function(id){ var r = await sb.rpc("rent_decide",{p_id:id,p_ok:true}); if(r.error){ toast(/rented/.test(r.error.message||"")?"Bu akkaunt hozir band.":errMsg(r.error)); return; } toast("Qabul qilindi. Taymer boshlandi."); render(); },
  "rent-no":async function(id){ if(!confirm("To'lov rad etilsinmi?")) return; var r = await sb.rpc("rent_decide",{p_id:id,p_ok:false}); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "rent-del":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.from("rent_items").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "rent-up":async function(id){ var m = Math.max.apply(null,(window.__RENT||[]).map(function(x){ return x.pos||0; }).concat([0])); var r = await sb.from("rent_items").update({pos:m+1}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "rent-adm-del":async function(){ if(!confirm("Ijara admini olib tashlansinmi?")) return; var r = await sb.rpc("set_rent_admin",{p_uid:null}); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "earn-start":async function(id){ if(await needLogin()) return; var ad = (window.__EARN||[]).filter(function(x){ return x.id===id; })[0]; if(!ad) return; EB = {ad:ad,step:0}; earnDlg(); },
  "earn-go":function(){ if(!$("eok")||!$("eok").checked){ toast("Avval qoidani o'qib, belgilang."); return; } EB.step = 1; earnDlg(); },
  "earn-del":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.from("earn_links").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "earn-adel":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.from("earn_ads").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "earn-st":async function(id){ var a = id.split("|"); var r = await sb.from("earn_links").update({status:a[1]}).eq("id",a[0]); if(r.error){ toast(errMsg(r.error)); return; } toast(t("ok")); render(); },
  "gar-del":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.from("garants").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "rate":function(id){ var st = 0;
    openDlg('<h3>Sotuvchini baholang</h3><div class="rate" id="rst">'+[1,2,3,4,5].map(function(i){ return '<button type="button" class="rs" data-n="'+i+'">★</button>'; }).join("")+'</div><label><span>Fikringiz (ixtiyoriy, 200 ta belgigacha)</span><textarea id="rcm" maxlength="200" rows="3"></textarea></label><p class="err" id="rerr"></p><button class="btn p wide" type="button" id="rsub">Yuborish</button>');
    var paint = function(){ document.querySelectorAll("#rst .rs").forEach(function(b){ b.classList.toggle("on",+b.dataset.n<=st); }); };
    document.querySelectorAll("#rst .rs").forEach(function(b){ b.addEventListener("click",function(){ st = +b.dataset.n; paint(); }); });
    $("rsub").addEventListener("click",async function(){
      if(!st){ $("rerr").textContent = "Yulduzni tanlang."; return; }
      var r = await sb.rpc("rate_seller",{p_deal:id,p_stars:st,p_comment:$("rcm").value.trim()});
      if(r.error){ $("rerr").textContent = /already_rated/.test(r.error.message||"")?"Siz allaqachon baholagansiz.":(/function|schema cache/i.test(r.error.message||"")?"Baholash hali yoqilmagan.":errMsg(r.error)); return; }
      closeDlg(); toast("Rahmat! Bahoyingiz qabul qilindi."); render(); }); },
  "rv":async function(id){
    var r = await sb.from("seller_reviews").select("*").eq("seller_id",id).order("created_at",{ascending:false}).limit(50), L = r.data||[];
    await names(L.map(function(x){ return x.buyer_id; })); await names([id]);
    var x = SR[id], sf = isStaff();
    openDlg('<h3>'+h(NAMES[id]||"Sotuvchi")+'</h3>'+(x?'<p class="rtgbig">'+stH(x.avg)+' <b>'+(+x.avg).toFixed(1)+'</b> <small>/ 5 · '+x.cnt+' ta baho</small></p>':"")+(L.length?L.map(function(v){ return '<div class="rvw"><p>'+stH(v.stars)+' <b>'+h(NAMES[v.buyer_id]||"Xaridor")+'</b> <small>'+h(new Date(v.created_at).toLocaleDateString())+'</small>'+(sf?' <button class="btn sm bad" type="button" data-act="rv-del" data-id="'+v.id+'">'+t("del")+'</button>':"")+'</p>'+(v.comment?'<p>'+h(v.comment)+'</p>':"")+'</div>'; }).join(""):'<p class="note">Hali baho yo\'q.</p>')); },
  "rv-del":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.from("seller_reviews").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } closeDlg(); toast(t("ok")); render(); },
  "bsell-chat":async function(){ var th = "sup:"+SESS.user.id; await sb.from("messages").insert({thread:th,body:"Assalomu alaykum, men ishga kirmoqchi edim. Qoida va pul topish tizimini o'rgata olasizmi?"}); CH.cur = th; location.hash = "#/chat"; },
  "sel-on":async function(id){ var r = await sb.rpc("set_seller",{p_uid:id,p_on:true}); if(r.error){ toast(errMsg(r.error)); return; } toast(t("ok")); render(); },
  "sel-off":async function(id){ if(!confirm("Sotuvchi ruxsati olib tashlansinmi?")) return; var r = await sb.rpc("set_seller",{p_uid:id,p_on:false}); if(r.error){ toast(errMsg(r.error)); return; } toast(t("ok")); render(); },
  "qsearch":function(){ MK.n = 12; drawMarket(); },
  "more":function(){ MK.n += 12; drawMarket(); },
  "rmx":function(){ try{ sessionStorage.setItem("rmd","1"); }catch(e){} var r = $("remind"); if(r) r.remove(); },
  "settings":function(){ if(window.OxFx) window.OxFx.settings(); },
  "pp-buy":async function(id){ if(await needLogin()) return; var it = (window.__PP||[]).filter(function(x){ return x.id===id; })[0]; if(!it) return; PPB = {it:it,step:1,m:"uzs"}; ppDlg(); },
  "pp-read":async function(){ var r = await sb.from("pp_cards").select("*"); PPC = {}; (r.data||[]).forEach(function(c){ PPC[c.k] = c; }); PPB.step = 2; ppDlg(); },
  "pp-m":function(id){ PPB.m = id; ppDlg(); },
  "pp-paid":function(){ PPB.step = 3; ppDlg(); },
  "pp-chat":async function(id){ if(await needLogin()) return; var th = "pp:"+SESS.user.id; if(id==="buy" && PPB && PPB.it){ await sb.from("messages").insert({thread:th,body:t("pp_order")+": "+PPB.it.name+" · "+fmt(PPB.it.amount)+" · "+fmt(PPB.it.price)+" UZS"}); } closeDlg(); CH.cur = th; location.hash = "#/chat"; },
  "pp-del":async function(id){ if(!confirm(t("del_q"))) return; var r = await sb.from("pp_items").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "pp-up":async function(id){ var m = Math.max.apply(null,(window.__PP||[]).map(function(x){ return x.pos||0; }).concat([0])); var r = await sb.from("pp_items").update({pos:m+1}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "pp-adm-del":async function(){ if(!confirm("PP admin olib tashlansinmi?")) return; var r = await sb.rpc("set_pp_admin",{p_uid:null}); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "rules-go":function(){ if(!$("rok")||!$("rok").checked){ toast(t("rules_need")); return; } var f = RCB; RCB = null; closeDlg(); if(f) f(); },
  "mtoggle":function(){ var m = $("umenu"); m.hidden = !m.hidden; },
  "logout":async function(){ await sb.auth.signOut(); ME = null; SESS = null; location.hash = "#/"; render(); },
  "att":function(){ var f = $("mfile"); if(f) f.click(); },
  "at":function(id){ AT = id; render(); },
  "gal":function(id,el){ var i = $("ph-"+id); if(i) i.src = el.getAttribute("data-u"); },
  "buy":async function(id){ if(await needLogin()) return; var a = ACCS.filter(function(x){ return x.id===id; })[0]; if(!a) return; if(SESS.user.id===a.seller_id){ toast(t("own")); return; } BUY = {a:a,mode:"full",term:60}; buyDlg(); },
  "bm":function(id){ BUY.mode = id; buyDlg(); },
  "bgo":async function(){ var r = await sb.rpc("create_deal",{p_acc:BUY.a.id,p_mode:BUY.mode,p_term:BUY.mode==="inst"?BUY.term:0}); if(r.error){ toast(errMsg(r.error)); return; } closeDlg(); toast(t("ok")); location.hash = "#/deals"; if(CDT===null) cdStart(); },
  "ask":async function(id){ if(await needLogin()) return; var a = ACCS.filter(function(x){ return x.id===id; })[0]; if(!a) return; if(a.seller_id===SESS.user.id){ toast(t("own")); return; } CH.cur = "dm:"+id+":"+SESS.user.id; location.hash = "#/chat"; if(route==="chat") render(); },
  "chat-pt":async function(id){ if(await needLogin()) return; if(id===SESS.user.id){ toast(t("own")); return; } CH.cur = "pt:"+id+":"+SESS.user.id; location.hash = "#/chat"; },
  "th":function(id){ CH.cur = id; CH.open = true; var w = $("tgw"); if(w) w.classList.add("open"); chatRefresh(true); },
  "chback":function(){ CH.open = false; var w = $("tgw"); if(w) w.classList.remove("open"); },
  "pay":async function(id){ var d = (window.__deals||[]).filter(function(x){ return x.id===id; })[0]; if(!d) return; var ac = []; try{ var a = await sb.from("accounts").select("seller_id").eq("id",d.account_id).maybeSingle(); if(a.data){ var c = await sb.from("admin_cards").select("*").eq("admin_id",a.data.seller_id).order("created_at"); ac = (c.data||[]).map(function(x){ return {k:x.id,name:x.label+(x.holder?" ("+x.holder+")":""),num:x.number}; }); } }catch(e){} var cs = ac.length?ac:(ST.cards||[]); PAY = {deal:d,ac:ac,method:(cs[0]&&cs[0].k)||"uz"}; payDlg(); },
  "pm":function(id){ PAY.method = id; payDlg(); },
  "pcopy":function(id){ var n = id.replace(/ /g,""); try{ navigator.clipboard.writeText(n); toast(t("copied")); }catch(e){ toast(id); } },
  "pgo":async function(){ if($("chk") && !$("chk").checked){ var e0 = $("perr"); if(e0) e0.textContent = t("chek_need"); return; } var m = PAY.method, r = await sb.rpc("submit_payment",{p_deal:PAY.deal.id,p_method:m,p_txid:m==="usdt"?$("tx").value.trim():null}); if(r.error){ var e = $("perr"); if(e) e.textContent = errMsg(r.error); return; } closeDlg(); toast(t("ok")); render(); },
  "ban":async function(id){ var why = prompt("Bloklash sababi:"); if(why===null) return; var r = await sb.from("profiles").update({banned:true,ban_reason:why}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("Bloklandi: "+id.slice(0,8)+" ("+why+")"); render(); },
  "unban":async function(id){ var r = await sb.from("profiles").update({banned:false,ban_reason:null}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("Blokdan chiqarildi: "+id.slice(0,8)); render(); },
  "kok":async function(id){ var r = await sb.from("profiles").update({kyc_status:"tasdiq"}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("Hujjat tasdiqlandi: "+id.slice(0,8)); render(); },
  "kno":async function(id){ var r = await sb.from("profiles").update({kyc_status:"rad"}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("Hujjat rad etildi: "+id.slice(0,8)); render(); },
  "kdoc":async function(id){ var u = (window.__U||[]).filter(function(x){ return x.id===id; })[0]; if(!u||!u.kyc||!u.kyc.passport) return; var r = await sb.storage.from("kyc").createSignedUrl(u.kyc.passport,120); if(r.error){ toast(errMsg(r.error)); return; } window.open(r.data.signedUrl,"_blank","noopener"); },
  "aok":async function(id){ var r = await sb.from("accounts").update({status:"sotuvda"}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("E'lon tasdiqlandi: "+id); render(); },
  "ano":async function(id){ var r = await sb.from("accounts").update({status:"rad"}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("E'lon rad etildi: "+id); render(); },
  "top":async function(id,el){ var on = el.getAttribute("data-v")==="1", r = await sb.from("accounts").update({top:on}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA(id+(on?" TOP qilindi":" TOP dan olindi")); render(); },
  "pok":async function(id){ var r = await sb.rpc("confirm_payment",{p_id:+id,p_ok:true}); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "pno":async function(id){ var r = await sb.rpc("confirm_payment",{p_id:+id,p_ok:false}); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "dact":async function(id,el){ if(!confirm("Aniq bajarilsinmi?")) return; var r = await sb.rpc("deal_action",{p_deal:id,p_action:el.getAttribute("data-v")}); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "pt-ok":async function(id){ if(!confirm("Kirish to'lovi olinganmi? Hamkor qilinsinmi?")) return; var r = await sb.rpc("approve_partner",{p_uid:id,p_fee:true}); if(r.error){ toast(errMsg(r.error)); return; } render(); },
  "pt-no":async function(id){ var r = await sb.from("applications").delete().eq("user_id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("Hamkor arizasi rad etildi"); render(); },
  "pt-del":async function(id){ if(!confirm("Hamkor olib tashlansinmi?")) return; var r = await sb.from("partners").delete().eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("Hamkor olib tashlandi"); render(); },
  "adm-add":async function(){
    var q = $("nu").value.trim().toLowerCase(); if(!q) return; var UL = window.__UL||[];
    var u = UL.filter(function(x){ return String(x.email||"").toLowerCase()===q; })[0] || UL.filter(function(x){ return String(x.name||"").toLowerCase()===q; })[0];
    if(!u){ toast("Bunday foydalanuvchi topilmadi. Avval u saytda ro'yxatdan o'tgan bo'lishi kerak."); return; }
    var id = u.id; if($("nsv") && $("nsv").value==="rent"){ if(!confirm("Bu foydalanuvchi ijara akkauntlar admini bo'ladi (eski admin almashadi). Davom etilsinmi?")) return; var rr = await sb.rpc("set_rent_admin",{p_uid:id}); if(rr.error){ toast(/function|schema cache|column/i.test(rr.error.message||"") ? "Avval v11.sql ni Supabase SQL Editor'da Run qiling." : errMsg(rr.error)); return; } toast("Ijara admini tayinlandi: "+u.email); render(); return; }
    if($("nsv") && $("nsv").value==="pp"){ if(!confirm("Bu foydalanuvchi PP savdo admini bo'ladi (eski PP admin almashadi). Davom etilsinmi?")) return; var rp = await sb.rpc("set_pp_admin",{p_uid:id}); if(rp.error){ var m0 = rp.error.message||""; if(/function|schema cache/i.test(m0)){ var c1 = await sb.from("profiles").update({pp_admin:false}).eq("pp_admin",true); var c2 = await sb.from("profiles").update({pp_admin:true}).eq("id",id); rp = {error:c1.error||c2.error}; if(rp.error) m0 = rp.error.message||m0; } if(rp.error){ toast(/pp_admin|column|schema cache|function/i.test(m0) ? "Avval v5.sql ni Supabase SQL Editor'da Run qiling. ("+m0+")" : errMsg(rp.error)); return; } } toast("PP admin tayinlandi: "+u.email); render(); return; }
    if(u.role==="admin"){ toast("Bu foydalanuvchi allaqachon admin."); return; } var r = await sb.from("profiles").update({role:"admin",perms:{}}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("Admin tayinlandi: "+id.slice(0,8)); render(); },
  "adm-del":async function(id){ if(!confirm("Admin olib tashlansinmi?")) return; var r = await sb.from("profiles").update({role:"user",perms:{}}).eq("id",id); if(r.error){ toast(errMsg(r.error)); return; } logA("Admin olib tashlandi: "+id.slice(0,8)); render(); },
  "perm":async function(id,el){ var T = (window.__T||[]).filter(function(x){ return x.id===id; })[0]; if(!T) return; var pm = Object.assign({},T.perms||{}); pm[el.getAttribute("data-p")] = el.checked; var r = await sb.from("profiles").update({perms:pm}).eq("id",id); if(r.error){ toast(errMsg(r.error)); el.checked = !el.checked; return; } T.perms = pm; logA("Huquq o'zgardi: "+T.name+" "+el.getAttribute("data-p")+"="+el.checked); }
};
document.addEventListener("click",function(e){
  var el = e.target.closest("[data-act]"); if(!el) return;
  if(el.tagName==="INPUT") return;
  var f = ACT[el.getAttribute("data-act")]; if(f){ e.preventDefault(); f(el.getAttribute("data-id"),el); }
});
document.addEventListener("change",function(e){ var el = e.target; if(el.tagName==="INPUT" && el.getAttribute("data-act")==="perm") ACT.perm(el.getAttribute("data-id"),el); });
$("dx").addEventListener("click",closeDlg);
document.addEventListener("click",function(e){ var m = $("umenu"); if(!m || m.hidden) return; if(e.target.closest("#authBtn")) return; m.hidden = true; });
$("lang").addEventListener("click",function(e){ var b = e.target.closest("button[data-l]"); if(!b) return; LG = b.getAttribute("data-l"); try{ localStorage.setItem("lg",LG); }catch(x){} document.documentElement.lang = LG; render(); });
window.addEventListener("hashchange",function(){ window.scrollTo(0,0); render(); });
(async function(){ document.documentElement.lang = LG; try{ await Promise.all([loadSettings(),loadMe()]); }catch(e){} if(isOwner() && !location.hash){ location.hash = "#/admin"; return; } render(); setTimeout(promptRatings,3000); })();
})();
