import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";

/* =========================================================
   VERIFIED DATA — Source: pracharak_10-04-2026.csv
   Total rows parsed: 23,024 (excluding 6 with blank prant)
   ========================================================= */

const DATA = {
  kpis: {
    total: 23024,
    totalReg: 138826,
    active: 11769,
    inactive: 11255,
    avg: 6.0,
    activePercent: 51.1,
  },

  prantStats: [
    { name: "जयपुर",      total: 7734,  reg: 42594,  active: 3944, inactive: 3790, avg: 5.5, zilas: 24, khands: 209, activePercent: 51.0 },
    { name: "जोधपुर",     total: 7448,  reg: 50301,  active: 3869, inactive: 3579, avg: 6.8, zilas: 21, khands: 172, activePercent: 51.9 },
    { name: "चित्तौड़गढ़", total: 7842,  reg: 45931,  active: 3956, inactive: 3886, avg: 5.9, zilas: 28, khands: 218, activePercent: 50.4 },
  ],

  top200: [
    { name: "Vansh Kansara",          prant: "जोधपुर",     zila: "बीकानेर महानगर",              khand: "लक्ष्मीनाथ नगर",  count: 360 },
    { name: "Mukesh Taylor",          prant: "जोधपुर",     zila: "बिलाड़ा जिला",               khand: "बिलाड़ा",         count: 342 },
    { name: "डॉ. गोपाल कुमावत",       prant: "चित्तौड़गढ़", zila: "राजसमन्द",                  khand: "राजसमन्द नगर",   count: 277 },
    { name: "नरेंद्र सिंह राणावत",      prant: "चित्तौड़गढ़", zila: "शाहपुरा जिला",              khand: "जहाजपुर",        count: 272 },
    { name: "SANWAR DAN CHARAN",      prant: "जोधपुर",     zila: "नोखा जिला",                 khand: "नोखा नगर",       count: 266 },
    { name: "SURESH JANGID",          prant: "जयपुर",      zila: "विध्याधर जिला ( भाग - 4 )",  khand: "विजय नगर",       count: 251 },
    { name: "श्री भावेश त्रिवेदी",      prant: "जोधपुर",     zila: "भीनमाल जिला",               khand: "सांचौर",          count: 250 },
    { name: "Vivek Joshi",            prant: "चित्तौड़गढ़", zila: "शाहपुरा जिला",              khand: "शाहपुरा",        count: 248 },
    { name: "सत्यनारायण नामा",        prant: "जयपुर",      zila: "टोंक जिला",                 khand: "टोंक",           count: 240 },
    { name: "Dr. narendra joshi",     prant: "चित्तौड़गढ़", zila: "उदयपुर महानगर",             khand: "रामकृष्ण नगर",   count: 237 },
    { name: "योगेश कुमार शर्मा",       prant: "चित्तौड़गढ़", zila: "बूंदी जिला",                khand: "बूंदी",           count: 227 },
    { name: "Ashok kumar",            prant: "जोधपुर",     zila: "डीडवाना जिला",              khand: "कुचामनसिटी",     count: 226 },
    { name: "अमृत असावा",             prant: "जोधपुर",     zila: "सिरोही जिला",               khand: "रेवदर",          count: 221 },
    { name: "पवन कुमार अग्रवाल",      prant: "जोधपुर",     zila: "सिरोही जिला",               khand: "स्वरूपगंज",      count: 218 },
    { name: "भगत सिंह",               prant: "जयपुर",      zila: "झुंझुनूं जिला",              khand: "झुंझुनूं",        count: 217 },
    { name: "दिलीप सिंह चारण",         prant: "जोधपुर",     zila: "पाली जिला",                 khand: "रोहट",           count: 211 },
    { name: "Om Prakash Puniya",      prant: "जोधपुर",     zila: "खाजूवाला जिला",             khand: "बज्जू",          count: 211 },
    { name: "Om prakash Verma",       prant: "जयपुर",      zila: "विध्याधर जिला ( भाग - 4 )",  khand: "विद्याधर नगर",   count: 211 },
    { name: "CHANDRA SHEKHAR SAHU",   prant: "चित्तौड़गढ़", zila: "बूंदी जिला",                khand: "इन्द्रगढ़",      count: 207 },
    { name: "शिवराज",                 prant: "चित्तौड़गढ़", zila: "अजमेर महानगर",              khand: "दयानन्द नगर",    count: 205 },
    { name: "कौशल नरेश शर्मा",        prant: "जयपुर",      zila: "टोंक जिला",                 khand: "मालपुरा नगर",    count: 202 },
    { name: "RAJESH SEN",             prant: "जोधपुर",     zila: "भीनमाल जिला",               khand: "भीनमाल",         count: 201 },
    { name: "Kanhaiya Lal chaurasia", prant: "जयपुर",      zila: "श्री माधोपुर जिला",          khand: "श्री माधोपुर",   count: 201 },
    { name: "महेंद्र कुमार",           prant: "जोधपुर",     zila: "सूरतगढ़ जिला",              khand: "घड़साना",         count: 200 },
  ],

  bucketData: [
    { prant: "जयपुर",      "शून्य": 3790, "1-9": 2672, "10-49": 1115, "50-99": 63, "100-199": 88,  "200+": 6  },
    { prant: "जोधपुर",     "शून्य": 3579, "1-9": 2338, "10-49": 1340, "50-99": 67, "100-199": 113, "200+": 11 },
    { prant: "चित्तौड़गढ़", "शून्य": 3886, "1-9": 2644, "10-49": 1134, "50-99": 91, "100-199": 80,  "200+": 7  },
  ],

  topZilas: [
    { prant: "जयपुर",      zila: "विध्याधर जिला ( भाग - 4 )", total: 655, reg: 5534, active: 408, avg: 8.4 },
    { prant: "जोधपुर",     zila: "जोधपुर महानगर",             total: 681, reg: 5066, active: 367, avg: 7.4 },
    { prant: "चित्तौड़गढ़", zila: "कोटा महानगर",              total: 520, reg: 4464, active: 344, avg: 8.6 },
    { prant: "जोधपुर",     zila: "बाड़मेर जिला",              total: 956, reg: 4416, active: 400, avg: 4.6 },
    { prant: "जोधपुर",     zila: "बालोतरा जिला",             total: 637, reg: 4403, active: 375, avg: 6.9 },
    { prant: "चित्तौड़गढ़", zila: "अजमेर महानगर",             total: 583, reg: 3920, active: 292, avg: 6.7 },
    { prant: "जोधपुर",     zila: "फलौदी जिला",              total: 449, reg: 3191, active: 287, avg: 7.1 },
    { prant: "जयपुर",      zila: "टोंक जिला",                total: 454, reg: 2994, active: 256, avg: 6.6 },
    { prant: "चित्तौड़गढ़", zila: "बूंदी जिला",               total: 350, reg: 2883, active: 173, avg: 8.2 },
    { prant: "जोधपुर",     zila: "सिरोही जिला",              total: 312, reg: 2766, active: 188, avg: 8.9 },
    { prant: "जयपुर",      zila: "सीकर जिला",               total: 526, reg: 2763, active: 188, avg: 5.3 },
    { prant: "जयपुर",      zila: "भिवाड़ी जिला",             total: 362, reg: 2496, active: 171, avg: 6.9 },
    { prant: "जयपुर",      zila: "धौलपुर जिला",             total: 289, reg: 2437, active: 217, avg: 8.4 },
    { prant: "जयपुर",      zila: "श्री माधोपुर जिला",        total: 367, reg: 2418, active: 184, avg: 6.6 },
    { prant: "जोधपुर",     zila: "भीनमाल जिला",             total: 109, reg: 2398, active: 109, avg: 22.0 },
  ],

  topOcc: [
    { name: "Teacher",  count: 1358 },
    { name: "अध्यापक",  count: 925  },
    { name: "Student",  count: 599  },
    { name: "कृषि",     count: 558  },
    { name: "निजी",     count: 474  },
    { name: "शिक्षक",   count: 406  },
    { name: "अध्यापन",  count: 401  },
    { name: "Business", count: 400  },
    { name: "Advocate", count: 292  },
    { name: "व्यापार",  count: 268  },
  ],
};

/* =========================================================
   THEME & CONSTANTS
   ========================================================= */

const PRANT_COLORS = { "जयपुर": "#E8833A", "जोधपुर": "#3A86E8", "चित्तौड़गढ़": "#2ECC71" };
const PIE_COLORS   = ["#E8833A", "#3A86E8", "#2ECC71"];
const MEDAL        = ["🥇", "🥈", "🥉"];

const fmt = (n) => n?.toLocaleString("hi-IN") ?? n;

/* =========================================================
   REUSABLE COMPONENTS
   ========================================================= */

const s = {
  bg:      "#0d0d1a",
  card:    "#151528",
  border:  "#1e1e3a",
  text:    "#e8e8f0",
  muted:   "#8888aa",
  accent:  "#E8833A",
};

function KPICard({ label, value, sub, icon, color }) {
  return (
    <div style={{
      background: s.card, borderRadius: 14, padding: "20px 22px",
      border: `1px solid ${s.border}`, position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 14, right: 18, fontSize: 30, opacity: 0.12 }}>{icon}</div>
      <div style={{ fontSize: 11, color: s.muted, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 900, color: color || s.text, lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: s.muted, marginTop: 6 }}>{sub}</div>}
    </div>
  );
}

function SectionTitle({ children, emoji }) {
  return (
    <h2 style={{
      fontSize: 18, fontWeight: 700, color: s.text, margin: "36px 0 18px",
      display: "flex", alignItems: "center", gap: 8,
      borderBottom: `2px solid ${s.accent}`, paddingBottom: 10,
    }}>
      <span style={{ fontSize: 22 }}>{emoji}</span> {children}
    </h2>
  );
}

function Tab({ active, onClick, children }) {
  return (
    <button onClick={onClick} style={{
      padding: "8px 20px", borderRadius: 24, border: "none", cursor: "pointer",
      fontSize: 13, fontWeight: 700,
      background: active ? s.accent : s.card,
      color: active ? "#fff" : s.muted,
      transition: "all .2s",
      boxShadow: active ? "0 4px 16px #E8833A44" : "none",
    }}>
      {children}
    </button>
  );
}

function PrantBadge({ name }) {
  const c = PRANT_COLORS[name] || "#888";
  return (
    <span style={{
      background: c + "22", color: c,
      padding: "3px 12px", borderRadius: 10, fontSize: 11, fontWeight: 700,
    }}>
      {name}
    </span>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#1a1a2e", border: "1px solid #333",
      borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 12,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || p.fill, marginBottom: 2 }}>
          {p.name}: <b>{fmt(p.value)}</b>
        </div>
      ))}
    </div>
  );
}

function CardBox({ children, style: extra }) {
  return (
    <div style={{
      background: s.card, borderRadius: 14, padding: 18,
      border: `1px solid ${s.border}`, ...extra,
    }}>
      {children}
    </div>
  );
}

function ChartLabel({ children }) {
  return <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: s.muted }}>{children}</div>;
}

/* =========================================================
   MAIN DASHBOARD
   ========================================================= */

export default function App() {
  const [prantFilter, setPrantFilter] = useState("सभी");
  const [tab, setTab] = useState("overview");

  const d = DATA;
  const filteredTop200 = prantFilter === "सभी" ? d.top200 : d.top200.filter((t) => t.prant === prantFilter);
  const filteredZilas  = prantFilter === "सभी" ? d.topZilas : d.topZilas.filter((t) => t.prant === prantFilter);

  const prantRegData       = d.prantStats.map((p) => ({ name: p.name, "कुल पंजीकरण": p.reg, "पाथेय मित्र": p.total }));
  const prantPieData       = d.prantStats.map((p) => ({ name: p.name, value: p.total }));
  const activeInactiveData = d.prantStats.map((p) => ({ name: p.name, "सक्रिय": p.active, "निष्क्रिय": p.inactive }));

  const radarData = d.prantStats.map((p) => ({
    subject: p.name,
    "पाथेय मित्र (×100)":    Math.round(p.total / 100),
    "पंजीकरण (×1K)":      Math.round(p.reg / 1000),
    "सक्रियता %":          p.activePercent,
    "ज़िले":               p.zilas,
  }));

  const tabs = [
    ["overview",    "📊 सारांश"],
    ["leaderboard", "🏆 टॉप 200+"],
    ["zilas",       "🗺️ ज़िला विश्लेषण"],
    ["insights",    "💡 गहन विश्लेषण"],
  ];

  const thStyle = {
    padding: "12px 14px", textAlign: "left", color: s.accent,
    fontWeight: 700, fontSize: 12, whiteSpace: "nowrap",
  };

  const tdStyle = { padding: "10px 14px" };

  return (
    <div style={{
      fontFamily: "'Noto Sans Devanagari', sans-serif",
      background: s.bg, color: s.text, minHeight: "100vh", padding: "28px 16px",
    }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>

        {/* ——— HEADER ——— */}
        <header style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 13, color: s.accent, fontWeight: 700, letterSpacing: 3, marginBottom: 6 }}>
            राजस्थान प्रान्त
          </div>
          <h1 style={{
            fontSize: 28, fontWeight: 900, margin: 0,
            background: "linear-gradient(135deg, #E8833A, #3A86E8)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            🙏 पाथेय मित्र — प्रदर्शन डैशबोर्ड
          </h1>
          <div style={{ fontSize: 12, color: s.muted, marginTop: 6 }}>
            दिनांक: १० अप्रैल २०२६ &nbsp;|&nbsp; कुल डेटा: {fmt(d.kpis.total)} पाथेय मित्र
          </div>
        </header>

        {/* ——— TABS ——— */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20, flexWrap: "wrap" }}>
          {tabs.map(([k, label]) => (
            <Tab key={k} active={tab === k} onClick={() => setTab(k)}>{label}</Tab>
          ))}
        </div>

        {/* ——— PRANT FILTER ——— */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24, flexWrap: "wrap" }}>
          {["सभी", "जयपुर", "जोधपुर", "चित्तौड़गढ़"].map((p) => (
            <button key={p} onClick={() => setPrantFilter(p)} style={{
              padding: "6px 16px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer",
              border: prantFilter === p ? `2px solid ${s.accent}` : `1px solid ${s.border}`,
              background: prantFilter === p ? s.accent + "22" : s.card,
              color: prantFilter === p ? s.accent : s.muted,
            }}>
              {p === "सभी" ? "🔷 सभी प्रान्त" : p}
            </button>
          ))}
        </div>

        {/* ================================================================
            TAB: OVERVIEW
            ================================================================ */}
        {tab === "overview" && (
          <>
            {/* KPI Row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
              <KPICard icon="👥" label="कुल पाथेय मित्र"      value={fmt(d.kpis.total)}    color="#E8833A" />
              <KPICard icon="✅" label="सक्रिय मित्र"       value={fmt(d.kpis.active)}   sub={`${d.kpis.activePercent}% कुल का`} color="#2ECC71" />
              <KPICard icon="📉" label="निष्क्रिय मित्र"    value={fmt(d.kpis.inactive)} sub="शून्य पंजीकरण" color="#E74C3C" />
              <KPICard icon="🌟" label="200+ पंजीकरण वाले" value={d.top200.length}       sub="सर्वश्रेष्ठ प्रदर्शक" color="#F39C12" />
            </div>

            {/* Prant Summary Cards */}
            <SectionTitle emoji="🏛️">प्रान्त-वार सारांश</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 16 }}>
              {d.prantStats.map((p) => (
                <div key={p.name} style={{
                  background: s.card, borderRadius: 14, padding: 22,
                  border: `2px solid ${PRANT_COLORS[p.name]}33`, position: "relative",
                }}>
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: 4,
                    background: PRANT_COLORS[p.name], borderRadius: "14px 14px 0 0",
                  }} />
                  <div style={{ fontSize: 18, fontWeight: 800, color: PRANT_COLORS[p.name], marginBottom: 14 }}>{p.name}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px", fontSize: 13 }}>
                    {[
                      ["पाथेय मित्र",   fmt(p.total)],
                      ["सक्रिय",      <span style={{ color: "#2ECC71" }}>{fmt(p.active)}</span>],
                      ["निष्क्रिय",    <span style={{ color: "#E74C3C" }}>{fmt(p.inactive)}</span>],
                      ["सक्रियता",    `${p.activePercent}%`],
                      ["संघ ज़िले",   p.zilas],
                      ["संघ खंड",     p.khands],
                    ].map(([lbl, val], i) => (
                      <div key={i}>
                        <span style={{ color: s.muted }}>{lbl}: </span><b>{val}</b>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <SectionTitle emoji="📊">प्रान्त तुलना</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
              <CardBox>
                <ChartLabel>✅ सक्रिय पाथेय मित्र — प्रान्त अनुसार</ChartLabel>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={activeInactiveData} barSize={32}>
                    <XAxis dataKey="name" tick={{ fill: s.muted, fontSize: 12 }} axisLine={false} />
                    <YAxis tick={{ fill: s.muted, fontSize: 10 }} axisLine={false} />
                    <Tooltip content={<ChartTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="सक्रिय" fill="#2ECC71" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="निष्क्रिय" fill="#E74C3C" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardBox>

              <CardBox>
                <ChartLabel>👥 पाथेय मित्र वितरण</ChartLabel>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={prantPieData} cx="50%" cy="50%"
                      innerRadius={55} outerRadius={85} dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false} style={{ fontSize: 11 }}
                    >
                      {prantPieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                    </Pie>
                    <Tooltip content={<ChartTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </CardBox>
            </div>


            {/* Performance Buckets */}
            <SectionTitle emoji="📈">प्रदर्शन श्रेणी वितरण (प्रान्त-वार)</SectionTitle>
            <CardBox>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={d.bucketData} barSize={14}>
                  <XAxis dataKey="prant" tick={{ fill: s.muted, fontSize: 12 }} axisLine={false} />
                  <YAxis tick={{ fill: s.muted, fontSize: 10 }} axisLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="शून्य"   fill="#555"    radius={[4, 4, 0, 0]} />
                  <Bar dataKey="1-9"     fill="#9B59B6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="10-49"   fill="#3498DB" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="50-99"   fill="#F39C12" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="100-199" fill="#E67E22" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="200+"    fill="#E74C3C" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardBox>
          </>
        )}

        {/* ================================================================
            TAB: LEADERBOARD
            ================================================================ */}
        {tab === "leaderboard" && (
          <>
            <SectionTitle emoji="🏆">200+ पंजीकरण — सर्वश्रेष्ठ पाथेय मित्र</SectionTitle>
            <div style={{ fontSize: 13, color: s.muted, marginBottom: 18 }}>
              कुल <b style={{ color: s.accent }}>{filteredTop200.length}</b> पाथेय मित्र ने 200 या अधिक सदस्य जोड़े हैं
            </div>

            <CardBox style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: "#1a1a35", borderBottom: `2px solid ${s.accent}` }}>
                      {["#", "नाम", "प्रान्त", "संघ ज़िला", "संघ खंड", "पंजीकरण"].map((h) => (
                        <th key={h} style={thStyle}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTop200.map((r, i) => (
                      <tr key={i} style={{
                        borderBottom: `1px solid ${s.border}`,
                        background: i < 3 ? "#1a1a30" : "transparent",
                      }}>
                        <td style={{ ...tdStyle, fontWeight: 800, fontSize: 18, width: 48 }}>
                          {i < 3 ? MEDAL[i] : i + 1}
                        </td>
                        <td style={{ ...tdStyle, fontWeight: 700, whiteSpace: "nowrap" }}>{r.name}</td>
                        <td style={tdStyle}><PrantBadge name={r.prant} /></td>
                        <td style={{ ...tdStyle, color: s.muted, whiteSpace: "nowrap" }}>{r.zila}</td>
                        <td style={{ ...tdStyle, color: s.muted, whiteSpace: "nowrap" }}>{r.khand}</td>
                        <td style={tdStyle}>
                          <span style={{
                            background: r.count >= 300 ? "#E74C3C33" : r.count >= 250 ? "#F39C1233" : "#2ECC7133",
                            color:      r.count >= 300 ? "#E74C3C" : r.count >= 250 ? "#F39C12" : "#2ECC71",
                            padding: "4px 14px", borderRadius: 12, fontWeight: 800, fontSize: 15,
                          }}>
                            {fmt(r.count)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardBox>

            {/* Prant-wise 200+ summary */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginTop: 24 }}>
              {d.prantStats.map((p) => {
                const list = d.top200.filter((t) => t.prant === p.name);
                const topOne = list[0];
                return (
                  <CardBox key={p.name} style={{ border: `1px solid ${PRANT_COLORS[p.name]}44`, textAlign: "center" }}>
                    <div style={{ fontSize: 32, fontWeight: 900, color: PRANT_COLORS[p.name] }}>{list.length}</div>
                    <div style={{ fontSize: 12, color: s.muted, marginBottom: 8 }}>200+ मित्र — {p.name}</div>
                    {topOne && (
                      <div style={{ fontSize: 11, color: s.text, fontWeight: 600 }}>
                        🏆 {topOne.name} ({topOne.count})
                      </div>
                    )}
                  </CardBox>
                );
              })}
            </div>
          </>
        )}

        {/* ================================================================
            TAB: ZILA ANALYSIS
            ================================================================ */}
        {tab === "zilas" && (
          <>
            <SectionTitle emoji="🗺️">शीर्ष ज़िला — पंजीकरण के अनुसार</SectionTitle>
            <CardBox style={{ marginBottom: 20 }}>
              <ResponsiveContainer width="100%" height={380}>
                <BarChart data={filteredZilas} layout="vertical" barSize={18} margin={{ left: 130 }}>
                  <XAxis type="number" tick={{ fill: s.muted, fontSize: 10 }} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(1)}K`} />
                  <YAxis type="category" dataKey="zila" tick={{ fill: "#ccc", fontSize: 11 }} axisLine={false} width={130} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="reg" name="पंजीकरण" radius={[0, 8, 8, 0]}>
                    {filteredZilas.map((e, i) => <Cell key={i} fill={PRANT_COLORS[e.prant]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardBox>

            {/* Zila Table */}
            <CardBox style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: "#1a1a35" }}>
                      {["ज़िला", "प्रान्त", "पाथेय मित्र", "सक्रिय"].map((h) => (
                        <th key={h} style={thStyle}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredZilas.map((r, i) => (
                      <tr key={i} style={{ borderBottom: `1px solid ${s.border}` }}>
                        <td style={{ ...tdStyle, fontWeight: 600, whiteSpace: "nowrap" }}>{r.zila}</td>
                        <td style={tdStyle}><PrantBadge name={r.prant} /></td>
                        <td style={tdStyle}>{fmt(r.total)}</td>
                        <td style={{ ...tdStyle, color: "#2ECC71" }}>{fmt(r.active)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardBox>
          </>
        )}

        {/* ================================================================
            TAB: INSIGHTS
            ================================================================ */}
        {tab === "insights" && (
          <>
            <SectionTitle emoji="💡">गहन विश्लेषण</SectionTitle>

            {/* Insight Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginBottom: 28 }}>
              {[
                {
                  color: "#E8833A", icon: "🔥", title: "सबसे सक्रिय प्रान्त",
                  body: <>
                    <b>जोधपुर प्रान्त</b> — <b style={{ color: "#2ECC71" }}>51.9%</b> सक्रियता दर के साथ अग्रणी।
                    कुल <b>3,869</b> सक्रिय पाथेय मित्र इस प्रान्त में कार्यरत हैं।
                  </>,
                },
                {
                  color: "#E74C3C", icon: "⚠️", title: "चिंता का विषय",
                  body: <>
                    <b>48.9%</b> पाथेय मित्र ने अभी तक <b>एक भी पंजीकरण नहीं</b> किया।
                    कुल <b>11,255</b> निष्क्रिय मित्र।
                  </>,
                },
                {
                  color: "#2ECC71", icon: "🌟", title: "अग्रणी ज़िला",
                  body: <>
                    <b>भीनमाल जिला</b> (जोधपुर) — केवल <b>109</b> मित्र, लेकिन औसत
                    <b style={{ color: "#2ECC71" }}> 22.0</b> पंजीकरण — सबसे प्रभावी ज़िला!
                  </>,
                },
              ].map((c, i) => (
                <div key={i} style={{
                  background: `linear-gradient(135deg, ${c.color}22, ${c.color}05)`,
                  borderRadius: 14, padding: 20, border: `1px solid ${c.color}33`,
                }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: c.color, marginBottom: 10 }}>
                    {c.icon} {c.title}
                  </div>
                  <div style={{ fontSize: 13, color: s.text, lineHeight: 1.7 }}>{c.body}</div>
                </div>
              ))}
            </div>

            {/* Occupation Chart */}
            <SectionTitle emoji="💼">व्यवसाय अनुसार पाथेय मित्र</SectionTitle>
            <CardBox>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={d.topOcc} layout="vertical" barSize={20} margin={{ left: 80 }}>
                  <XAxis type="number" tick={{ fill: s.muted, fontSize: 10 }} axisLine={false} />
                  <YAxis type="category" dataKey="name" tick={{ fill: "#ccc", fontSize: 12 }} axisLine={false} width={80} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="count" name="संख्या" fill="#9B59B6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div style={{ fontSize: 12, color: s.muted, marginTop: 10, textAlign: "center" }}>
                शिक्षक (Teacher + अध्यापक + शिक्षक + अध्यापन) = ~<b style={{ color: "#9B59B6" }}>3,090</b> — सबसे बड़ा समूह
              </div>
            </CardBox>

            {/* Radar */}
            <SectionTitle emoji="🎯">प्रान्त बहु-आयामी तुलना</SectionTitle>
            <CardBox>
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#333" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#ccc", fontSize: 12 }} />
                  <PolarRadiusAxis tick={{ fill: "#666", fontSize: 10 }} />
                  <Radar name="पाथेय मित्र (×100)" dataKey="पाथेय मित्र (×100)" stroke="#E8833A" fill="#E8833A" fillOpacity={0.2} />
                  <Radar name="पंजीकरण (×1K)"   dataKey="पंजीकरण (×1K)"   stroke="#3A86E8" fill="#3A86E8" fillOpacity={0.2} />
                  <Radar name="सक्रियता %"       dataKey="सक्रियता %"       stroke="#2ECC71" fill="#2ECC71" fillOpacity={0.2} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardBox>

          </>
        )}

        {/* ——— FOOTER ——— */}
        <footer style={{
          textAlign: "center", marginTop: 40, padding: 18,
          color: s.muted, fontSize: 11, borderTop: `1px solid ${s.border}`,
        }}>
          पाथेय मित्र प्रदर्शन डैशबोर्ड &nbsp;|&nbsp; डेटा दिनांक: १० अप्रैल २०२६ &nbsp;|&nbsp; राजस्थान प्रान्त
        </footer>
      </div>
    </div>
  );
}
