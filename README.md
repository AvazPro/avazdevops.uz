# Avaz Fayzullayev — DevOps Portfolio

Bitta sahifali (single-page), zamonaviy DevOps mavzusidagi portfolio sayt.

## Fayl strukturasi

```
portfolio/
├── index.html          # Asosiy HTML — barcha bo'limlar shu yerda
├── css/
│   └── style.css        # Barcha stillar (dizayn tokenlari, layout, komponentlar)
├── js/
│   └── script.js         # Typing effekti, mobil menyu, scroll-reveal, forma
├── assets/
│   └── favicon.svg      # Sayt ikonkasi
└── README.md
```

## Dizayn g'oyasi

- **Mavzu**: sayt DevOps pipeline metaforasi asosida qurilgan — navigatsiya
  bosqichlari (BUILD → TEST → RELEASE → DEPLOY → MONITOR) real CI/CD
  jarayoniga mos keladi.
- **Rang**: qorong'i "terminal" fon (`#0B0F14`), aksent ranglar — cyan, ko'k,
  amber, yashil (CI status ranglariga o'xshash).
- **Shrift**: sarlavhalar va texnik elementlar uchun `JetBrains Mono`, matn
  uchun `Inter`.
- **Signatura**: hero bo'limidagi "jonli" terminal oynasi — `whoami` buyrug'i
  avtomatik yoziladi va natija chiqadi.

## O'zingizga moslashtirish

1. `index.html` faylida shaxsiy ma'lumotlaringizni almashtiring:
   - Ism, lavozim, bio (`#hero`, `#about`)
   - Ko'nikmalar (`#skills`)
   - Loyihalar va GitHub havolalari (`#projects`)
   - Tajriba/ta'lim vaqt jadvali (`#experience`)
   - Email, GitHub, LinkedIn, Telegram havolalari (`#contact`)
2. Kontakt formasi hozircha faqat demo rejimida ishlaydi (backend yo'q).
   Haqiqiy xabar yuborish uchun uni [Formspree](https://formspree.io) yoki
   shunga o'xshash xizmatga ulashingiz mumkin — `<form>` ning `action`
   atributiga xizmat havolasini qo'shing.
3. Ranglarni o'zgartirish uchun `css/style.css` faylining eng boshidagi
   `:root { ... }` bo'limidagi qiymatlarni tahrirlang.

## O'z email backend'ingiz (Formspree'ga alternativ)

`backend/` papkasida Node.js + Express + Nodemailer asosida sodda backend bor —
kontakt formasidan kelgan xabarni to'g'ridan-to'g'ri sizning emailingizga yuboradi,
uchinchi tomon xizmatiga (Formspree) bog'liq bo'lmaydi.

**1. Sozlash:**

```bash
cd backend
cp .env.example .env
```

`.env` faylini oching va o'z ma'lumotlaringizni kiriting:
- `SMTP_USER` — sizning Gmail manzilingiz
- `SMTP_PASS` — Gmail **App Password** (oddiy parol emas! Google akkaunt →
  Security → 2-Step Verification → App Passwords orqali oling)
- `ALLOWED_ORIGIN` — saytingiz domeni (masalan `https://avazdevops.uz`)

**2. Docker bilan ishga tushirish:**

```bash
docker compose up --build
```

Backend `http://localhost:3001` da, sayt esa `http://localhost:8080` da ishlaydi.

**3. Frontend'ni backend'ga ulash:**

`js/script.js` faylida `CUSTOM_BACKEND_URL` o'zgaruvchisiga backend manzilingizni yozing:

```js
const CUSTOM_BACKEND_URL = 'https://api.avazdevops.uz/api/contact';
```

Bo'sh qoldirilsa, forma avtomatik Formspree'ga murojaat qiladi (hozirgi holat).

**Eslatma:** backend'ni ishga tushirish uchun GitHub Pages yetarli emas — bu faqat
statik fayllarni serve qiladi. Backend uchun VPS (masalan DigitalOcean, Timeweb,
Hetzner) yoki Render/Railway kabi bepul-boshlang'ich bulut xizmatlari kerak bo'ladi.

## Docker orqali ishga tushirish

Sayt Nginx asosidagi yengil Docker image sifatida ham ishlaydi.

**Docker Compose bilan (tavsiya etiladi):**

```bash
docker compose up --build
```

Sayt `http://localhost:8080` manzilida ochiladi.

**Oddiy Docker buyruqlari bilan:**

```bash
docker build -t avaz-portfolio .
docker run -d -p 8080:80 --name avaz-portfolio avaz-portfolio
```

To'xtatish uchun:

```bash
docker compose down
# yoki
docker stop avaz-portfolio && docker rm avaz-portfolio
```

## Ishga tushirish

Faylni oddiy brauzerda oching (`index.html`) yoki lokal server orqali:

```bash
python3 -m http.server 8000
```

so'ng brauzerda `http://localhost:8000` manzilini oching.

## Joylashtirish (deploy)

Statik sayt bo'lgani uchun quyidagilarda bepul joylashtirish mumkin:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages