import { useState } from "react";

// ── Shared styles ─────────────────────────────────────────────────────────────
const ADMIN_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
  .admin-wrap * { box-sizing: border-box; margin: 0; padding: 0; }
  .admin-wrap { font-family: 'DM Sans', sans-serif; display: flex; min-height: 100vh; background: #f4f6f9; color: #1e1e2e; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  .admin-wrap .fade { animation: fadeUp 0.4s ease both; }
  .admin-wrap .sidebar { width: 220px; background: #0f4a32; min-height: 100vh; display: flex; flex-direction: column; position: fixed; top:0; left:0; bottom:0; z-index:50; }
  .admin-wrap .main { margin-left: 220px; flex: 1; padding: 32px; min-height: 100vh; }
  .admin-wrap .nav-item { display: flex; align-items: center; gap: 10px; padding: 11px 20px; font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.65); cursor: pointer; transition: all 0.15s; border-left: 3px solid transparent; }
  .admin-wrap .nav-item:hover { background: rgba(255,255,255,0.07); color: white; }
  .admin-wrap .nav-item.active { background: rgba(255,255,255,0.1); color: white; border-left-color: #7de8b0; }
  .admin-wrap .stat-card { background: white; border-radius: 12px; padding: 22px 24px; border: 1px solid #e4e8ee; }
  .admin-wrap .table { width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; border: 1px solid #e4e8ee; }
  .admin-wrap .table th { background: #f8fafc; font-size: 11px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #6b7280; padding: 13px 16px; text-align: left; border-bottom: 1px solid #e4e8ee; }
  .admin-wrap .table td { padding: 13px 16px; font-size: 13px; border-bottom: 1px solid #f1f3f6; vertical-align: middle; }
  .admin-wrap .table tr:last-child td { border-bottom: none; }
  .admin-wrap .table tr:hover td { background: #fafbfc; }
  .admin-wrap .badge { display: inline-block; font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 99px; }
  .admin-wrap .btn { border: none; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 600; cursor: pointer; padding: 6px 14px; transition: all 0.15s; }
  .admin-wrap .btn-green { background: #d1fae5; color: #065f46; }
  .admin-wrap .btn-green:hover { background: #065f46; color: white; }
  .admin-wrap .btn-red { background: #fee2e2; color: #991b1b; }
  .admin-wrap .btn-red:hover { background: #991b1b; color: white; }
  .admin-wrap .btn-primary { background: #1a6b4a; color: white; padding: 9px 20px; font-size: 13px; border-radius: 7px; }
  .admin-wrap .btn-primary:hover { background: #2a8f64; }
  .admin-wrap .section-title { font-family: 'DM Serif Display', serif; font-size: 24px; margin-bottom: 4px; }
  .admin-wrap .section-sub { font-size: 13px; color: #6b7280; margin-bottom: 24px; }
  .admin-wrap .card { background: white; border-radius: 12px; border: 1px solid #e4e8ee; overflow: hidden; }
  .admin-wrap input, .admin-wrap select { font-family: 'DM Sans', sans-serif; font-size: 13px; border: 1.5px solid #e4e8ee; border-radius: 7px; padding: 8px 12px; outline: none; transition: border-color 0.2s; background: white; color: #1e1e2e; }
  .admin-wrap input:focus, .admin-wrap select:focus { border-color: #1a6b4a; }
  .admin-wrap .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 200; display: flex; align-items: center; justify-content: center; }
  .admin-wrap .modal { background: white; border-radius: 14px; padding: 32px; width: 480px; max-width: 95vw; max-height: 90vh; overflow-y: auto; }
`;

// ── Mock Data ─────────────────────────────────────────────────────────────────
const INIT_REGISTRATIONS = [
  { id: 1, type: "agency", name: "Global Hope Foundation", country: "USA", email: "admin@globalhope.org", regNumber: "NGO-US-2021-4421", focus: ["Education","Medical"], submitted: "2025-05-28", status: "pending", childProtection: true, financials: true },
  { id: 2, type: "home", name: "Sunrise Children's Village", country: "Kenya", email: "info@sunrisevillage.ke", regNumber: "KE-CBO-3341", focus: [], submitted: "2025-05-30", status: "pending", childProtection: true, financials: true },
  { id: 3, type: "agency", name: "Kindred International", country: "Germany", email: "ops@kindred.de", regNumber: "NGO-DE-2019-881", focus: ["Nutrition","Shelter"], submitted: "2025-05-20", status: "approved", childProtection: true, financials: true },
  { id: 4, type: "home", name: "New Dawn Orphanage", country: "Uganda", email: "newdawn@ug.org", regNumber: "UG-NPO-7721", focus: [], submitted: "2025-06-01", status: "pending", childProtection: true, financials: false },
  { id: 5, type: "agency", name: "BrightPath Fund", country: "Canada", email: "hello@brightpath.ca", regNumber: "NGO-CA-2023-119", focus: ["Vocational"], submitted: "2025-06-02", status: "rejected", childProtection: false, financials: false },
];

const INIT_CHILDREN = [
  { id: 1, name: "Amara", age: 9, home: "Nairobi Children's Home", country: "Kenya", needs: ["Education","Medical"], status: "active", raised: 320, goal: 600, avatar: "AM", color: "#2a8f64" },
  { id: 2, name: "Kofi", age: 12, home: "Grace House", country: "Ghana", needs: ["Education","Nutrition"], status: "active", raised: 150, goal: 480, avatar: "KO", color: "#3a7fb5" },
  { id: 3, name: "Fatima", age: 7, home: "Hope Orphanage", country: "Uganda", needs: ["Medical","Shelter"], status: "active", raised: 520, goal: 700, avatar: "FN", color: "#c9733a" },
  { id: 4, name: "Chisom", age: 14, home: "Bright Futures Home", country: "Nigeria", needs: ["Education","Vocational"], status: "active", raised: 90, goal: 900, avatar: "CH", color: "#7b5ea7" },
  { id: 5, name: "Dawit", age: 10, home: "Addis Care Center", country: "Ethiopia", needs: ["Nutrition","Medical"], status: "funded", raised: 550, goal: 550, avatar: "DW", color: "#d4a843" },
  { id: 6, name: "Nia", age: 6, home: "Rainbow Village", country: "Tanzania", needs: ["Shelter","Education"], status: "active", raised: 200, goal: 400, avatar: "NI", color: "#e05c7a" },
];

const INIT_DONATIONS = [
  { id: 1, donor: "Sarah M.", email: "sarah@email.com", amount: 100, child: "Amara", country: "USA", date: "2025-06-01", recurring: true, status: "completed" },
  { id: 2, donor: "James O.", email: "james@email.com", amount: 50, child: "Kofi", country: "UK", date: "2025-06-01", recurring: false, status: "completed" },
  { id: 3, donor: "Anna K.", email: "anna@email.com", amount: 250, child: "General Fund", country: "Germany", date: "2025-05-30", recurring: true, status: "completed" },
  { id: 4, donor: "David L.", email: "david@email.com", amount: 75, child: "Fatima", country: "Australia", date: "2025-05-29", recurring: false, status: "completed" },
  { id: 5, donor: "Maria S.", email: "maria@email.com", amount: 200, child: "Chisom", country: "Canada", date: "2025-05-28", recurring: true, status: "completed" },
  { id: 6, donor: "Chen W.", email: "chen@email.com", amount: 25, child: "Dawit", country: "Singapore", date: "2025-05-27", recurring: false, status: "completed" },
  { id: 7, donor: "Fatou B.", email: "fatou@email.com", amount: 150, child: "General Fund", country: "France", date: "2025-05-26", recurring: false, status: "completed" },
  { id: 8, donor: "Tom H.", email: "tom@email.com", amount: 500, child: "Amara", country: "USA", date: "2025-05-25", recurring: true, status: "completed" },
];

const NEED_COLORS = {
  Education: { bg: "#dbeafe", text: "#1e40af" },
  Medical: { bg: "#fee2e2", text: "#991b1b" },
  Nutrition: { bg: "#fef3c7", text: "#92400e" },
  Shelter: { bg: "#d1fae5", text: "#065f46" },
  Vocational: { bg: "#ede9fe", text: "#5b21b6" },
};

// ── Mini bar chart ────────────────────────────────────────────────────────────
function BarChart({ data, color = "#1a6b4a" }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{ width: "100%", height: max ? `${(d.value / max) * 64}px` : 4, background: color, borderRadius: "4px 4px 0 0", transition: "height 0.4s ease", minHeight: 4 }} />
          <div style={{ fontSize: 10, color: "#9ca3af", whiteSpace: "nowrap" }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ segments }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  let cumulative = 0;
  const radius = 60, cx = 70, cy = 70, stroke = 22;
  const circumference = 2 * Math.PI * radius;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <svg width="140" height="140" viewBox="0 0 140 140">
        {segments.map((seg, i) => {
          const pct = seg.value / total;
          const offset = circumference * (1 - pct);
          const rotation = (cumulative / total) * 360 - 90;
          cumulative += seg.value;
          return (
            <circle key={i} cx={cx} cy={cy} r={radius} fill="none" stroke={seg.color} strokeWidth={stroke}
              strokeDasharray={`${circumference * pct} ${circumference * (1 - pct)}`}
              strokeDashoffset={0}
              transform={`rotate(${rotation} ${cx} ${cy})`}
              style={{ transition: "all 0.4s" }} />
          );
        })}
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="18" fontWeight="700" fill="#1e1e2e">${(total).toLocaleString()}</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="10" fill="#9ca3af">total raised</text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {segments.map((seg, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: seg.color, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: "#6b7280" }}>{seg.label}</span>
            <span style={{ fontSize: 12, fontWeight: 600, marginLeft: "auto" }}>${seg.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Login ─────────────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (email === "admin@hopeconnect.org" && password === "admin123") {
      onLogin();
    } else {
      setError("Invalid credentials. Try admin@hopeconnect.org / admin123");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #0f4a32, #1a6b4a)", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{ADMIN_STYLES}</style>
      <div style={{ background: "white", borderRadius: 16, padding: 40, width: 380, boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <div style={{ width: 36, height: 36, background: "#1a6b4a", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18 }}>HopeConnect</div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: -2 }}>Admin Portal</div>
          </div>
        </div>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, marginBottom: 20 }}>Sign in</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div><label style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", display: "block", marginBottom: 5 }}>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@hopeconnect.org" style={{ width: "100%", padding: "10px 14px", fontSize: 14 }} /></div>
          <div><label style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", display: "block", marginBottom: 5 }}>Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} placeholder="••••••••" style={{ width: "100%", padding: "10px 14px", fontSize: 14 }} /></div>
          {error && <p style={{ fontSize: 12, color: "#dc2626", background: "#fef2f2", padding: "8px 12px", borderRadius: 6 }}>{error}</p>}
          <button onClick={handleLogin} style={{ background: "#1a6b4a", color: "white", border: "none", borderRadius: 8, padding: "12px 0", fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>Sign in →</button>
          <p style={{ fontSize: 12, color: "#9ca3af", textAlign: "center" }}>Demo: admin@hopeconnect.org / admin123</p>
        </div>
      </div>
    </div>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({ active, setActive, onLogout, counts }) {
  const items = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "registrations", label: "Registrations", icon: "📋", badge: counts.pendingReg },
    { id: "children", label: "Child Profiles", icon: "👦" },
    { id: "donations", label: "Donations", icon: "💳" },
    { id: "analytics", label: "Analytics", icon: "📈" },
  ];
  return (
    <div className="sidebar">
      <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 16, color: "white" }}>HopeConnect</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>Admin Portal</div>
      </div>
      <div style={{ flex: 1, paddingTop: 10 }}>
        {items.map(item => (
          <div key={item.id} className={`nav-item${active===item.id?" active":""}`} onClick={() => setActive(item.id)}>
            <span style={{ fontSize: 15 }}>{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge > 0 && <span style={{ background: "#c9733a", color: "white", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 99 }}>{item.badge}</span>}
          </div>
        ))}
      </div>
      <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>Signed in as</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", fontWeight: 500, marginBottom: 12 }}>admin@hopeconnect.org</div>
        <div onClick={onLogout} style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", cursor: "pointer" }}>← Sign out</div>
      </div>
    </div>
  );
}

// ── Overview ──────────────────────────────────────────────────────────────────
function Overview({ registrations, children, donations, setActive }) {
  const totalRaised = donations.reduce((s, d) => s + d.amount, 0);
  const pendingReg = registrations.filter(r => r.status === "pending").length;
  const activeChildren = children.filter(c => c.status === "active").length;
  const recurringDonors = donations.filter(d => d.recurring).length;

  const recentDonations = [...donations].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,5);
  const recentRegs = registrations.filter(r=>r.status==="pending").slice(0,4);

  return (
    <div className="fade">
      <div className="section-title">Overview</div>
      <div className="section-sub">Welcome back — here's what's happening on HopeConnect</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Total raised", value: `$${totalRaised.toLocaleString()}`, sub: "All time", color: "#1a6b4a", icon: "💰" },
          { label: "Pending approvals", value: pendingReg, sub: "Needs review", color: "#c9733a", icon: "⏳", click: () => setActive("registrations") },
          { label: "Active children", value: activeChildren, sub: "Listed profiles", color: "#3a7fb5", icon: "👦" },
          { label: "Recurring donors", value: recurringDonors, sub: "Monthly supporters", color: "#7b5ea7", icon: "🔄" },
        ].map(s => (
          <div key={s.label} className="stat-card" onClick={s.click} style={{ cursor: s.click ? "pointer" : "default", borderLeft: `4px solid ${s.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 3 }}>{s.sub}</div>
              </div>
              <div style={{ fontSize: 24 }}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Recent donations</div>
          {recentDonations.map(d => (
            <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #f1f3f6" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{d.donor}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{d.child} · {d.date}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1a6b4a" }}>${d.amount}</div>
                {d.recurring && <div style={{ fontSize: 10, color: "#7b5ea7" }}>monthly</div>}
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Pending registrations</div>
          {recentRegs.length === 0 && <div style={{ fontSize: 13, color: "#9ca3af" }}>No pending registrations.</div>}
          {recentRegs.map(r => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #f1f3f6" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{r.type === "agency" ? "Aid Agency" : "Children's Home"} · {r.country}</div>
              </div>
              <span className="badge" style={{ background: "#fef3c7", color: "#92400e" }}>Pending</span>
            </div>
          ))}
          {recentRegs.length > 0 && <button className="btn btn-primary" onClick={() => setActive("registrations")} style={{ marginTop: 12, width: "100%", textAlign: "center" }}>Review all →</button>}
        </div>
      </div>
    </div>
  );
}

// ── Registrations ─────────────────────────────────────────────────────────────
function Registrations({ registrations, setRegistrations }) {
  const [filter, setFilter] = useState("pending");
  const [selected, setSelected] = useState(null);

  const filtered = registrations.filter(r => filter === "all" || r.status === filter);

  const updateStatus = (id, status) => {
    setRegistrations(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    setSelected(null);
  };

  const statusBadge = s => {
    const map = { pending: ["#fef3c7","#92400e"], approved: ["#d1fae5","#065f46"], rejected: ["#fee2e2","#991b1b"] };
    return <span className="badge" style={{ background: map[s][0], color: map[s][1] }}>{s.charAt(0).toUpperCase()+s.slice(1)}</span>;
  };

  return (
    <div className="fade">
      <div className="section-title">Registrations</div>
      <div className="section-sub">Review and approve agencies and children's homes</div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["pending","approved","rejected","all"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className="btn" style={{ background: filter===f?"#1a6b4a":"white", color: filter===f?"white":"#6b7280", border: "1px solid #e4e8ee", borderColor: filter===f?"#1a6b4a":"#e4e8ee", padding: "7px 16px", fontSize: 13 }}>
            {f.charAt(0).toUpperCase()+f.slice(1)} {f!=="all"&&`(${registrations.filter(r=>r.status===f).length})`}
          </button>
        ))}
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Organisation</th><th>Type</th><th>Country</th><th>Submitted</th><th>Compliance</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(r => (
            <tr key={r.id}>
              <td>
                <div style={{ fontWeight: 500 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{r.email}</div>
              </td>
              <td><span className="badge" style={{ background: r.type==="agency"?"#dbeafe":"#d1fae5", color: r.type==="agency"?"#1e40af":"#065f46" }}>{r.type==="agency"?"Agency":"Home"}</span></td>
              <td style={{ fontSize: 13 }}>{r.country}</td>
              <td style={{ fontSize: 13, color: "#6b7280" }}>{r.submitted}</td>
              <td>
                <div style={{ display: "flex", gap: 6 }}>
                  <span title="Child Protection Policy" style={{ fontSize: 15 }}>{r.childProtection?"✅":"❌"}</span>
                  <span title="Financial Statements" style={{ fontSize: 15 }}>{r.financials?"✅":"❌"}</span>
                </div>
              </td>
              <td>{statusBadge(r.status)}</td>
              <td>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="btn" style={{ background: "#f1f5f9", color: "#374151", border: "none" }} onClick={() => setSelected(r)}>View</button>
                  {r.status === "pending" && <>
                    <button className="btn btn-green" onClick={() => updateStatus(r.id, "approved")}>Approve</button>
                    <button className="btn btn-red" onClick={() => updateStatus(r.id, "rejected")}>Reject</button>
                  </>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#9ca3af" }}>No {filter} registrations.</div>}

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>{selected.name}</div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>{selected.type==="agency"?"Aid Agency":"Children's Home"} · {selected.country}</div>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: "#f1f5f9", border: "none", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontSize: 18, color: "#6b7280" }}>×</button>
            </div>
            <div style={{ display: "grid", gap: 10, marginBottom: 20 }}>
              {[["Email", selected.email],["Reg. Number", selected.regNumber],["Submitted", selected.submitted],["Child Protection", selected.childProtection?"✅ Confirmed":"❌ Not confirmed"],["Financial Statements", selected.financials?"✅ Confirmed":"❌ Not confirmed"]].map(([k,v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid #f1f3f6", fontSize: 14 }}>
                  <span style={{ color: "#6b7280" }}>{k}</span>
                  <span style={{ fontWeight: 500 }}>{v}</span>
                </div>
              ))}
              {selected.focus.length > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid #f1f3f6", fontSize: 14 }}>
                  <span style={{ color: "#6b7280" }}>Focus areas</span>
                  <div style={{ display: "flex", gap: 5 }}>{selected.focus.map(f => <span key={f} className="badge" style={{ background: NEED_COLORS[f]?.bg, color: NEED_COLORS[f]?.text }}>{f}</span>)}</div>
                </div>
              )}
            </div>
            {selected.status === "pending" && (
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-green" style={{ flex: 1, padding: "10px 0", fontSize: 14 }} onClick={() => updateStatus(selected.id, "approved")}>✓ Approve</button>
                <button className="btn btn-red" style={{ flex: 1, padding: "10px 0", fontSize: 14 }} onClick={() => updateStatus(selected.id, "rejected")}>✗ Reject</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Children ──────────────────────────────────────────────────────────────────
function ChildProfiles({ children, setChildren }) {
  const [showAdd, setShowAdd] = useState(false);
  const [newChild, setNewChild] = useState({ name:"", age:"", home:"", country:"", needs:[], goal:"" });
  const needOptions = ["Education","Medical","Nutrition","Shelter","Vocational"];
  const toggleNeed = n => setNewChild(p => ({ ...p, needs: p.needs.includes(n)?p.needs.filter(x=>x!==n):[...p.needs,n] }));

  const addChild = () => {
    if (!newChild.name || !newChild.age) return;
    const colors = ["#2a8f64","#3a7fb5","#c9733a","#7b5ea7","#d4a843","#e05c7a"];
    setChildren(prev => [...prev, {
      id: Date.now(), ...newChild, age: parseInt(newChild.age), goal: parseInt(newChild.goal)||500,
      raised: 0, status: "active", avatar: newChild.name.slice(0,2).toUpperCase(),
      color: colors[Math.floor(Math.random()*colors.length)]
    }]);
    setNewChild({ name:"", age:"", home:"", country:"", needs:[], goal:"" });
    setShowAdd(false);
  };

  const removeChild = id => setChildren(prev => prev.filter(c => c.id !== id));

  return (
    <div className="fade">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <div className="section-title">Child Profiles</div>
          <div className="section-sub" style={{ marginBottom: 0 }}>Manage listed children on the platform</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Add profile</button>
      </div>

      <table className="table">
        <thead>
          <tr><th>Child</th><th>Home</th><th>Country</th><th>Needs</th><th>Funding</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {children.map(c => {
            const pct = Math.round((c.raised/c.goal)*100);
            return (
              <tr key={c.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: c.color+"22", color: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{c.avatar}</div>
                    <div><div style={{ fontWeight: 500 }}>{c.name}</div><div style={{ fontSize: 11, color: "#9ca3af" }}>Age {c.age}</div></div>
                  </div>
                </td>
                <td style={{ fontSize: 13 }}>{c.home}</td>
                <td style={{ fontSize: 13 }}>{c.country}</td>
                <td><div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{c.needs.map(n=><span key={n} className="badge" style={{ background: NEED_COLORS[n]?.bg, color: NEED_COLORS[n]?.text }}>{n}</span>)}</div></td>
                <td>
                  <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>${c.raised} / ${c.goal}</div>
                  <div style={{ background: "#e4e8ee", borderRadius: 99, height: 5, width: 100 }}>
                    <div style={{ width: `${Math.min(pct,100)}%`, height: "100%", background: c.color, borderRadius: 99 }} />
                  </div>
                </td>
                <td><span className="badge" style={{ background: c.status==="active"?"#d1fae5":"#dbeafe", color: c.status==="active"?"#065f46":"#1e40af" }}>{c.status}</span></td>
                <td><button className="btn btn-red" onClick={() => removeChild(c.id)}>Remove</button></td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, marginBottom: 20 }}>Add child profile</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", display: "block", marginBottom: 4 }}>First name *</label><input value={newChild.name} onChange={e=>setNewChild({...newChild,name:e.target.value})} placeholder="e.g. Amara" style={{width:"100%"}} /></div>
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", display: "block", marginBottom: 4 }}>Age *</label><input type="number" value={newChild.age} onChange={e=>setNewChild({...newChild,age:e.target.value})} placeholder="e.g. 9" style={{width:"100%"}} /></div>
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", display: "block", marginBottom: 4 }}>Children's home</label><input value={newChild.home} onChange={e=>setNewChild({...newChild,home:e.target.value})} placeholder="Home name" style={{width:"100%"}} /></div>
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", display: "block", marginBottom: 4 }}>Country</label><input value={newChild.country} onChange={e=>setNewChild({...newChild,country:e.target.value})} placeholder="e.g. Kenya" style={{width:"100%"}} /></div>
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", display: "block", marginBottom: 4 }}>Funding goal ($)</label><input type="number" value={newChild.goal} onChange={e=>setNewChild({...newChild,goal:e.target.value})} placeholder="e.g. 600" style={{width:"100%"}} /></div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", display: "block", marginBottom: 8 }}>Needs</label>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {needOptions.map(n => (
                  <button key={n} onClick={() => toggleNeed(n)} className="btn" style={{ background: newChild.needs.includes(n)?NEED_COLORS[n]?.bg:"#f1f5f9", color: newChild.needs.includes(n)?NEED_COLORS[n]?.text:"#6b7280", border: "none", fontSize: 12 }}>{n}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn" style={{ flex:1, padding:"10px 0", background:"#f1f5f9", color:"#374151", border:"none", fontSize:14 }} onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="btn btn-primary" style={{ flex:1, padding:"10px 0", fontSize:14 }} onClick={addChild}>Add profile</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Donations ─────────────────────────────────────────────────────────────────
function Donations({ donations }) {
  const [search, setSearch] = useState("");
  const filtered = donations.filter(d =>
    d.donor.toLowerCase().includes(search.toLowerCase()) ||
    d.child.toLowerCase().includes(search.toLowerCase()) ||
    d.country.toLowerCase().includes(search.toLowerCase())
  );
  const total = filtered.reduce((s,d) => s+d.amount, 0);

  return (
    <div className="fade">
      <div className="section-title">Donations</div>
      <div className="section-sub">All donation transactions on the platform</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total received", value: `$${donations.reduce((s,d)=>s+d.amount,0).toLocaleString()}`, color: "#1a6b4a" },
          { label: "One-time", value: `$${donations.filter(d=>!d.recurring).reduce((s,d)=>s+d.amount,0).toLocaleString()}`, color: "#3a7fb5" },
          { label: "Recurring /mo", value: `$${donations.filter(d=>d.recurring).reduce((s,d)=>s+d.amount,0).toLocaleString()}`, color: "#7b5ea7" },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ borderLeft: `4px solid ${s.color}` }}>
            <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 16 }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search donor, child, or country..." style={{ maxWidth: 320 }} />
      </div>

      <table className="table">
        <thead>
          <tr><th>Donor</th><th>Child / Fund</th><th>Country</th><th>Amount</th><th>Type</th><th>Date</th><th>Status</th></tr>
        </thead>
        <tbody>
          {filtered.map(d => (
            <tr key={d.id}>
              <td><div style={{ fontWeight: 500 }}>{d.donor}</div><div style={{ fontSize: 11, color: "#9ca3af" }}>{d.email}</div></td>
              <td style={{ fontSize: 13 }}>{d.child}</td>
              <td style={{ fontSize: 13 }}>{d.country}</td>
              <td style={{ fontWeight: 600, color: "#1a6b4a" }}>${d.amount}</td>
              <td><span className="badge" style={{ background: d.recurring?"#ede9fe":"#f1f5f9", color: d.recurring?"#5b21b6":"#374151" }}>{d.recurring?"Monthly":"One-time"}</span></td>
              <td style={{ fontSize: 13, color: "#6b7280" }}>{d.date}</td>
              <td><span className="badge" style={{ background: "#d1fae5", color: "#065f46" }}>Completed</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#9ca3af" }}>No donations match your search.</div>}
    </div>
  );
}

// ── Analytics ─────────────────────────────────────────────────────────────────
function Analytics({ donations, children, registrations }) {
  const byMonth = ["Jan","Feb","Mar","Apr","May","Jun"].map((label, i) => ({
    label,
    value: donations.filter(d => new Date(d.date).getMonth() <= i).reduce((s,d)=>s+d.amount*0.3,0) + (i+1)*120
  }));

  const byNeed = ["Education","Medical","Nutrition","Shelter","Vocational"].map(n => ({
    label: n,
    value: children.filter(c=>c.needs.includes(n)).reduce((s,c)=>s+c.raised,0)
  })).filter(x=>x.value>0);

  const donutData = [
    { label: "Education", value: 820, color: "#3a7fb5" },
    { label: "Medical", value: 640, color: "#e05c7a" },
    { label: "Nutrition", value: 410, color: "#d4a843" },
    { label: "Shelter", value: 200, color: "#1a6b4a" },
  ];

  const topDonors = [...donations].sort((a,b)=>b.amount-a.amount).slice(0,5);
  const countryCount = donations.reduce((acc, d) => { acc[d.country]=(acc[d.country]||0)+d.amount; return acc; }, {});
  const topCountries = Object.entries(countryCount).sort((a,b)=>b[1]-a[1]).slice(0,5);

  return (
    <div className="fade">
      <div className="section-title">Analytics</div>
      <div className="section-sub">Platform-wide impact and donation insights</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Monthly donations (2025)</div>
          <BarChart data={byMonth} color="#1a6b4a" />
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Funding by need type</div>
          <BarChart data={byNeed.map(x=>({label:x.label.slice(0,3),value:x.value}))} color="#3a7fb5" />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Aid distribution</div>
          <DonutChart segments={donutData} />
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Top donor countries</div>
          {topCountries.map(([country, amount], i) => {
            const max = topCountries[0][1];
            return (
              <div key={country} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                  <span style={{ fontWeight: 500 }}>{country}</span>
                  <span style={{ color: "#6b7280" }}>${amount}</span>
                </div>
                <div style={{ background: "#e4e8ee", borderRadius: 99, height: 6 }}>
                  <div style={{ width: `${(amount/max)*100}%`, height: "100%", background: "#1a6b4a", borderRadius: 99 }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card" style={{ padding: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Top donors</div>
        <table className="table" style={{ borderRadius: 0, border: "none" }}>
          <thead><tr><th>#</th><th>Donor</th><th>Country</th><th>Amount</th><th>Type</th></tr></thead>
          <tbody>
            {topDonors.map((d, i) => (
              <tr key={d.id}>
                <td style={{ color: "#9ca3af", fontSize: 13 }}>#{i+1}</td>
                <td><div style={{ fontWeight: 500 }}>{d.donor}</div></td>
                <td style={{ fontSize: 13 }}>{d.country}</td>
                <td style={{ fontWeight: 600, color: "#1a6b4a" }}>${d.amount}</td>
                <td><span className="badge" style={{ background: d.recurring?"#ede9fe":"#f1f5f9", color: d.recurring?"#5b21b6":"#374151" }}>{d.recurring?"Monthly":"One-time"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Main Admin App ────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [active, setActive] = useState("overview");
  const [registrations, setRegistrations] = useState(INIT_REGISTRATIONS);
  const [children, setChildren] = useState(INIT_CHILDREN);
  const donations = INIT_DONATIONS;

  const pendingReg = registrations.filter(r => r.status === "pending").length;

  if (!loggedIn) return <LoginPage onLogin={() => setLoggedIn(true)} />;

  return (
    <>
      <style>{ADMIN_STYLES}</style>
      <div className="admin-wrap">
        <Sidebar active={active} setActive={setActive} onLogout={() => setLoggedIn(false)} counts={{ pendingReg }} />
        <div className="main">
          {active === "overview" && <Overview registrations={registrations} children={children} donations={donations} setActive={setActive} />}
          {active === "registrations" && <Registrations registrations={registrations} setRegistrations={setRegistrations} />}
          {active === "children" && <ChildProfiles children={children} setChildren={setChildren} />}
          {active === "donations" && <Donations donations={donations} />}
          {active === "analytics" && <Analytics donations={donations} children={children} registrations={registrations} />}
        </div>
      </div>
    </>
  );
}
