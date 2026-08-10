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
