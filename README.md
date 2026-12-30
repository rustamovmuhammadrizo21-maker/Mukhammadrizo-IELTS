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

## O'quv markazi boshqaruvi
| Rol | Nima qiladi |
|---|---|
| Admin | Hammasi: odamlar, guruhlar, davomat, to'lov, sozlamalar |
| Bosh o'qituvchi | Barcha guruh, davomat va odamlarni ko'radi, kurs qo'shadi. Pulni ko'rmaydi |
| O'qituvchi | O'z guruhlari: davomat (2 kun ichida tuzatadi), uy vazifasi, Writing va Speaking bahosi, profili |
| O'quvchi | Testlar, vazifalari, davomati va to'lovi |
| Ota-ona | Faqat o'z farzandi |

- To'lov = qatnashgan darslar ("keldi" va "kechikdi") × dars narxi. Narx davomat qilingan paytda yozib qo'yiladi, keyin o'zgarsa eski darslar hisobi o'zgarmaydi.
- To'lov eng eski qarzdan boshlab yopiladi. Muddat keyingi oyning Sozlamalardagi kunigacha.
- Hech narsa butunlay o'chmaydi: odam, guruh va kurs arxivlanadi, to'lov bekor qilinadi, davomat o'zgarishlari `attendance_log` da qoladi.
- Hisob-kitob testlari: `npm test`.

## Kontent
- Testlar `content/` papkasida, tekshirish: `npm run check:content`. Bu fayllardagi o'zgarish keyingi deployda bazaga tushadi.
- Admin paneldan ham bitta mashq (JSON) qo'shish, yashirish mumkin.
- Matnlar, audio va grafiklardagi raqamlar shu loyiha uchun yozilgan. Rasmiy IELTS materiali ishlatilmagan.
