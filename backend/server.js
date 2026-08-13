require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3001;

// ---------------------------------------------------------
// Xavfsizlik va asosiy sozlamalar
// ---------------------------------------------------------
const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:8080')
  .split(',')
  .map(o => o.trim());

app.use(cors({
  origin: (origin, callback) => {
    // Postman/cURL kabi originsiz so'rovlarga ham ruxsat (ixtiyoriy)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS: ruxsat etilmagan manba'));
    }
  }
}));

app.use(express.json({ limit: '10kb' }));

// Spam/floodni oldini olish — 15 daqiqada bitta IP'dan 5 ta so'rov
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { ok: false, error: 'Juda ko\'p so\'rov yuborildi. Birozdan so\'ng qayta urinib ko\'ring.' }
});

// ---------------------------------------------------------
// SMTP transporter (Gmail, Yandex, yoki istalgan SMTP provayder)
// ---------------------------------------------------------
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === 'true', // 465 uchun true, 587 uchun false
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// ---------------------------------------------------------
// Yordamchi: oddiy input tekshiruvi
// ---------------------------------------------------------
function validateContactInput({ name, email, message }) {
  const errors = [];
  if (!name || String(name).trim().length < 2) errors.push('Ism kamida 2 belgidan iborat bo\'lishi kerak.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Email manzili noto\'g\'ri.');
  if (!message || String(message).trim().length < 5) errors.push('Xabar juda qisqa.');
  if (name && String(name).length > 100) errors.push('Ism juda uzun.');
  if (message && String(message).length > 3000) errors.push('Xabar juda uzun.');
  return errors;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---------------------------------------------------------
// Marshrutlar
// ---------------------------------------------------------
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'avaz-portfolio-backend', time: new Date().toISOString() });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, message } = req.body || {};

  const errors = validateContactInput({ name, email, message });
  if (errors.length > 0) {
    return res.status(400).json({ ok: false, error: errors.join(' ') });
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Sayti" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO || process.env.SMTP_USER,
      replyTo: email,
      subject: `Yangi xabar: ${name} (portfolio saytidan)`,
      text: `Ism: ${name}\nEmail: ${email}\n\nXabar:\n${message}`,
      html: `
        <div style="font-family: monospace; background:#0B0F14; color:#D7DEE5; padding:20px; border-radius:8px;">
          <p><strong style="color:#4FD1C5;">Ism:</strong> ${escapeHtml(name)}</p>
          <p><strong style="color:#4FD1C5;">Email:</strong> ${escapeHtml(email)}</p>
          <p><strong style="color:#4FD1C5;">Xabar:</strong></p>
          <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `
    });

    res.json({ ok: true, message: 'Xabar muvaffaqiyatli yuborildi.' });
  } catch (err) {
    console.error('Email yuborishda xatolik:', err.message);
    res.status(500).json({ ok: false, error: 'Serverda xatolik yuz berdi. Birozdan so\'ng qayta urinib ko\'ring.' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend ${PORT}-portda ishga tushdi`);
});