import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
const API = import.meta.env.VITE_API_URL || "https://hopeconnect-backend-production.up.railway.app";

const COLORS = {
  forest: "#1a6b4a",
  forestLight: "#2a8f64",
  forestDark: "#0f4a32",
  sand: "#f5f0e8",
  clay: "#c9733a",
  cream: "#fefcf8",
  charcoal: "#2c2c2c",
  muted: "#6b6b6b",
};

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { overflow-x: hidden; }
  body { font-family: 'DM Sans', sans-serif; background: #fefcf8; color: #2c2c2c; overflow-x: hidden; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .animate-fadeup { animation: fadeUp 0.6s ease both; }
  .animate-fadein { animation: fadeIn 0.4s ease both; }
  .btn-primary { background: #1a6b4a; color: white; border: none; padding: 12px 28px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s, transform 0.1s; }
  .btn-primary:hover { background: #2a8f64; transform: translateY(-1px); }
  .btn-outline { background: transparent; color: #1a6b4a; border: 1.5px solid #1a6b4a; padding: 11px 26px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
  .btn-outline:hover { background: #1a6b4a; color: white; }
  .btn-clay { background: #c9733a; color: white; border: none; padding: 12px 28px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s; }
  .btn-clay:hover { background: #b5622e; }
  .tag { display: inline-block; font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 99px; letter-spacing: 0.4px; text-transform: uppercase; }
  input, select, textarea { font-family: 'DM Sans', sans-serif; font-size: 14px; border: 1.5px solid #ddd; border-radius: 6px; padding: 10px 14px; outline: none; transition: border-color 0.2s; background: white; color: #2c2c2c; width: 100%; }
  input:focus, select:focus, textarea:focus { border-color: #1a6b4a; }
  .card { background: white; border-radius: 12px; border: 1px solid #e8e4dc; overflow: hidden; transition: transform 0.2s, box-shadow 0.2s; }
  .card:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(0,0,0,0.09); }
  .nav-links-desktop { display: flex; gap: 4px; align-items: center; }
  .nav-links-mobile { display: none; }
  .hamburger { display: none; background: none; border: none; cursor: pointer; padding: 4px; }
  .mobile-menu { display: none; position: fixed; top: 64px; left: 0; right: 0; background: white; border-bottom: 1px solid #e8e4dc; z-index: 99; flex-direction: column; padding: 8px 0 16px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
  .mobile-menu.open { display: flex; }
  .mobile-menu-item { padding: 12px 24px; font-size: 15px; font-weight: 500; color: #2c2c2c; cursor: pointer; border: none; background: none; font-family: 'DM Sans', sans-serif; text-align: left; }
  .mobile-menu-item:hover { background: #f5f0e8; }
  .mobile-menu-item.active { color: #1a6b4a; font-weight: 600; }
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); }
  .cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
  .steps-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .four-col { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 32px; }
  @media (max-width: 768px) {
    .nav-links-desktop { display: none; }
    .hamburger { display: block; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .stats-grid > div { border-right: none !important; border-bottom: 1px solid #ddd8cd; }
    .cards-grid { grid-template-columns: 1fr; }
    .steps-grid { grid-template-columns: 1fr; }
    .two-col { grid-template-columns: 1fr; }
    .four-col { grid-template-columns: repeat(2, 1fr); }
    .footer-grid { grid-template-columns: 1fr 1fr; gap: 24px; }
    .hero-btns { flex-direction: column; align-items: stretch; }
    .hero-btns button { width: 100%; }
    .hero h1 { font-size: 32px !important; }
    .section-heading { font-size: 28px !important; }
    .donate-steps { overflow-x: auto; }
    .page-pad { padding: 32px 16px !important; }
    .hide-mobile { display: none !important; }
    .cta-flex { flex-direction: column !important; }
    .child-filter { flex-direction: column; align-items: stretch; }
    .child-filter select { width: 100% !important; }
  }
  @media (max-width: 480px) {
    .stats-grid { grid-template-columns: 1fr 1fr; }
    .four-col { grid-template-columns: repeat(2, 1fr); }
    .footer-grid { grid-template-columns: 1fr; }
  }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #f5f0e8; }
  ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 3px; }
`;

// Fallback children data (used if API is unavailable)
const CHILDREN_FALLBACK = [
  { id: 1, name: "Amara", age: 9, home_name: "Nairobi Children's Home", country: "Kenya", needs: ["Education","Medical"], story: "Amara loves drawing and dreams of becoming an artist. She needs school supplies and ongoing treatment for a treatable eye condition.", avatar: "AM", color: "#2a8f64", funded: 320, goal: 600 },
  { id: 2, name: "Kofi", age: 12, home_name: "Grace House", country: "Ghana", needs: ["Education","Nutrition"], story: "Kofi is a bright student who has had to miss school due to food insecurity at his home. A sponsorship would cover meals and school fees.", avatar: "KO", color: "#3a7fb5", funded: 150, goal: 480 },
  { id: 3, name: "Fatima", age: 7, home_name: "Hope Orphanage", country: "Uganda", needs: ["Medical","Shelter"], story: "Fatima arrived at the orphanage malnourished. She has made incredible progress but still needs continued medical monitoring.", avatar: "FN", color: "#c9733a", funded: 520, goal: 700 },
  { id: 4, name: "Chisom", age: 14, home_name: "Bright Futures Home", country: "Nigeria", needs: ["Education","Vocational"], story: "Chisom is preparing for secondary school exams and shows exceptional aptitude in mathematics.", avatar: "CH", color: "#7b5ea7", funded: 90, goal: 900 },
  { id: 5, name: "Dawit", age: 10, home_name: "Addis Care Center", country: "Ethiopia", needs: ["Nutrition","Medical"], story: "Dawit was brought in after a period of severe malnutrition. He is now recovering well but needs a 12-month nutritional support program.", avatar: "DW", color: "#d4a843", funded: 410, goal: 550 },
  { id: 6, name: "Nia", age: 6, home_name: "Rainbow Children's Village", country: "Tanzania", needs: ["Shelter","Education"], story: "Nia is one of the youngest in her home. With infrastructure improvements and early childhood education support, she can thrive.", avatar: "NI", color: "#e05c7a", funded: 200, goal: 400 },
];

// Avatar initials + color helpers for DB children that may lack them
const AVATAR_COLORS = ["#2a8f64","#3a7fb5","#c9733a","#7b5ea7","#d4a843","#e05c7a","#1a6b4a","#e07b3a"];
function enrichChild(c, i) {
  return {
    ...c,
    avatar: c.avatar || c.name.substring(0, 2).toUpperCase(),
    color: c.color || AVATAR_COLORS[i % AVATAR_COLORS.length],
    needs: Array.isArray(c.needs) ? c.needs : [],
    funded: c.funded || 0,
    goal: c.goal || 1200,
  };
}

const AGENCIES = [
  { id: 1, name: "Global Hope Foundation", country: "USA", focus: ["Education","Medical"], verified: true, logo: "GH" },
  { id: 2, name: "Kindred International", country: "Germany", focus: ["Nutrition","Shelter"], verified: true, logo: "KI" },
  { id: 3, name: "Children First UK", country: "UK", focus: ["Education","Vocational"], verified: true, logo: "CF" },
  { id: 4, name: "Nordic Aid Alliance", country: "Sweden", focus: ["Medical","Nutrition"], verified: true, logo: "NA" },
];

const NEED_COLORS = {
  Education: { bg: "#dbeafe", text: "#1e40af" },
  Medical: { bg: "#fee2e2", text: "#991b1b" },
  Nutrition: { bg: "#fef3c7", text: "#92400e" },
  Shelter: { bg: "#d1fae5", text: "#065f46" },
  Vocational: { bg: "#ede9fe", text: "#5b21b6" },
};

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pages = [["home","Home"],["children","Children"],["agencies","Agencies"],["donate","Donate"],["register","Register"]];

  return (
    <>
      <nav style={{ background: "white", borderBottom: "1px solid #e8e4dc", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div onClick={() => { setPage("home"); setMenuOpen(false); }} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <img src="https://i.postimg.cc/9RNxc6Rx/hclogo.png" alt="Hope Connect" style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover" }} />
            <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "#2c2c2c" }}>HopeConnect</span>
          </div>
          <div className="nav-links-desktop">
            {pages.map(([p, label]) => (
              <button key={p} onClick={() => setPage(p)} style={{ background: page===p?"#1a6b4a":"transparent", color: page===p?"white":"#6b6b6b", border: "none", padding: "7px 14px", borderRadius: 6, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s" }}>{label}</button>
            ))}
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2c2c2c" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
            </svg>
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${menuOpen?" open":""}`}>
        {pages.map(([p, label]) => (
          <button key={p} className={`mobile-menu-item${page===p?" active":""}`} onClick={() => { setPage(p); setMenuOpen(false); }}>{label}</button>
        ))}
      </div>
    </>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{ background: "#0f4a32", color: "rgba(255,255,255,0.8)", padding: "48px 16px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="footer-grid" style={{ marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "white", marginBottom: 10 }}>HopeConnect</div>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,0.6)" }}>Bridging children's homes across Africa with verified international aid agencies.</p>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "white", marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Platform</div>
            {["Browse Children","For Agencies","Donate","How It Works"].map(l => <div key={l} style={{ fontSize: 13, marginBottom: 8, color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>{l}</div>)}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "white", marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Trust & Safety</div>
            {["Verification Process","Child Protection Policy","Financial Transparency","Privacy Policy"].map(l => <div key={l} style={{ fontSize: 13, marginBottom: 8, color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>{l}</div>)}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "white", marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Contact</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 6 }}>info@hopeconnect.org</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>+254 700 000 000</div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>© 2025 HopeConnect. All children's data handled with the highest privacy standards.</p>
          <div style={{ display: "flex", gap: 6 }}>{["🇰🇪","🇬🇭","🇺🇬","🇳🇬","🇪🇹","🇹🇿"].map(f => <span key={f} style={{ fontSize: 18 }}>{f}</span>)}</div>
        </div>
      </div>
    </footer>
  );
}

// ── Child Card ────────────────────────────────────────────────────────────────
function ChildCard({ child, setPage }) {
  const pct = Math.round((child.funded / child.goal) * 100);
  return (
    <div className="card">
      <div style={{ background: child.color, height: 6 }} />
      <div style={{ padding: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: child.color+"22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: child.color, flexShrink: 0 }}>{child.avatar}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{child.name}, age {child.age}</div>
            <div style={{ fontSize: 12, color: "#6b6b6b" }}>{child.home_name} · {child.country}</div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: "#6b6b6b", lineHeight: 1.6, marginBottom: 12, minHeight: 52 }}>{(child.story||"").substring(0, 110)}…</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
          {child.needs.map(n => <span key={n} className="tag" style={{ background: NEED_COLORS[n]?.bg||"#eee", color: NEED_COLORS[n]?.text||"#333" }}>{n}</span>)}
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b6b6b", marginBottom: 4 }}>
            <span>Raised: <b style={{ color: "#2c2c2c" }}>${child.funded}</b></span>
            <span>Goal: <b style={{ color: "#2c2c2c" }}>${child.goal}</b></span>
          </div>
          <div style={{ background: "#e8e4dc", borderRadius: 99, height: 6, overflow: "hidden" }}>
            <div style={{ width: `${Math.min(pct,100)}%`, height: "100%", background: child.color, borderRadius: 99 }} />
          </div>
          <div style={{ fontSize: 11, color: "#6b6b6b", marginTop: 3 }}>{pct}% funded</div>
        </div>
        <button className="btn-primary" onClick={() => setPage("donate")} style={{ width: "100%", padding: "10px 0", fontSize: 13 }}>Sponsor →</button>
      </div>
    </div>
  );
}

// ── Home Page ─────────────────────────────────────────────────────────────────
function HomePage({ setPage, children }) {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #0f4a32 0%, #1a6b4a 60%, #2a7a54 100%)", padding: "60px 16px 56px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 500, padding: "6px 16px", borderRadius: 99, marginBottom: 20, border: "1px solid rgba(255,255,255,0.15)" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#7de8b0", display: "inline-block" }} />
            Verified platform · Children's privacy protected
          </div>
          <h1 className="animate-fadeup" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 48, color: "white", lineHeight: 1.15, marginBottom: 16 }}>
            Every child deserves<br /><em>care and opportunity</em>
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, marginBottom: 32, maxWidth: 500, margin: "0 auto 32px" }}>
            HopeConnect bridges children's homes across Africa with verified international aid agencies.
          </p>
          <div className="hero-btns" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-clay" onClick={() => setPage("children")} style={{ padding: "14px 32px", fontSize: 15 }}>Browse children's profiles</button>
            <button onClick={() => setPage("register")} style={{ background: "rgba(255,255,255,0.12)", color: "white", border: "1.5px solid rgba(255,255,255,0.3)", padding: "13px 30px", borderRadius: 6, fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>Register as an agency</button>
          </div>
        </div>
      </div>

      <div style={{ background: "#f5f0e8", borderBottom: "1px solid #ddd8cd" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px" }}>
          <div className="stats-grid">
            {[["1,240+","Children listed"],["84","Verified agencies"],["3,600+","Aid connections"],["12","Countries"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center", padding: "20px 8px", borderRight: "1px solid #ddd8cd" }}>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#1a6b4a" }}>{n}</div>
                <div style={{ fontSize: 12, color: "#6b6b6b", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 6 }}>Profiles</p>
            <h2 className="section-heading" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#2c2c2c" }}>Children needing support</h2>
          </div>
          <button className="btn-outline" onClick={() => setPage("children")}>View all →</button>
        </div>
        <div className="cards-grid">
          {children.slice(0, 3).map(child => <ChildCard key={child.id} child={child} setPage={setPage} />)}
        </div>
      </div>

      <div style={{ background: "#f5f0e8", padding: "52px 16px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 6 }}>Process</p>
            <h2 className="section-heading" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32 }}>Transparent from start to finish</h2>
          </div>
          <div className="steps-grid">
            {[
              { n:"01", title:"Homes register & verify", body:"Children's homes submit operating licenses and undergo a thorough vetting process.", icon:"🏠" },
              { n:"02", title:"Anonymous profiles posted", body:"Profiles describe each child's needs — no full names or identifying details shared publicly.", icon:"👤" },
              { n:"03", title:"Agencies browse & pledge", body:"Verified foreign agencies filter by need, country, and age group then express sponsorship interest.", icon:"🌍" },
              { n:"04", title:"Aid tracked & reported", body:"All commitments are logged and agencies receive transparent impact reports.", icon:"📊" },
            ].map(s => (
              <div key={s.n} style={{ background: "white", border: "1px solid #e8e4dc", borderRadius: 12, padding: 24 }}>
                <div style={{ fontSize: 26, marginBottom: 10 }}>{s.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1px", color: "#1a6b4a", marginBottom: 5 }}>STEP {s.n}</div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 7 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: "#6b6b6b", lineHeight: 1.6 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: "#c9733a", padding: "52px 16px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "white", marginBottom: 10 }}>Ready to make a difference?</h2>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.8)", marginBottom: 24 }}>Join 84 verified agencies already connecting with children's homes.</p>
        <div className="hero-btns" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => setPage("donate")} style={{ background: "white", color: "#c9733a" }}>Donate now</button>
          <button onClick={() => setPage("register")} style={{ background: "transparent", color: "white", border: "1.5px solid rgba(255,255,255,0.5)", padding: "12px 28px", borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>Register your agency</button>
        </div>
      </div>
    </div>
  );
}

// ── Children Page ─────────────────────────────────────────────────────────────
function ChildrenPage({ setPage, children, loading }) {
  const [filter, setFilter] = useState("All");
  const [country, setCountry] = useState("All");
  const needs = ["All","Education","Medical","Nutrition","Shelter","Vocational"];
  const countries = ["All",...new Set(children.map(c=>c.country))];
  const filtered = children.filter(c => (filter==="All"||c.needs.includes(filter)) && (country==="All"||c.country===country));

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto" }} className="page-pad">
      <div style={{ padding: "40px 16px 0" }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 6 }}>All profiles</p>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 6 }}>Children seeking support</h1>
        <p style={{ fontSize: 14, color: "#6b6b6b", marginBottom: 24 }}>All profiles are anonymized. Full details only shared with verified agencies.</p>
        <div className="child-filter" style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap", flex: 1 }}>
            {needs.map(n => (
              <button key={n} onClick={() => setFilter(n)} style={{ padding: "6px 14px", borderRadius: 99, fontSize: 13, fontWeight: 500, cursor: "pointer", border: "1px solid", borderColor: filter===n?"#1a6b4a":"#ddd", background: filter===n?"#1a6b4a":"white", color: filter===n?"white":"#6b6b6b", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s" }}>{n}</button>
            ))}
          </div>
          <select value={country} onChange={e=>setCountry(e.target.value)} style={{ width: "auto", minWidth: 130 }}>
            {countries.map(c=><option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div style={{ padding: "0 16px 48px" }}>
        {loading ? (
          <div style={{ textAlign:"center", padding:"60px 0", color:"#6b6b6b" }}>Loading profiles…</div>
        ) : (
          <>
            <div className="cards-grid">
              {filtered.map(child => <ChildCard key={child.id} child={child} setPage={setPage} />)}
            </div>
            {filtered.length===0 && <div style={{ textAlign:"center", padding:"60px 0", color:"#6b6b6b" }}>No profiles match this filter.</div>}
          </>
        )}
      </div>
    </div>
  );
}

// ── Agencies Page ─────────────────────────────────────────────────────────────
function AgenciesPage({ setPage }) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 16px 48px" }}>
      <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 6 }}>Partners</p>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 6 }}>Partner agencies</h1>
      <p style={{ fontSize: 14, color: "#6b6b6b", maxWidth: 560, marginBottom: 32 }}>All agencies are independently verified — they provide NGO registration, audited financials, and child protection policies.</p>
      <div className="cards-grid" style={{ marginBottom: 40 }}>
        {AGENCIES.map(ag => (
          <div key={ag.id} className="card" style={{ padding: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
              <div style={{ width: 46, height: 46, borderRadius: 10, background: "#1a6b4a", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 14 }}>{ag.logo}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{ag.name}</div>
                <div style={{ fontSize: 12, color: "#6b6b6b" }}>{ag.country}</div>
              </div>
              {ag.verified && <div style={{ background: "#d1fae5", color: "#065f46", fontSize: 11, padding: "3px 9px", borderRadius: 99, fontWeight: 600, whiteSpace: "nowrap" }}>Verified ✓</div>}
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {ag.focus.map(f=><span key={f} className="tag" style={{ background: NEED_COLORS[f]?.bg, color: NEED_COLORS[f]?.text }}>{f}</span>)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ background: "#f5f0e8", border: "1px solid #ddd8cd", borderRadius: 16, padding: "32px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, marginBottom: 8 }}>Is your agency ready to help?</h2>
            <p style={{ fontSize: 14, color: "#6b6b6b", maxWidth: 460 }}>Register your organization to access children's profiles and send aid pledges.</p>
          </div>
          <button className="btn-primary" onClick={() => setPage("register")} style={{ padding: "13px 28px", fontSize: 14, whiteSpace: "nowrap" }}>Register your agency →</button>
        </div>
      </div>
    </div>
  );
}

// ── Stripe Checkout ───────────────────────────────────────────────────────────
function CheckoutForm({ finalAmount, recurring, selectedChild, donorInfo, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!stripe || !elements) return;
    setLoading(true);
    setError("");
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: { receipt_email: donorInfo.email },
      redirect: "if_required",
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      // Save donation to DB + trigger email
      try {
        await fetch(`${API}/api/donations/confirm`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            donorName: donorInfo.name,
            donorEmail: donorInfo.email,
            amount: finalAmount,
            childId: selectedChild?.id || null,
            childName: selectedChild?.name || null,
            recurring,
            stripePaymentId: paymentIntent?.id || null,
          }),
        });
      } catch (e) {
        console.warn("Could not save donation to DB:", e.message);
      }
      onSuccess();
    }
  };

  return (
    <div>
      <PaymentElement />
      {error && <p style={{ color: "#dc2626", fontSize: 13, marginTop: 10 }}>{error}</p>}
      <button className="btn-clay" onClick={handleSubmit} disabled={!stripe || loading}
        style={{ width: "100%", padding: 14, fontSize: 15, marginTop: 20, opacity: loading ? 0.6 : 1 }}>
        {loading ? "Processing..." : `Donate $${finalAmount}${recurring ? " /month" : ""} →`}
      </button>
    </div>
  );
}

// ── Donate Page ───────────────────────────────────────────────────────────────
function DonatePage({ children }) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(50);
  const [customAmt, setCustomAmt] = useState("");
  const [selectedChild, setSelectedChild] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", recurring: false });
  const [clientSecret, setClientSecret] = useState("");
  const [done, setDone] = useState(false);

  const finalAmount = customAmt ? parseInt(customAmt) || 0 : amount;

  const proceedToPayment = async () => {
    try {
      const res = await fetch(`${API}/api/create-payment-intent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: finalAmount,
          childName: selectedChild?.name || null,
          childId: selectedChild?.id || null,
          donorEmail: form.email,
          donorName: form.name,
          recurring: form.recurring,
        }),
      });
      const data = await res.json();
      setClientSecret(data.clientSecret);
      setStep(3);
    } catch (err) {
      alert("Could not connect to payment server. Make sure node server.js is running.");
    }
  };

  if (done) return (
    <div style={{ maxWidth: 500, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 12 }}>Thank you!</h1>
      <p style={{ fontSize: 16, color: "#6b7280", lineHeight: 1.7, marginBottom: 8 }}>
        Your donation of <b style={{ color: "#1a6b4a" }}>${finalAmount}</b>{form.recurring?" per month":""} was received.
        A receipt has been sent to <b>{form.email}</b>.
      </p>
      <button className="btn-primary" onClick={() => { setDone(false); setStep(1); setCustomAmt(""); setSelectedChild(null); setForm({ name:"", email:"", recurring:false }); }}>Make another donation</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 16px 48px" }}>
      <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 6 }}>Give</p>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 6 }}>Make a donation</h1>
      <p style={{ fontSize: 14, color: "#6b6b6b", marginBottom: 28 }}>100% of donations go directly to the children's home.</p>

      <div className="donate-steps" style={{ display: "flex", marginBottom: 32, borderBottom: "2px solid #e8e4dc" }}>
        {["Amount","Child","Payment"].map((s, i) => (
          <div key={s} onClick={() => i+1 < step && setStep(i+1)} style={{ flex: 1, padding: "10px 4px", textAlign: "center", fontSize: 13, fontWeight: step===i+1?600:400, color: step===i+1?"#1a6b4a":"#6b6b6b", borderBottom: step===i+1?"2px solid #1a6b4a":"2px solid transparent", cursor: i+1<step?"pointer":"default", marginBottom: -2 }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: "50%", background: step===i+1?"#1a6b4a":"#f5f0e8", color: step===i+1?"white":"#6b6b6b", fontSize: 12, marginRight: 5 }}>{i+1}</span>
            {s}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="animate-fadein">
          <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 16 }}>How much would you like to give?</h2>
          <div className="four-col" style={{ marginBottom: 16 }}>
            {[25,50,100,250].map(a => (
              <button key={a} onClick={() => { setAmount(a); setCustomAmt(""); }} style={{ padding: "14px 0", border: `2px solid ${amount===a&&!customAmt?"#1a6b4a":"#ddd"}`, borderRadius: 8, fontSize: 17, fontWeight: 600, cursor: "pointer", background: amount===a&&!customAmt?"#1a6b4a11":"white", color: amount===a&&!customAmt?"#1a6b4a":"#2c2c2c", fontFamily:"'DM Sans',sans-serif" }}>${a}</button>
            ))}
          </div>
          <input placeholder="Or enter custom amount ($)" type="number" value={customAmt} onChange={e=>setCustomAmt(e.target.value)} style={{ marginBottom: 16 }} />
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16, padding:14, background:"#f5f0e8", borderRadius:8 }}>
            <input type="checkbox" id="rec" checked={form.recurring} onChange={e=>setForm({...form,recurring:e.target.checked})} style={{ width:"auto" }} />
            <label htmlFor="rec" style={{ fontSize:14, cursor:"pointer" }}>Make this a <b>monthly recurring</b> donation</label>
          </div>
          <div className="two-col" style={{ marginBottom: 16 }}>
            <input placeholder="Your full name *" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
            <input placeholder="Email address *" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          </div>
          <button className="btn-primary" onClick={() => setStep(2)} disabled={!form.name||!form.email} style={{ width:"100%", padding:13, fontSize:15, opacity:form.name&&form.email?1:0.5 }}>Continue →</button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fadein">
          <h2 style={{ fontSize:18, fontWeight:500, marginBottom:6 }}>Who would you like to support?</h2>
          <p style={{ fontSize:13, color:"#6b6b6b", marginBottom:16 }}>Optional — leave unselected to let the home allocate where most needed.</p>
          <div style={{ display:"flex", flexDirection:"column", gap:9, marginBottom:20 }}>
            {children.map(c => (
              <div key={c.id} onClick={() => setSelectedChild(selectedChild?.id===c.id?null:c)} style={{ display:"flex", alignItems:"center", gap:12, padding:14, border:`2px solid ${selectedChild?.id===c.id?"#1a6b4a":"#e8e4dc"}`, borderRadius:10, cursor:"pointer", background:selectedChild?.id===c.id?"#1a6b4a08":"white" }}>
                <div style={{ width:36, height:36, borderRadius:"50%", background:c.color+"22", color:c.color, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:12, flexShrink:0 }}>{c.avatar}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:500, fontSize:13 }}>{c.name}, {c.age} — {c.country}</div>
                  <div style={{ fontSize:11, color:"#6b6b6b" }}>{c.needs.join(", ")}</div>
                </div>
                <div style={{ width:18, height:18, borderRadius:"50%", border:`2px solid ${selectedChild?.id===c.id?"#1a6b4a":"#ccc"}`, background:selectedChild?.id===c.id?"#1a6b4a":"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  {selectedChild?.id===c.id && <div style={{ width:7, height:7, borderRadius:"50%", background:"white" }} />}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
            <button className="btn-primary" onClick={proceedToPayment} style={{ flex:1, padding:13 }}>Proceed to payment →</button>
          </div>
        </div>
      )}

      {step === 3 && clientSecret && (
        <div className="animate-fadein">
          <div style={{ background:"#f5f0e8", borderRadius:10, padding:14, marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
            <div><div style={{ fontSize:12, color:"#6b6b6b" }}>Donating</div><div style={{ fontSize:20, fontWeight:600, color:"#1a6b4a" }}>${finalAmount}{form.recurring?" /month":""}</div></div>
            {selectedChild && <div style={{ fontSize:13, color:"#6b6b6b" }}>For: <b style={{ color:"#2c2c2c" }}>{selectedChild.name}</b></div>}
          </div>
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm finalAmount={finalAmount} recurring={form.recurring} selectedChild={selectedChild} donorInfo={form} onSuccess={() => setDone(true)} />
          </Elements>
        </div>
      )}
    </div>
  );
}

// ── Register Page ─────────────────────────────────────────────────────────────
function RegisterPage() {
  const [type, setType] = useState("agency");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ orgName:"", country:"", regNumber:"", contactName:"", email:"", phone:"", website:"", focus:[], description:"", childProtection:false, financials:false });
  const focusOptions = ["Education","Medical","Nutrition","Shelter","Vocational","Emergency Relief"];
  const toggleFocus = f => setForm(p => ({ ...p, focus: p.focus.includes(f)?p.focus.filter(x=>x!==f):[...p.focus,f] }));
  const canSubmit = form.orgName && form.email && form.childProtection && form.financials;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/api/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          orgName: form.orgName,
          contactName: form.contactName,
          email: form.email,
          country: form.country,
          phone: form.phone,
          website: form.website,
          description: form.description,
        }),
      });
      if (!res.ok) throw new Error("Server error");
      setSubmitted(true);
    } catch (err) {
      alert("Submission failed. Please try again or check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) return (
    <div style={{ maxWidth: 520, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
      <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 12 }}>Application received</h1>
      <p style={{ fontSize: 16, color: "#6b6b6b", lineHeight: 1.7 }}>Thank you, <b>{form.orgName}</b>. Our team will respond to <b>{form.email}</b> within 5–7 business days.</p>
    </div>
  );

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 16px 48px" }}>
      <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 6 }}>Join</p>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 6 }}>Register on HopeConnect</h1>
      <p style={{ fontSize: 14, color: "#6b6b6b", marginBottom: 24 }}>All registrations are manually reviewed to ensure a safe, trusted platform.</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {[["agency","Aid Agency / NGO"],["home","Children's Home"]].map(([v,l]) => (
          <button key={v} onClick={() => setType(v)} style={{ flex:1, padding:"11px 0", border:`2px solid ${type===v?"#1a6b4a":"#ddd"}`, borderRadius:8, fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:600, background:type===v?"#1a6b4a":"white", color:type===v?"white":"#6b6b6b", cursor:"pointer", transition:"all 0.2s" }}>{l}</button>
        ))}
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        <div className="two-col">
          <div><label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:4, color:"#6b6b6b" }}>Organisation name *</label><input value={form.orgName} onChange={e=>setForm({...form,orgName:e.target.value})} placeholder="e.g. Global Hope Foundation" /></div>
          <div><label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:4, color:"#6b6b6b" }}>Country *</label><input value={form.country} onChange={e=>setForm({...form,country:e.target.value})} placeholder="e.g. United States" /></div>
        </div>
        <div className="two-col">
          <div><label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:4, color:"#6b6b6b" }}>{type==="agency"?"NGO registration number":"Operating license"} *</label><input value={form.regNumber} onChange={e=>setForm({...form,regNumber:e.target.value})} placeholder="Official number" /></div>
          <div><label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:4, color:"#6b6b6b" }}>Contact name *</label><input value={form.contactName} onChange={e=>setForm({...form,contactName:e.target.value})} placeholder="Primary contact" /></div>
        </div>
        <div className="two-col">
          <div><label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:4, color:"#6b6b6b" }}>Email *</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="official@org.org" /></div>
          <div><label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:4, color:"#6b6b6b" }}>Phone</label><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+1 555 000 0000" /></div>
        </div>
        <div><label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:4, color:"#6b6b6b" }}>Website</label><input value={form.website} onChange={e=>setForm({...form,website:e.target.value})} placeholder="https://yourorg.org" /></div>

        {type==="agency" && (
          <div>
            <label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:8, color:"#6b6b6b" }}>Aid focus areas</label>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
              {focusOptions.map(f => (
                <button key={f} onClick={() => toggleFocus(f)} style={{ padding:"6px 14px", border:`1.5px solid ${form.focus.includes(f)?"#1a6b4a":"#ddd"}`, borderRadius:99, fontSize:13, fontWeight:500, cursor:"pointer", background:form.focus.includes(f)?"#1a6b4a":"white", color:form.focus.includes(f)?"white":"#6b6b6b", fontFamily:"'DM Sans',sans-serif" }}>{f}</button>
              ))}
            </div>
          </div>
        )}

        <div><label style={{ fontSize:12, fontWeight:600, display:"block", marginBottom:4, color:"#6b6b6b" }}>Brief description</label><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows={4} placeholder="Tell us about your work..." style={{ resize:"vertical" }} /></div>

        <div style={{ background:"#f5f0e8", border:"1px solid #ddd8cd", borderRadius:10, padding:18, display:"flex", flexDirection:"column", gap:12 }}>
          <div style={{ fontWeight:600, fontSize:14 }}>Compliance declarations</div>
          <label style={{ display:"flex", gap:10, alignItems:"flex-start", cursor:"pointer", fontSize:14 }}>
            <input type="checkbox" checked={form.childProtection} onChange={e=>setForm({...form,childProtection:e.target.checked})} style={{ width:"auto", marginTop:2 }} />
            <span>We have a formal <b>child protection and safeguarding policy</b> and staff background checks.</span>
          </label>
          <label style={{ display:"flex", gap:10, alignItems:"flex-start", cursor:"pointer", fontSize:14 }}>
            <input type="checkbox" checked={form.financials} onChange={e=>setForm({...form,financials:e.target.checked})} style={{ width:"auto", marginTop:2 }} />
            <span>We agree to provide <b>audited financial statements</b> and allow HopeConnect to publish impact data.</span>
          </label>
        </div>

        <button className="btn-primary" onClick={handleSubmit} disabled={!canSubmit||submitting} style={{ padding:"13px 0", fontSize:15, width:"100%", opacity:canSubmit&&!submitting?1:0.5 }}>
          {submitting ? "Submitting…" : "Submit application →"}
        </button>
        <p style={{ fontSize:12, color:"#6b6b6b", textAlign:"center" }}>We review every application manually. You will hear from us within 5–7 business days.</p>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [children, setChildren] = useState(CHILDREN_FALLBACK);
  const [childrenLoading, setChildrenLoading] = useState(true);

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  // Load children from API on mount
  useEffect(() => {
    fetch(`${API}/api/children`)
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setChildren(data.map(enrichChild));
        }
        // If DB is empty, fallback data stays
      })
      .catch(() => {
        // API unavailable — fallback data stays, app still works
      })
      .finally(() => setChildrenLoading(false));
  }, []);

  if (window.location.pathname === "/admin") {
    const AdminDashboard = require("./AdminDashboard").default;
    return <AdminDashboard />;
  }

  return (
    <>
      <style>{STYLES}</style>
      <Nav page={page} setPage={setPage} />
      {page==="home" && <HomePage setPage={setPage} children={children} />}
      {page==="children" && <ChildrenPage setPage={setPage} children={children} loading={childrenLoading} />}
      {page==="agencies" && <AgenciesPage setPage={setPage} />}
      {page==="donate" && <DonatePage children={children} />}
      {page==="register" && <RegisterPage />}
      <Footer setPage={setPage} />
    </>
  );
}
