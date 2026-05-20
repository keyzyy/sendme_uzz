# SendMe — Next.js Loyihasi

## 🚀 Ishga tushirish

### 1. Talablar
- Node.js 18+ (https://nodejs.org)
- npm yoki yarn

### 2. O'rnatish

```bash
# Papkaga kiring
cd sendme

# Kutubxonalarni o'rnating
npm install

# Ishga tushiring
npm run dev
```

### 3. Brauzerda oching
```
http://localhost:3000
```

---

## 📁 Loyiha tuzilishi

```
sendme/
├── app/
│   ├── page.tsx              ← Landing page
│   ├── layout.tsx            ← Root layout
│   ├── globals.css           ← Global styles
│   ├── auth/
│   │   ├── layout.tsx        ← Auth layout (2 ustunli)
│   │   ├── login/page.tsx    ← Login sahifasi
│   │   └── register/page.tsx ← Ro'yxatdan o'tish (2 qadam)
│   └── dashboard/
│       └── page.tsx          ← Dashboard (login kerak)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        ← Sticky navbar
│   │   └── Footer.tsx        ← Footer
│   ├── sections/
│   │   ├── HeroSection.tsx   ← Hero + karta
│   │   ├── MarqueeSection.tsx← Shaharlar marquee
│   │   ├── StatsSection.tsx  ← Statistika
│   │   ├── HowItWorks.tsx    ← 3 qadam
│   │   ├── PricingSection.tsx← Narxlar
│   │   ├── TestimonialsSection.tsx
│   │   └── CtaSection.tsx    ← Email CTA
│   └── ui/
│       ├── Button.tsx        ← Qayta ishlatiladigan tugma
│       └── Input.tsx         ← Qayta ishlatiladigan input
└── lib/
    └── auth.tsx              ← Auth context (mock)
```

---

## 🔑 Demo hisoblar (login uchun)

| Ism | Email | Parol | Rol |
|-----|-------|-------|-----|
| Aziz Tursunov | aziz@demo.com | demo123 | Sender |
| Malika Yusupova | malika@demo.com | demo123 | Carrier |

---

## 📄 Sahifalar

| URL | Tavsif |
|-----|--------|
| `/` | Landing page |
| `/auth/login` | Kirish |
| `/auth/register` | Ro'yxatdan o'tish |
| `/dashboard` | Dashboard (himoyalangan) |

---

## ⚡ Keyingi qadamlar

1. **Backend** — Node.js + PostgreSQL qo'shish
2. **Real auth** — JWT token bilan
3. **Dashboard** — To'liq Sender/Carrier funksiyalari
4. **Tracking** — WebSocket real-time
5. **To'lov** — Payme/Click integratsiya
