# 🙏 पाथेय मित्र — प्रदर्शन डैशबोर्ड

Performance dashboard for Pathey Kan (पाथेय मित्र) across 3 Prants of Rajasthan.

**Data:** 23,024 पाथेय मित्र | 1,38,826 Total Registrations | 10 April 2026

---

## 🚀 Deploy on Vercel (Easiest)

1. Push this folder to a **GitHub repository**
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — just click **Deploy**
5. Done! Your dashboard is live.

---

## 🚀 Deploy on GitHub Pages

1. Install dependencies: `npm install`
2. Add to `vite.config.js`: `base: '/<repo-name>/'`
3. Build: `npm run build`
4. Deploy the `dist/` folder to GitHub Pages

---

## 💻 Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
├── index.html          # Entry HTML
├── package.json        # Dependencies
├── vite.config.js      # Vite config
├── vercel.json         # Vercel config
└── src/
    ├── main.jsx        # React entry
    └── App.jsx         # Dashboard (all data + UI)
```

## 📊 Dashboard Tabs

| Tab | Content |
|-----|---------|
| 📊 सारांश | KPIs, Prant cards, charts, bucket distribution |
| 🏆 टॉप 200+ | Leaderboard of 24 top performers (200+ registrations) |
| 🗺️ ज़िला विश्लेषण | Top 15 Zilas bar chart + detailed table |
| 💡 गहन विश्लेषण | Insights, occupation breakdown, radar comparison |
