# Klimat Hause x AIWA (Fullstack)

Premium sotuv sayti: frontend (React + Vite) + backend (Express API).

## Stack

- Frontend: React, TypeScript, Tailwind
- Backend: Express, JWT auth, JSON-based storage
- Admin: login, narx/chegirma boshqaruvi
- User: katalog, product detail, savat, buyurtma yaratish
- Integratsiya: Telegram/WhatsApp test linklari

## Papka tuzilmasi

- `src/` - frontend
- `server/` - backend API
- `server/data/db.json` - settings, product override, orders storage

## 1) Frontend ishga tushirish

1. Frontend dependency o'rnating:
   - `npm install`
2. Frontendni ishga tushiring:
   - `npm run dev`

## 2) Backend ishga tushirish

1. Backend papkaga kiring:
   - `cd server`
2. Dependency o'rnating:
   - `npm install`
3. Backendni ishga tushiring:
   - `npm run dev`

Backend default URL: `http://localhost:4000`

## .env fayllar

Frontend `.env`:

- `VITE_API_URL=http://localhost:4000/api`
- `VITE_COMPANY_PHONE=+998712000000`
- `VITE_COMPANY_EMAIL=info@klimathause.uz`
- `VITE_TELEGRAM_URL=https://t.me/klimathause_test`
- `VITE_WHATSAPP_URL=https://wa.me/998901234567?text=Salom%20Klimat%20Hause`

Backend `server/.env`:

- `PORT=4000`
- `CORS_ORIGIN=*`
- `JWT_SECRET=klimat_house_local_secret_2026`
- `ADMIN_EMAIL=owner@klimathause.uz`
- `ADMIN_PASSWORD=KlimatOwner2026!`

## Admin login

- Admin page: `/admin`
- Login:
  - Email: `owner@klimathause.uz`
  - Parol: `KlimatOwner2026!`

## Backend API

- `GET /api/health` - healthcheck
- `GET /api/settings` - public settings
- `GET /api/products/overrides` - narx override
- `POST /api/auth/login` - admin login
- `PUT /api/admin/products/:id/override` - narx/chegirma update (auth)
- `PUT /api/admin/settings` - settings update (auth)
- `POST /api/orders` - buyurtma yaratish
- `GET /api/admin/orders` - buyurtmalar (auth)

## Muhim eslatma (production)

- `JWT_SECRET` va admin parolni kuchli qiymatga almashtiring.
- HTTPS, rate-limit, validation va DB (PostgreSQL) bilan mustahkamlang.
- Telegram bot API / WhatsApp Business API real ulanishini qo'shing.

## Vercel Deploy (Frontend + API birga)

Loyiha Vercel serverless formatga moslandi:
- Frontend: `dist`
- API: `api/index.js`

### 1) Vercel CLI orqali deploy

```bash
npm i -g vercel
cd "LOYIHA_PAPKA"
vercel login
vercel
```

Production deploy:

```bash
vercel --prod
```

### 2) Vercel Environment Variables qo'shing

Project Settings -> Environment Variables:

- `ADMIN_EMAIL=owner@klimathause.uz`
- `ADMIN_PASSWORD=KlimatOwner2026!`
- `TOKEN_SECRET=sizning_kuchli_secret_qiymatingiz`
- `VITE_API_URL=/api`
- `VITE_COMPANY_PHONE=+998712000000`
- `VITE_COMPANY_EMAIL=info@klimathause.uz`
- `VITE_TELEGRAM_URL=https://t.me/klimathause_test`
- `VITE_WHATSAPP_URL=https://wa.me/998901234567?text=Salom%20Klimat%20Hause`

### 3) Muhim cheklov

Hozirgi `api/index.js` serverless `in-memory` store ishlatadi. Bu degani:
- demo va test uchun yaxshi;
- ammo cold start/deploydan keyin `orders` va adminda o'zgargan narxlar reset bo'lishi mumkin.

Production uchun keyingi qadam: Vercel KV yoki tashqi DB (masalan Supabase/Postgres) ulash.
