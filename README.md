# Mukhammadrizo's IELTS

IELTS uchun mashq va full mock platformasi. Next.js + Postgres (Neon).

## O'z kompyuteringizda ishga tushirish
1. `npm install`
2. `.env.example` nusxasini `.env.local` deb saqlang, `DATABASE_URL`, `ADMIN_USERNAME` va `ADMIN_PASSWORD` (kamida 10 belgi) ni to'ldiring.
3. `npm run db:setup`, keyin `npm run dev`. Sayt: http://localhost:3000

## Joylash
- Sayt Vercel'da, baza Neon'da (`mukhammadrizos-ielts`). `main` ga push qilinsa, Vercel yangi versiyani o'zi joylaydi.
- Baza har bir build paytida `scripts/setup.mjs` orqali tayyorlanadi, mavjud ma'lumot o'chmaydi.
- `DATABASE_URL` faqat Vercel sozlamalarida turadi. Uni repoga yozmang.

## Dizayn
Fon animatsiyasi NeuroVortexEdu'dagi Particles komponenti (React Bits, MIT + Commons Clause), sozlamasi `components/WebBackground.tsx` da.

## Google bilan kirish
Google Cloud Console'da "Web application" turidagi OAuth client oching, "Authorized JavaScript origins" ga sayt manzilini qo'shing va Client ID ni Vercel'da `GOOGLE_CLIENT_ID` qilib kiriting. Client secret kerak emas. Qiymat bo'lmasa, tugma ko'rinmaydi.

## AI baho
`ANTHROPIC_API_KEY` kiritilsa yoqiladi (pullik). `AI_USER_DAILY` va `AI_TOTAL_DAILY` kunlik chegarani belgilaydi. Kalit bo'lmasa, Writing va Speaking `/admin` da qo'lda baholanadi. Speaking uchun AI Chrome'dagi nutqdan-matnga funksiyasiga tayanadi, talaffuzni baholamaydi.

## Kontent
- Testlar `content/` papkasida, tekshirish: `npm run check:content`. Bu fayllardagi o'zgarish keyingi deployda bazaga tushadi.
- Admin paneldan ham bitta mashq (JSON) qo'shish, yashirish mumkin.
- Matnlar, audio va grafiklardagi raqamlar shu loyiha uchun yozilgan. Rasmiy IELTS materiali ishlatilmagan.

## Dashboard

- **Kunlik streak:** kun Toshkent vaqti bilan hisoblanadi. Bitta mashq yoki mock tugatilsa, kun hisobga o'tadi. Bo'sh topshirilgan ish hisoblanmaydi.
- **Kunlik maqsad:** o'quvchi o'zi tanlaydi (1-10 ta mashq). Bitta full mock 4 ta mashqqa teng.
- **Faollik kalendari, yutuqlar, mock o'sishi** `lib/streak.ts` va `components/Streak.tsx` da.
- **O'quvchilar** bo'limi (`/students`) faqat adminga ochiq. O'quvchi faqat o'z dashboardini ko'radi.
- **Maqolalar:** `content/articles.json` (muallif: Mukhammadrizo). Har birida matn, so‘zlar va 5 ta savol bor. Javoblar serverda tekshiriladi, o'qilgan maqola streakka 1 ta mashq bo'lib yoziladi.
- Tekshirish: `npm test`

## Ko'rinish

- Tuzilishi NeuroVortexEdu dizayni asosida, sayt tili inglizcha. Asosiy ko'rinish qora, yorug' rejim quyosh/oy tugmasida.
- **Ranglar** `app/globals.css` faylining boshida: 1-qatorda qora, 2-qatorda yorug' rejim. Asosiy ko'k `--fill` (tugmalar), `--acc` (matn va belgilar), `--glow` (burchakdagi nur). Yashil faqat to'g'ri javob, qizil xato, to'q sariq esa maqsad va streak uchun.
- **Asoschi** ma'lumoti `lib/founder.ts` da, rasmi `public/founder/` da.
- **Manzillar:** `/practice`, `/mock`, `/articles`, `/results`, `/students`, `/login`, `/signup`. Eski o'zbekcha manzillar shularga yo'naltiriladi (`next.config.mjs`).
- **Logo** `components/ui.tsx` dagi `LogoMark`: M harfi to'rt chiziqdan (to'rt ko'nikma). Harakati `app/globals.css` oxiridagi `.lm` qoidalarida, uzluksiz. Brauzer belgisi `app/icon.svg` va `app/apple-icon.png`.
- **Qo'llanmalar** `/guides`: matni `content/guides.ts` da, noldan yozilgan. Ovozli misollar `public/audio/guide/` da. Mehmonlarga ham ochiq. Dashboarddagi "How to answer" tugmasi zaif savol turi bo'limiga olib boradi.
