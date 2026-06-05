import { useState, useEffect } from "react";
import AdminDashboard from "./AdminDashboard";

const COLORS = {
  forest: "#1a6b4a",
  forestLight: "#2a8f64",
  forestDark: "#0f4a32",
  sand: "#e71e0c",
  sandDark: "#e8e0d0",
  clay: "#c9733a",
  sky: "#3a7fb5",
  cream: "#fefcf8",
  charcoal: "#2c2c2c",
  muted: "#6b6b6b",
  white: "#ffffff",
  danger: "#c0392b",
  gold: "#d4a843",
};

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #fefcf8; color: #2c2c2c; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .animate-fadeup { animation: fadeUp 0.6s ease both; }
  .animate-fadein { animation: fadeIn 0.4s ease both; }
  .btn-primary { background: #1a6b4a; color: white; border: none; padding: 12px 28px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s, transform 0.1s; letter-spacing: 0.3px; }
  .btn-primary:hover { background: #2a8f64; transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }
  .btn-outline { background: transparent; color: #1a6b4a; border: 1.5px solid #1a6b4a; padding: 11px 26px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
  .btn-outline:hover { background: #1a6b4a; color: white; }
  .btn-clay { background: #c9733a; color: white; border: none; padding: 12px 28px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s, transform 0.1s; }
  .btn-clay:hover { background: #b5622e; transform: translateY(-1px); }
  .tag { display: inline-block; font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 99px; letter-spacing: 0.4px; text-transform: uppercase; }
  input, select, textarea { font-family: 'DM Sans', sans-serif; font-size: 14px; border: 1.5px solid #ddd; border-radius: 6px; padding: 10px 14px; outline: none; transition: border-color 0.2s; background: white; color: #2c2c2c; width: 100%; }
  input:focus, select:focus, textarea:focus { border-color: #1a6b4a; }
  .card { background: white; border-radius: 12px; border: 1px solid #e8e4dc; overflow: hidden; transition: transform 0.2s, box-shadow 0.2s; }
  .card:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(0,0,0,0.09); }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #f5f0e8; }
  ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 3px; }
`;

const CHILDREN = [
  { id: 1, name: "Amara", age: 9, home: "Nairobi Children's Home", country: "Kenya", region: "East Africa", needs: ["Education", "Medical"], story: "Amara loves drawing and dreams of becoming an artist. She needs school supplies and ongoing treatment for a treatable eye condition.", avatar: "AM", color: "#2a8f64", raised: 320, goal: 600 },
  { id: 2, name: "Kofi", age: 12, home: "Grace House", country: "Ghana", region: "West Africa", needs: ["Education", "Nutrition"], story: "Kofi is a bright student who has had to miss school due to food insecurity at his home. A sponsorship would cover meals and school fees.", avatar: "KO", color: "#3a7fb5", raised: 150, goal: 480 },
  { id: 3, name: "Fatima", age: 7, home: "Hope Orphanage", country: "Uganda", region: "East Africa", needs: ["Medical", "Shelter"], story: "Fatima arrived at the orphanage malnourished. She has made incredible progress but still needs continued medical monitoring.", avatar: "FN", color: "#c9733a", raised: 520, goal: 700 },
  { id: 4, name: "Chisom", age: 14, home: "Bright Futures Home", country: "Nigeria", region: "West Africa", needs: ["Education", "Vocational"], story: "Chisom is preparing for secondary school exams and shows exceptional aptitude in mathematics. She needs school fees and study materials.", avatar: "CH", color: "#7b5ea7", raised: 90, goal: 900 },
  { id: 5, name: "Dawit", age: 10, home: "Addis Care Center", country: "Ethiopia", region: "East Africa", needs: ["Nutrition", "Medical"], story: "Dawit was brought in after a period of severe malnutrition. He is now recovering well but needs a 12-month nutritional support program.", avatar: "DW", color: "#d4a843", raised: 410, goal: 550 },
  { id: 6, name: "Nia", age: 6, home: "Rainbow Children's Village", country: "Tanzania", region: "East Africa", needs: ["Shelter", "Education"], story: "Nia is one of the youngest in her home. With infrastructure improvements and early childhood education support, she can thrive.", avatar: "NI", color: "#e05c7a", raised: 200, goal: 400 },
];

const AGENCIES = [
  { id: 1, name: "Global Hope Foundation", country: "USA", focus: ["Education", "Medical"], verified: true, logo: "GH" },
  { id: 2, name: "Kindred International", country: "Germany", focus: ["Nutrition", "Shelter"], verified: true, logo: "KI" },
  { id: 3, name: "Children First UK", country: "UK", focus: ["Education", "Vocational"], verified: true, logo: "CF" },
  { id: 4, name: "Nordic Aid Alliance", country: "Sweden", focus: ["Medical", "Nutrition"], verified: true, logo: "NA" },
];

const NEED_COLORS = {
  Education: { bg: "#dbeafe", text: "#1e40af" },
  Medical: { bg: "#fee2e2", text: "#991b1b" },
  Nutrition: { bg: "#fef3c7", text: "#92400e" },
  Shelter: { bg: "#d1fae5", text: "#065f46" },
  Vocational: { bg: "#ede9fe", text: "#5b21b6" },
};

function Nav({ page, setPage }) {
  return (
    <nav style={{ background: "white", borderBottom: "1px solid #e8e4dc", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <img src="/hclogo.png" alt="Jeshii Ya Jesi logo" style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover" }} />
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "#2c2c2c" }}>HopeConnect</span>
        </div>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {[["home","Home"],["children","Children"],["agencies","Agencies"],["donate","Donate"],["register","Register"]].map(([p, label]) => (
            <button key={p} onClick={() => setPage(p)} style={{ background: page===p ? "#1a6b4a" : "transparent", color: page===p ? "white" : "#6b6b6b", border: "none", padding: "7px 14px", borderRadius: 6, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s" }}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{ background: "#0f4a32", color: "rgba(255,255,255,0.8)", padding: "48px 24px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 32, marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, color: "white", marginBottom: 10 }}>Jeshi Ya Yesu</div>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,0.6)" }}>Bridging children's homes across Africa with verified international aid agencies since 2024.</p>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "white", marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Platform</div>
            {["Browse Children","For Agencies","Donate","How It Works"].map(l => (
              <div key={l} style={{ fontSize: 13, marginBottom: 8, color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "white", marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Trust & Safety</div>
            {["Verification Process","Child Protection Policy","Financial Transparency","Privacy Policy"].map(l => (
              <div key={l} style={{ fontSize: 13, marginBottom: 8, color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "white", marginBottom: 12, letterSpacing: "0.5px", textTransform: "uppercase" }}>Contact</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 6 }}>info@hopeconnect.org</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>+254 700 000 000</div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>© 2025 Jeshi Ya Yesu. All children's data handled with the highest privacy standards.</p>
          <div style={{ display: "flex", gap: 6 }}>
            {["🇰🇪","🇬🇭","🇺🇬","🇳🇬","🇪🇹","🇹🇿"].map(f => <span key={f} style={{ fontSize: 18 }}>{f}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

function ChildCard({ child, delay = 0, setPage }) {
  const pct = Math.round((child.raised / child.goal) * 100);
  return (
    <div className="card" style={{ animationDelay: `${delay}s` }}>
      <div style={{ background: child.color, height: 6 }} />
      <div style={{ padding: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ width: 46, height: 46, borderRadius: "50%", background: child.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: child.color, flexShrink: 0 }}>{child.avatar}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 16 }}>{child.name}, age {child.age}</div>
            <div style={{ fontSize: 12, color: "#6b6b6b" }}>{child.home} · {child.country}</div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: "#6b6b6b", lineHeight: 1.6, marginBottom: 14, minHeight: 56 }}>{child.story.substring(0, 110)}…</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
          {child.needs.map(n => (
            <span key={n} className="tag" style={{ background: NEED_COLORS[n]?.bg, color: NEED_COLORS[n]?.text }}>{n}</span>
          ))}
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b6b6b", marginBottom: 5 }}>
            <span>Raised: <b style={{ color: "#2c2c2c" }}>${child.raised}</b></span>
            <span>Goal: <b style={{ color: "#2c2c2c" }}>${child.goal}</b></span>
          </div>
          <div style={{ background: "#e8e4dc", borderRadius: 99, height: 6, overflow: "hidden" }}>
            <div style={{ width: `${pct}%`, height: "100%", background: child.color, borderRadius: 99 }} />
          </div>
          <div style={{ fontSize: 11, color: "#6b6b6b", marginTop: 4 }}>{pct}% funded</div>
        </div>
        <button className="btn-primary" onClick={() => setPage("donate")} style={{ width: "100%", padding: "9px 0", fontSize: 13 }}>Sponsor →</button>
      </div>
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #0f4a32 0%, #1a6b4a 60%, #2a7a54 100%)", padding: "80px 24px 72px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 70% 50%, rgba(255,255,255,0.04) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 500, padding: "6px 16px", borderRadius: 99, marginBottom: 24, border: "1px solid rgba(255,255,255,0.15)" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#7de8b0", display: "inline-block" }} />
            Verified platform · Children's privacy protected
          </div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 52, color: "white", lineHeight: 1.15, marginBottom: 20 }}>
            Every child deserves<br /><em>care and opportunity</em>
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, marginBottom: 36, maxWidth: 520, margin: "0 auto 36px" }}>
            HopeConnect bridges children's homes across Africa with verified international aid agencies — matching real needs with real, trackable help.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-clay" onClick={() => setPage("children")} style={{ padding: "14px 32px", fontSize: 15 }}>Browse children's profiles</button>
            <button onClick={() => setPage("register")} style={{ background: "rgba(255,255,255,0.12)", color: "white", border: "1.5px solid rgba(255,255,255,0.3)", padding: "13px 30px", borderRadius: 6, fontSize: 15, fontWeight: 600, cursor: "pointer", transition: "background 0.2s", fontFamily: "'DM Sans', sans-serif" }}>Register as an agency</button>
          </div>
        </div>
      </div>

      <div style={{ background: "#f5f0e8", borderBottom: "1px solid #ddd8cd" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", padding: "28px 24px" }}>
          {[["1,240+","Children listed"],["84","Verified agencies"],["3,600+","Aid connections"],["12","Countries"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center", padding: "0 16px", borderRight: "1px solid #ddd8cd" }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: "#1a6b4a" }}>{n}</div>
              <div style={{ fontSize: 13, color: "#6b6b6b", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 8 }}>Profiles</p>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, color: "#2c2c2c" }}>Children needing support</h2>
          </div>
          <button className="btn-outline" onClick={() => setPage("children")}>View all →</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {CHILDREN.slice(0, 3).map((child, i) => (
            <ChildCard key={child.id} child={child} delay={i * 0.1} setPage={setPage} />
          ))}
        </div>
      </div>

      <div style={{ background: "#f5f0e8", padding: "64px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 8 }}>Process</p>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36 }}>Transparent from start to finish</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
            {[
              { n: "01", title: "Homes register & verify", body: "Children's homes submit operating licenses and undergo a thorough vetting process before being approved.", icon: "🏠" },
              { n: "02", title: "Anonymous profiles posted", body: "Homes create profiles describing each child's needs — no full names, photos, or identifying details until a match is made.", icon: "👤" },
              { n: "03", title: "Agencies browse & pledge", body: "Verified foreign agencies filter by need, country, and age group, then express formal sponsorship interest.", icon: "🌍" },
              { n: "04", title: "Aid tracked & reported", body: "All commitments are logged and agencies receive transparent impact reports, building donor trust.", icon: "📊" },
            ].map(s => (
              <div key={s.n} style={{ background: "white", border: "1px solid #e8e4dc", borderRadius: 12, padding: 28 }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1px", color: "#1a6b4a", marginBottom: 6 }}>STEP {s.n}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "#6b6b6b", lineHeight: 1.6 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: "#c9733a", padding: "56px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, color: "white", marginBottom: 12 }}>Ready to make a difference?</h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", marginBottom: 28 }}>Join 84 verified agencies already connecting with children's homes.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => setPage("donate")} style={{ background: "white", color: "#c9733a" }}>Donate now</button>
          <button onClick={() => setPage("register")} style={{ background: "transparent", color: "white", border: "1.5px solid rgba(255,255,255,0.5)", padding: "12px 28px", borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>Register your agency</button>
        </div>
      </div>
    </div>
  );
}

function ChildrenPage({ setPage }) {
  const [filter, setFilter] = useState("All");
  const [country, setCountry] = useState("All");
  const needs = ["All", "Education", "Medical", "Nutrition", "Shelter", "Vocational"];
  const countries = ["All", ...new Set(CHILDREN.map(c => c.country))];
  const filtered = CHILDREN.filter(c =>
    (filter === "All" || c.needs.includes(filter)) &&
    (country === "All" || c.country === country)
  );
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 8 }}>All profiles</p>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, marginBottom: 8 }}>Children seeking support</h1>
        <p style={{ fontSize: 15, color: "#6b6b6b" }}>All profiles are anonymized. Full details are only shared with verified aid agencies.</p>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {needs.map(n => (
            <button key={n} onClick={() => setFilter(n)} style={{ padding: "7px 16px", borderRadius: 99, fontSize: 13, fontWeight: 500, cursor: "pointer", border: "1px solid", borderColor: filter===n ? "#1a6b4a" : "#ddd", background: filter===n ? "#1a6b4a" : "white", color: filter===n ? "white" : "#6b6b6b", transition: "all 0.15s", fontFamily: "'DM Sans', sans-serif" }}>{n}</button>
          ))}
        </div>
        <select value={country} onChange={e => setCountry(e.target.value)} style={{ width: "auto", padding: "7px 14px" }}>
          {countries.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
        {filtered.map((child, i) => <ChildCard key={child.id} child={child} delay={i * 0.05} setPage={setPage} />)}
      </div>
      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#6b6b6b" }}>No profiles match this filter.</div>
      )}
    </div>
  );
}

function AgenciesPage({ setPage }) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <div style={{ marginBottom: 40 }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 8 }}>Partners</p>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, marginBottom: 8 }}>Partner agencies</h1>
        <p style={{ fontSize: 15, color: "#6b6b6b", maxWidth: 560 }}>All agencies on HopeConnect are independently verified. They provide proof of NGO registration, audited financials, and child protection policies.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20, marginBottom: 48 }}>
        {AGENCIES.map(ag => (
          <div key={ag.id} className="card" style={{ padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 10, background: "#1a6b4a", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 15 }}>{ag.logo}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{ag.name}</div>
                <div style={{ fontSize: 12, color: "#6b6b6b" }}>{ag.country}</div>
              </div>
              {ag.verified && <div style={{ marginLeft: "auto", background: "#d1fae5", color: "#065f46", fontSize: 11, padding: "3px 9px", borderRadius: 99, fontWeight: 600 }}>Verified ✓</div>}
            </div>
            <div style={{ fontSize: 13, color: "#6b6b6b", marginBottom: 10 }}>Focus areas:</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {ag.focus.map(f => <span key={f} className="tag" style={{ background: NEED_COLORS[f]?.bg, color: NEED_COLORS[f]?.text }}>{f}</span>)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ background: "#f5f0e8", border: "1px solid #ddd8cd", borderRadius: 16, padding: 40, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
        <div>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, marginBottom: 8 }}>Is your agency ready to help?</h2>
          <p style={{ fontSize: 15, color: "#6b6b6b", maxWidth: 480 }}>Register your organization to access children's profiles, send aid pledges, and generate impact reports for your donors.</p>
        </div>
        <button className="btn-primary" onClick={() => setPage("register")} style={{ padding: "14px 32px", fontSize: 15, whiteSpace: "nowrap" }}>Register your agency →</button>
      </div>
    </div>
  );
}

function DonatePage() {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(50);
  const [customAmt, setCustomAmt] = useState("");
  const [selectedChild, setSelectedChild] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", card: "", expiry: "", cvv: "", recurring: false });
  const [done, setDone] = useState(false);

  const finalAmount = customAmt ? parseInt(customAmt) || 0 : amount;

  if (done) return (
    <div style={{ maxWidth: 500, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 12 }}>Thank you!</h1>
      <p style={{ fontSize: 16, color: "#6b6b6b", lineHeight: 1.7, marginBottom: 8 }}>Your donation of <b style={{ color: "#1a6b4a" }}>${finalAmount}</b>{form.recurring ? " per month" : ""} will be allocated directly to {selectedChild ? CHILDREN.find(c=>c.id===selectedChild)?.name : "a child in need"}.</p>
      <p style={{ fontSize: 14, color: "#6b6b6b", marginBottom: 28 }}>A confirmation and impact update will be sent to <b>{form.email}</b>.</p>
      <button className="btn-primary" onClick={() => { setDone(false); setStep(1); setCustomAmt(""); setSelectedChild(null); setForm({ name:"", email:"", card:"", expiry:"", cvv:"", recurring:false }); }}>Make another donation</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px" }}>
      <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 8 }}>Give</p>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, marginBottom: 8 }}>Make a donation</h1>
      <p style={{ fontSize: 15, color: "#6b6b6b", marginBottom: 36 }}>100% of donations go directly to the children's home. HopeConnect's operational costs are covered by institutional partners.</p>

      <div style={{ display: "flex", gap: 0, marginBottom: 40, borderBottom: "2px solid #e8e4dc" }}>
        {["Choose amount","Select child","Your details"].map((s, i) => (
          <div key={s} onClick={() => i+1 <= step && setStep(i+1)} style={{ flex: 1, padding: "12px 8px", textAlign: "center", fontSize: 13, fontWeight: step===i+1?600:400, color: step===i+1?"#1a6b4a":"#6b6b6b", borderBottom: step===i+1?"2px solid #1a6b4a":"2px solid transparent", cursor: i+1<=step?"pointer":"default", transition: "color 0.2s", marginBottom: -2 }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: "50%", background: step===i+1?"#1a6b4a":"#f5f0e8", color: step===i+1?"white":"#6b6b6b", fontSize: 12, marginRight: 6 }}>{i+1}</span>
            {s}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="animate-fadein">
          <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 20 }}>How much would you like to give?</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
            {[25, 50, 100, 250].map(a => (
              <button key={a} onClick={() => { setAmount(a); setCustomAmt(""); }} style={{ padding: "16px 0", border: `2px solid ${amount===a&&!customAmt?"#1a6b4a":"#ddd"}`, borderRadius: 8, fontSize: 18, fontWeight: 600, cursor: "pointer", background: amount===a&&!customAmt?"#1a6b4a11":"white", color: amount===a&&!customAmt?"#1a6b4a":"#2c2c2c", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s" }}>${a}</button>
            ))}
          </div>
          <input placeholder="Or enter custom amount ($)" type="number" value={customAmt} onChange={e=>setCustomAmt(e.target.value)} style={{ marginBottom: 20 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, padding: 16, background: "#f5f0e8", borderRadius: 8 }}>
            <input type="checkbox" id="recurring" checked={form.recurring} onChange={e=>setForm({...form,recurring:e.target.checked})} style={{ width: "auto" }} />
            <label htmlFor="recurring" style={{ fontSize: 14, cursor: "pointer" }}>Make this a <b>monthly recurring</b> donation — create sustained impact</label>
          </div>
          <button className="btn-primary" onClick={() => setStep(2)} style={{ width: "100%", padding: 14, fontSize: 15 }}>Continue with ${finalAmount}{form.recurring?" /month":""} →</button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fadein">
          <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 6 }}>Who would you like to support?</h2>
          <p style={{ fontSize: 14, color: "#6b6b6b", marginBottom: 20 }}>Optional — leave unselected to let the home allocate where most needed.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
            {CHILDREN.map(c => (
              <div key={c.id} onClick={() => setSelectedChild(selectedChild===c.id?null:c.id)} style={{ display: "flex", alignItems: "center", gap: 14, padding: 16, border: `2px solid ${selectedChild===c.id?"#1a6b4a":"#e8e4dc"}`, borderRadius: 10, cursor: "pointer", background: selectedChild===c.id?"#1a6b4a08":"white", transition: "all 0.15s" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: c.color+"22", color: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{c.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{c.name}, {c.age} — {c.country}</div>
                  <div style={{ fontSize: 12, color: "#6b6b6b" }}>{c.needs.join(", ")}</div>
                </div>
                <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${selectedChild===c.id?"#1a6b4a":"#ccc"}`, background: selectedChild===c.id?"#1a6b4a":"transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {selectedChild===c.id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "white" }} />}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
            <button className="btn-primary" onClick={() => setStep(3)} style={{ flex: 1, padding: 14 }}>Continue →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fadein">
          <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 20 }}>Your details</h2>
          <div style={{ background: "#f5f0e8", borderRadius: 10, padding: 16, marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, color: "#6b6b6b" }}>Donating</div>
              <div style={{ fontSize: 22, fontWeight: 600, color: "#1a6b4a" }}>${finalAmount}{form.recurring?" /month":""}</div>
            </div>
            {selectedChild && <div style={{ fontSize: 14, color: "#6b6b6b" }}>For: <b style={{ color: "#2c2c2c" }}>{CHILDREN.find(c=>c.id===selectedChild)?.name}</b></div>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            <input placeholder="Full name *" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
            <input placeholder="Email address *" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          </div>
          <input placeholder="Card number" value={form.card} onChange={e=>setForm({...form,card:e.target.value})} style={{ marginBottom: 14 }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
            <input placeholder="MM/YY" value={form.expiry} onChange={e=>setForm({...form,expiry:e.target.value})} />
            <input placeholder="CVV" value={form.cvv} onChange={e=>setForm({...form,cvv:e.target.value})} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, fontSize: 13, color: "#6b6b6b" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a6b4a" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Payments are encrypted and processed securely. HopeConnect never stores card details.
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
            <button className="btn-clay" onClick={() => { if(form.name && form.email) setDone(true); }} style={{ flex: 1, padding: 14, fontSize: 15, opacity: form.name&&form.email?1:0.5 }}>Donate ${finalAmount}{form.recurring?" /month":""} →</button>
          </div>
        </div>
      )}
    </div>
  );
}

function RegisterPage() {
  const [type, setType] = useState("agency");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ orgName:"", country:"", regNumber:"", contactName:"", email:"", phone:"", website:"", focus:[], description:"", childProtection:false, financials:false });

  const focusOptions = ["Education","Medical","Nutrition","Shelter","Vocational","Emergency Relief"];
  const toggleFocus = f => setForm(p => ({ ...p, focus: p.focus.includes(f) ? p.focus.filter(x=>x!==f) : [...p.focus, f] }));

  const canSubmit = form.orgName && form.email && form.childProtection && form.financials;

  if (submitted) return (
    <div style={{ maxWidth: 520, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
      <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 12 }}>Application received</h1>
      <p style={{ fontSize: 16, color: "#6b6b6b", lineHeight: 1.7 }}>Thank you, <b>{form.orgName}</b>. Our team will review your documents and respond to <b>{form.email}</b> within 5–7 business days.</p>
    </div>
  );

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "48px 24px" }}>
      <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#1a6b4a", marginBottom: 8 }}>Join</p>
      <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, marginBottom: 8 }}>Register on HopeConnect</h1>
      <p style={{ fontSize: 15, color: "#6b6b6b", marginBottom: 28 }}>All registrations are manually reviewed to ensure a safe, trusted platform.</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
        {[["agency","Aid Agency / NGO"],["home","Children's Home"]].map(([v,l]) => (
          <button key={v} onClick={() => setType(v)} style={{ flex: 1, padding: "12px 0", border: `2px solid ${type===v?"#1a6b4a":"#ddd"}`, borderRadius: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, background: type===v?"#1a6b4a":"white", color: type===v?"white":"#6b6b6b", cursor: "pointer", transition: "all 0.2s" }}>{l}</button>
        ))}
      </div>

      <div style={{ display: "grid", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, color: "#6b6b6b" }}>Organisation name *</label><input value={form.orgName} onChange={e=>setForm({...form,orgName:e.target.value})} placeholder="e.g. Global Hope Foundation" /></div>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, color: "#6b6b6b" }}>Country *</label><input value={form.country} onChange={e=>setForm({...form,country:e.target.value})} placeholder="e.g. United States" /></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, color: "#6b6b6b" }}>{type==="agency"?"NGO registration number":"Operating license number"} *</label><input value={form.regNumber} onChange={e=>setForm({...form,regNumber:e.target.value})} placeholder="Official registration number" /></div>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, color: "#6b6b6b" }}>Contact name *</label><input value={form.contactName} onChange={e=>setForm({...form,contactName:e.target.value})} placeholder="Primary contact person" /></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, color: "#6b6b6b" }}>Email address *</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="official@org.org" /></div>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, color: "#6b6b6b" }}>Phone</label><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+1 555 000 0000" /></div>
        </div>
        <div><label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, color: "#6b6b6b" }}>Website</label><input value={form.website} onChange={e=>setForm({...form,website:e.target.value})} placeholder="https://yourorg.org" /></div>

        {type === "agency" && (
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 10, color: "#6b6b6b" }}>Aid focus areas (select all that apply) *</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {focusOptions.map(f => (
                <button key={f} onClick={() => toggleFocus(f)} style={{ padding: "7px 16px", border: `1.5px solid ${form.focus.includes(f)?"#1a6b4a":"#ddd"}`, borderRadius: 99, fontSize: 13, fontWeight: 500, cursor: "pointer", background: form.focus.includes(f)?"#1a6b4a":"white", color: form.focus.includes(f)?"white":"#6b6b6b", transition: "all 0.15s", fontFamily: "'DM Sans', sans-serif" }}>{f}</button>
              ))}
            </div>
          </div>
        )}

        <div><label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, color: "#6b6b6b" }}>Brief description of your {type==="agency"?"organisation's mission":"children's home"}</label><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows={4} placeholder="Tell us about your work and what you hope to achieve through HopeConnect..." style={{ resize: "vertical" }} /></div>

        <div style={{ background: "#f5f0e8", border: "1px solid #ddd8cd", borderRadius: 10, padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>Compliance declarations</div>
          <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", fontSize: 14 }}>
            <input type="checkbox" checked={form.childProtection} onChange={e=>setForm({...form,childProtection:e.target.checked})} style={{ width:"auto", marginTop: 2 }} />
            <span>Our organisation has a formal <b>child protection and safeguarding policy</b> and all staff working with children have undergone background checks.</span>
          </label>
          <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", fontSize: 14 }}>
            <input type="checkbox" checked={form.financials} onChange={e=>setForm({...form,financials:e.target.checked})} style={{ width:"auto", marginTop: 2 }} />
            <span>We agree to provide <b>audited financial statements</b> and allow HopeConnect to publish anonymized impact data from our aid activities.</span>
          </label>
        </div>

        <button className="btn-primary" onClick={() => { if(canSubmit) setSubmitted(true); }} style={{ padding: "14px 0", fontSize: 15, width: "100%", opacity: canSubmit?1:0.5 }}>
          Submit application →
        </button>
        <p style={{ fontSize: 12, color: "#6b6b6b", textAlign: "center" }}>We review every application manually. You will hear from us within 5–7 business days.</p>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  if (window.location.pathname === "/admin") {
    return <AdminDashboard />;
  }

  return (
    <>
      <style>{STYLES}</style>
      <Nav page={page} setPage={setPage} />
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "children" && <ChildrenPage setPage={setPage} />}
      {page === "agencies" && <AgenciesPage setPage={setPage} />}
      {page === "donate" && <DonatePage />}
      {page === "register" && <RegisterPage />}
      <Footer setPage={setPage} />
    </>
  );
}
