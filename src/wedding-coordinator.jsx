import { useState, useEffect } from "react";

const FONTS_URL = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500;600&display=swap";

const C = {
  cream: "#FBF8F4", blush: "#F2E6DF", rose: "#D4A59A", roseDk: "#B8857A",
  sage: "#9CAF88", sageDk: "#7A9463", sageLt: "#E8EEDF",
  char: "#2C2C2C", warm: "#5C4A3D", warmLt: "#8B7264",
  gold: "#C6A96C", goldLt: "#F5EDD8", white: "#FFFFFF",
  bdr: "rgba(92,74,61,0.12)", bdrH: "rgba(92,74,61,0.25)",
  danger: "#C75B4A", dangerBg: "#FDF0EE",
};

const NAV = [
  { id: "dash", label: "Dashboard", icon: "◈" },
  { id: "timeline", label: "Timeline", icon: "◷" },
  { id: "vendors", label: "Vendors", icon: "◎" },
  { id: "budget", label: "Budget", icon: "◇" },
  { id: "dayof", label: "Day-of", icon: "▸" },
];

const VCATS = ["Venue","Photographer","Videographer","Florist","Caterer","DJ/Band","Cake","Hair & Makeup","Officiant","Planner","Rentals","Stationery","Transportation","Other"];

const STAT = {
  confirmed: { bg: "#E8EEDF", c: "#5A7A42", l: "Confirmed" },
  pending: { bg: "#F5EDD8", c: "#9A7E3C", l: "Pending" },
  contacted: { bg: "#F2E6DF", c: "#B8857A", l: "Contacted" },
  cancelled: { bg: "#FDF0EE", c: "#C75B4A", l: "Cancelled" },
};

const TCAT = {
  prep: { bg: "#F2E6DF", c: "#B8857A", d: "#D4A59A" },
  photos: { bg: "#F5EDD8", c: "#9A7E3C", d: "#C6A96C" },
  ceremony: { bg: "#E8EEDF", c: "#5A7A42", d: "#9CAF88" },
  reception: { bg: "#EDE4F5", c: "#6B5A82", d: "#A48EC2" },
};

const INIT_V = [
  { id: 1, name: "Rosewood Manor", cat: "Venue", contact: "Sarah Mitchell", email: "sarah@rosewoodmanor.com", phone: "(555) 234-0101", status: "confirmed", paid: 8500, total: 12000, notes: "Ceremony + reception. Final walkthrough May 15.", due: "2026-05-01" },
  { id: 2, name: "Lumen Photography", cat: "Photographer", contact: "Jake Torres", email: "jake@lumenphotography.com", phone: "(555) 234-0202", status: "confirmed", paid: 1500, total: 4500, notes: "8hr coverage + second shooter. Engagement shoot done.", due: "2026-06-01" },
  { id: 3, name: "Petal & Bloom", cat: "Florist", contact: "Maya Chen", email: "maya@petalbloom.com", phone: "(555) 234-0303", status: "pending", paid: 0, total: 3200, notes: "Waiting on proposal for arch + centerpieces.", due: "2026-04-15" },
  { id: 4, name: "The Copper Table", cat: "Caterer", contact: "Diego Ramirez", email: "diego@coppertable.com", phone: "(555) 234-0404", status: "confirmed", paid: 2000, total: 8500, notes: "120 guests. Tasting scheduled March 28.", due: "2026-05-15" },
  { id: 5, name: "Strings & Things", cat: "DJ/Band", contact: "Liam Park", email: "liam@stringsthings.com", phone: "(555) 234-0505", status: "contacted", paid: 0, total: 2800, notes: "Sent inquiry. Live band for ceremony, DJ for reception.", due: "2026-04-01" },
  { id: 6, name: "Sugar & Flour", cat: "Cake", contact: "Ana Moretti", email: "ana@sugarflour.com", phone: "(555) 234-0606", status: "confirmed", paid: 350, total: 850, notes: "3-tier buttercream. Flavor: lemon elderflower.", due: "2026-06-10" },
];

const INIT_T = [
  { id: 1, time: "14:00", label: "Bridal party arrives at venue", who: "Planner", cat: "prep", done: false },
  { id: 2, time: "14:30", label: "Hair & makeup touch-ups", who: "Hair & Makeup", cat: "prep", done: false },
  { id: 3, time: "15:00", label: "First look photos", who: "Photographer", cat: "photos", done: false },
  { id: 4, time: "15:30", label: "Wedding party photos", who: "Photographer", cat: "photos", done: false },
  { id: 5, time: "16:00", label: "Guests begin arriving", who: "Venue", cat: "ceremony", done: false },
  { id: 6, time: "16:15", label: "Musicians begin prelude", who: "DJ/Band", cat: "ceremony", done: false },
  { id: 7, time: "16:30", label: "Ceremony begins", who: "Officiant", cat: "ceremony", done: false },
  { id: 8, time: "17:00", label: "Ceremony ends — cocktail hour", who: "Caterer", cat: "reception", done: false },
  { id: 9, time: "17:00", label: "Family formal photos", who: "Photographer", cat: "photos", done: false },
  { id: 10, time: "18:00", label: "Grand entrance + first dance", who: "DJ/Band", cat: "reception", done: false },
  { id: 11, time: "18:15", label: "Dinner service begins", who: "Caterer", cat: "reception", done: false },
  { id: 12, time: "19:00", label: "Toasts & speeches", who: "Planner", cat: "reception", done: false },
  { id: 13, time: "19:30", label: "Cake cutting", who: "Cake", cat: "reception", done: false },
  { id: 14, time: "20:00", label: "Open dancing", who: "DJ/Band", cat: "reception", done: false },
  { id: 15, time: "21:30", label: "Bouquet toss + last dance", who: "DJ/Band", cat: "reception", done: false },
  { id: 16, time: "22:00", label: "Sparkler exit", who: "Planner", cat: "reception", done: false },
];

const fmt = n => "$" + Math.round(n).toLocaleString();
const fmtTime = t => { const [h, m] = t.split(":"); const hr = parseInt(h); return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? "PM" : "AM"}`; };

function Badge({ status }) {
  const s = STAT[status] || STAT.pending;
  return <span style={{ display: "inline-block", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: s.bg, color: s.c, letterSpacing: 0.3 }}>{s.l}</span>;
}

function Dot({ cat }) {
  const c = TCAT[cat] || TCAT.prep;
  return <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: c.d, marginRight: 6, flexShrink: 0 }} />;
}

function Bar({ val, max, color = C.sage, h = 6 }) {
  const p = max > 0 ? Math.min((val / max) * 100, 100) : 0;
  return (
    <div style={{ width: "100%", height: h, borderRadius: h, background: C.blush, overflow: "hidden" }}>
      <div style={{ width: `${Math.round(p)}%`, height: "100%", borderRadius: h, background: color, transition: "width 0.5s ease" }} />
    </div>
  );
}

function Card({ children, style, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: C.white, borderRadius: 14, border: `1px solid ${C.bdr}`,
      padding: "20px 22px", cursor: onClick ? "pointer" : "default", ...style,
    }}>{children}</div>
  );
}

function Modal({ open, onClose, title, children, w = 480 }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(44,44,44,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: C.white, borderRadius: 18, width: "100%", maxWidth: w,
        maxHeight: "85vh", overflow: "auto", padding: "28px 30px",
        border: `1px solid ${C.bdr}`, boxShadow: "0 20px 60px rgba(44,44,44,0.15)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 600, color: C.char, margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, color: C.warmLt, cursor: "pointer", padding: 4, lineHeight: 1 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Inp({ label, ...p }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.warm, marginBottom: 5, letterSpacing: 0.3 }}>{label}</label>}
      <input {...p} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.bdr}`, fontSize: 14, color: C.char, background: C.cream, outline: "none", ...(p.style || {}) }} />
    </div>
  );
}

function Sel({ label, opts, ...p }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.warm, marginBottom: 5, letterSpacing: 0.3 }}>{label}</label>}
      <select {...p} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.bdr}`, fontSize: 14, color: C.char, background: C.cream, outline: "none", ...(p.style || {}) }}>
        {opts.map(o => <option key={o.v || o} value={o.v || o}>{o.l || o}</option>)}
      </select>
    </div>
  );
}

function Btn({ children, v = "primary", style, ...p }) {
  const base = { fontSize: 13, fontWeight: 600, padding: "10px 20px", borderRadius: 10, cursor: "pointer", border: "none", transition: "all 0.15s", letterSpacing: 0.3 };
  const vars = {
    primary: { background: C.warm, color: C.white },
    secondary: { background: C.blush, color: C.warm, border: `1px solid ${C.bdr}` },
    danger: { background: C.dangerBg, color: C.danger },
    ghost: { background: "transparent", color: C.warmLt, padding: "8px 12px" },
    sage: { background: C.sage, color: C.white },
  };
  return <button {...p} style={{ ...base, ...vars[v], ...style }}>{children}</button>;
}

/* ===== DASHBOARD ===== */
function Dash({ vendors, timeline, go }) {
  const tb = vendors.reduce((s, v) => s + v.total, 0);
  const tp = vendors.reduce((s, v) => s + v.paid, 0);
  const conf = vendors.filter(v => v.status === "confirmed").length;
  const pend = vendors.filter(v => v.status === "pending" || v.status === "contacted").length;
  const td = timeline.filter(t => t.done).length;
  const upcoming = vendors.filter(v => v.due && new Date(v.due) > new Date()).sort((a, b) => new Date(a.due) - new Date(b.due)).slice(0, 4);
  const cats = {};
  vendors.forEach(v => { if (!cats[v.cat]) cats[v.cat] = { t: 0, p: 0 }; cats[v.cat].t += v.total; cats[v.cat].p += v.paid; });

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 600, color: C.char, margin: 0 }}>Wedding dashboard</h2>
        <p style={{ fontSize: 14, color: C.warmLt, margin: "6px 0 0" }}>Everything at a glance for your big day</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 24 }}>
        {[
          { l: "Total budget", val: fmt(tb), sub: `${fmt(tb - tp)} remaining`, clr: C.warm, a: tp, b: tb },
          { l: "Amount paid", val: fmt(tp), sub: `${Math.round((tp / tb) * 100)}% of budget`, clr: C.sage, a: tp, b: tb },
          { l: "Vendors", val: `${conf}/${vendors.length}`, sub: `${conf} confirmed · ${pend} pending`, clr: C.rose, a: conf, b: vendors.length },
          { l: "Timeline", val: `${td}/${timeline.length}`, sub: `${timeline.length - td} items remaining`, clr: C.gold, a: td, b: timeline.length },
        ].map((s, i) => (
          <Card key={i} style={{ padding: "18px 20px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.warmLt, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 6 }}>{s.l}</div>
            <div style={{ fontSize: 26, fontWeight: 600, color: s.clr, fontFamily: "'Playfair Display',serif", lineHeight: 1.1 }}>{s.val}</div>
            <div style={{ fontSize: 12, color: C.warmLt, marginTop: 4 }}>{s.sub}</div>
            <div style={{ marginTop: 10 }}><Bar val={s.a} max={s.b} color={s.clr} /></div>
          </Card>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 600, color: C.char, margin: 0 }}>Upcoming deadlines</h4>
            <Btn v="ghost" onClick={() => go("vendors")} style={{ fontSize: 12 }}>View all →</Btn>
          </div>
          {upcoming.length === 0 ? <p style={{ fontSize: 13, color: C.warmLt }}>No upcoming deadlines</p> :
            upcoming.map(v => (
              <div key={v.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${C.bdr}` }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: C.char }}>{v.name}</div>
                  <div style={{ fontSize: 12, color: C.warmLt }}>{v.cat} · {fmt(v.total - v.paid)} due</div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.rose }}>{new Date(v.due).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</div>
              </div>
            ))}
        </Card>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 600, color: C.char, margin: 0 }}>Budget by category</h4>
            <Btn v="ghost" onClick={() => go("budget")} style={{ fontSize: 12 }}>Details →</Btn>
          </div>
          {Object.entries(cats).sort((a, b) => b[1].t - a[1].t).map(([cat, d]) => (
            <div key={cat} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span style={{ color: C.warm, fontWeight: 500 }}>{cat}</span>
                <span style={{ color: C.warmLt }}>{fmt(d.p)} / {fmt(d.t)}</span>
              </div>
              <Bar val={d.p} max={d.t} color={C.rose} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

/* ===== TIMELINE ===== */
function Timeline({ timeline, setTL }) {
  const [showAdd, setShowAdd] = useState(false);
  const [nw, setNw] = useState({ time: "", label: "", who: "", cat: "prep" });
  const add = () => { if (!nw.time || !nw.label) return; setTL(p => [...p, { ...nw, id: Date.now(), done: false }].sort((a, b) => a.time.localeCompare(b.time))); setNw({ time: "", label: "", who: "", cat: "prep" }); setShowAdd(false); };
  const tog = id => setTL(p => p.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const rm = id => setTL(p => p.filter(t => t.id !== id));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 600, color: C.char, margin: 0 }}>Timeline</h2>
          <p style={{ fontSize: 14, color: C.warmLt, margin: "6px 0 0" }}>Your wedding day, minute by minute</p>
        </div>
        <Btn onClick={() => setShowAdd(true)}>+ Add event</Btn>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {Object.entries(TCAT).map(([k, v]) => (
          <span key={k} style={{ display: "inline-flex", alignItems: "center", fontSize: 12, padding: "4px 12px", borderRadius: 20, background: v.bg, color: v.c, fontWeight: 500 }}>
            <Dot cat={k} />{k.charAt(0).toUpperCase() + k.slice(1)}
          </span>
        ))}
      </div>
      <div style={{ position: "relative", paddingLeft: 28 }}>
        <div style={{ position: "absolute", left: 11, top: 8, bottom: 8, width: 2, background: C.blush, borderRadius: 1 }} />
        {timeline.map(item => (
          <div key={item.id} style={{ position: "relative", marginBottom: 6 }}>
            <div style={{ position: "absolute", left: -22, top: 14, width: 12, height: 12, borderRadius: "50%", background: item.done ? C.sage : C.white, border: `2px solid ${item.done ? C.sage : C.rose}`, zIndex: 1 }} />
            <Card style={{ padding: "14px 18px", opacity: item.done ? 0.55 : 1, transition: "opacity 0.2s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
                  <div onClick={() => tog(item.id)} style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${item.done ? C.sage : C.bdr}`, background: item.done ? C.sage : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: C.white, fontSize: 12 }}>{item.done ? "✓" : ""}</div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: C.warm, fontVariantNumeric: "tabular-nums" }}>{fmtTime(item.time)}</span>
                      <Dot cat={item.cat} />
                      <span style={{ fontSize: 14, fontWeight: 500, color: C.char, textDecoration: item.done ? "line-through" : "none" }}>{item.label}</span>
                    </div>
                    {item.who && <div style={{ fontSize: 12, color: C.warmLt, marginTop: 3 }}>Assigned to {item.who}</div>}
                  </div>
                </div>
                <button onClick={() => rm(item.id)} style={{ background: "none", border: "none", color: C.warmLt, cursor: "pointer", fontSize: 16, padding: 4, opacity: 0.5, flexShrink: 0 }}>×</button>
              </div>
            </Card>
          </div>
        ))}
      </div>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add timeline event">
        <Inp label="Time" type="time" value={nw.time} onChange={e => setNw(p => ({ ...p, time: e.target.value }))} />
        <Inp label="Event" placeholder="What happens?" value={nw.label} onChange={e => setNw(p => ({ ...p, label: e.target.value }))} />
        <Inp label="Assigned to" placeholder="Vendor or person" value={nw.who} onChange={e => setNw(p => ({ ...p, who: e.target.value }))} />
        <Sel label="Category" value={nw.cat} onChange={e => setNw(p => ({ ...p, cat: e.target.value }))} opts={Object.keys(TCAT).map(k => ({ v: k, l: k.charAt(0).toUpperCase() + k.slice(1) }))} />
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <Btn onClick={add} style={{ flex: 1 }}>Add to timeline</Btn>
          <Btn v="secondary" onClick={() => setShowAdd(false)}>Cancel</Btn>
        </div>
      </Modal>
    </div>
  );
}

/* ===== VENDORS ===== */
function Vendors({ vendors, setV }) {
  const [showAdd, setShowAdd] = useState(false);
  const [sel, setSel] = useState(null);
  const [flt, setFlt] = useState("all");
  const empty = { name: "", cat: "Venue", contact: "", email: "", phone: "", status: "contacted", paid: 0, total: 0, notes: "", due: "" };
  const [form, setForm] = useState(empty);
  const filtered = flt === "all" ? vendors : vendors.filter(v => v.status === flt);

  const save = () => {
    if (!form.name) return;
    if (form.id) setV(p => p.map(v => v.id === form.id ? { ...form, paid: Number(form.paid), total: Number(form.total) } : v));
    else setV(p => [...p, { ...form, id: Date.now(), paid: Number(form.paid), total: Number(form.total) }]);
    setShowAdd(false); setSel(null); setForm(empty);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 600, color: C.char, margin: 0 }}>Vendors</h2>
          <p style={{ fontSize: 14, color: C.warmLt, margin: "6px 0 0" }}>{vendors.length} vendors · {vendors.filter(v => v.status === "confirmed").length} confirmed</p>
        </div>
        <Btn onClick={() => { setForm(empty); setShowAdd(true); }}>+ Add vendor</Btn>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {["all", "confirmed", "pending", "contacted", "cancelled"].map(s => (
          <button key={s} onClick={() => setFlt(s)} style={{
            padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer", border: "none",
            background: flt === s ? C.warm : C.blush, color: flt === s ? C.white : C.warm, textTransform: "capitalize",
          }}>{s === "all" ? `All (${vendors.length})` : `${s} (${vendors.filter(v => v.status === s).length})`}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
        {filtered.map(v => (
          <Card key={v.id} onClick={() => setSel(v)} style={{ cursor: "pointer" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: C.char }}>{v.name}</div>
                <div style={{ fontSize: 12, color: C.warmLt, marginTop: 2 }}>{v.cat}</div>
              </div>
              <Badge status={v.status} />
            </div>
            <div style={{ fontSize: 13, color: C.warm, marginBottom: 10 }}>{v.contact} {v.phone && `· ${v.phone}`}</div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
              <span style={{ color: C.warmLt }}>Paid</span>
              <span style={{ fontWeight: 600, color: C.warm }}>{fmt(v.paid)} / {fmt(v.total)}</span>
            </div>
            <Bar val={v.paid} max={v.total} color={v.paid >= v.total ? C.sage : C.rose} />
            {v.due && <div style={{ fontSize: 11, color: C.warmLt, marginTop: 8 }}>Next payment: {new Date(v.due).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div>}
          </Card>
        ))}
      </div>

      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.name || ""} w={520}>
        {sel && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}><Badge status={sel.status} /><span style={{ fontSize: 12, color: C.warmLt, padding: "4px 0" }}>{sel.cat}</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              {[{ l: "Contact", v: sel.contact }, { l: "Phone", v: sel.phone }, { l: "Email", v: sel.email }, { l: "Next payment", v: sel.due ? new Date(sel.due).toLocaleDateString() : "—" }].map((f, i) => (
                <div key={i}><div style={{ fontSize: 11, fontWeight: 600, color: C.warmLt, textTransform: "uppercase", letterSpacing: 0.5 }}>{f.l}</div><div style={{ fontSize: 14, color: C.char, marginTop: 2 }}>{f.v || "—"}</div></div>
              ))}
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}><span style={{ fontWeight: 600, color: C.warm }}>Payment progress</span><span style={{ color: C.warmLt }}>{fmt(sel.paid)} / {fmt(sel.total)}</span></div>
              <Bar val={sel.paid} max={sel.total} color={C.sage} h={8} />
              <div style={{ fontSize: 12, color: C.warmLt, marginTop: 4 }}>{fmt(sel.total - sel.paid)} remaining</div>
            </div>
            {sel.notes && <div style={{ background: C.cream, borderRadius: 10, padding: "12px 16px", marginBottom: 16 }}><div style={{ fontSize: 11, fontWeight: 600, color: C.warmLt, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>Notes</div><div style={{ fontSize: 13, color: C.warm, lineHeight: 1.6 }}>{sel.notes}</div></div>}
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={() => { setForm(sel); setShowAdd(true); setSel(null); }} style={{ flex: 1 }}>Edit vendor</Btn>
              <Btn v="danger" onClick={() => { setV(p => p.filter(x => x.id !== sel.id)); setSel(null); }}>Delete</Btn>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={showAdd} onClose={() => { setShowAdd(false); setForm(empty); }} title={form.id ? "Edit vendor" : "Add vendor"} w={520}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
          <div style={{ gridColumn: "1 / -1" }}><Inp label="Vendor name" placeholder="e.g., Rosewood Manor" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
          <Sel label="Category" value={form.cat} onChange={e => setForm(p => ({ ...p, cat: e.target.value }))} opts={VCATS.map(c => ({ v: c, l: c }))} />
          <Sel label="Status" value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} opts={Object.entries(STAT).map(([k, v]) => ({ v: k, l: v.l }))} />
          <Inp label="Contact person" placeholder="Full name" value={form.contact} onChange={e => setForm(p => ({ ...p, contact: e.target.value }))} />
          <Inp label="Phone" placeholder="(555) 000-0000" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
          <div style={{ gridColumn: "1 / -1" }}><Inp label="Email" type="email" placeholder="email@vendor.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} /></div>
          <Inp label="Total contract" type="number" placeholder="0" value={form.total} onChange={e => setForm(p => ({ ...p, total: e.target.value }))} />
          <Inp label="Amount paid" type="number" placeholder="0" value={form.paid} onChange={e => setForm(p => ({ ...p, paid: e.target.value }))} />
          <Inp label="Next payment date" type="date" value={form.due} onChange={e => setForm(p => ({ ...p, due: e.target.value }))} />
          <div />
          <div style={{ gridColumn: "1 / -1" }}><Inp label="Notes" placeholder="Details, requirements, reminders..." value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} /></div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <Btn onClick={save} style={{ flex: 1 }}>{form.id ? "Save changes" : "Add vendor"}</Btn>
          <Btn v="secondary" onClick={() => { setShowAdd(false); setForm(empty); }}>Cancel</Btn>
        </div>
      </Modal>
    </div>
  );
}

/* ===== BUDGET ===== */
function Budget({ vendors }) {
  const tb = vendors.reduce((s, v) => s + v.total, 0);
  const tp = vendors.reduce((s, v) => s + v.paid, 0);
  const cats = {};
  vendors.forEach(v => { if (!cats[v.cat]) cats[v.cat] = { vs: [], t: 0, p: 0 }; cats[v.cat].vs.push(v); cats[v.cat].t += v.total; cats[v.cat].p += v.paid; });
  const cc = ["#D4A59A", "#9CAF88", "#C6A96C", "#A48EC2", "#E8A87C", "#85B8CB", "#C2A0C7", "#8FC1A9", "#D4A5A5", "#B8C99D"];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 600, color: C.char, margin: 0 }}>Budget tracker</h2>
        <p style={{ fontSize: 14, color: C.warmLt, margin: "6px 0 0" }}>Track every dollar across all vendors</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 24 }}>
        {[
          { l: "Total budget", v: fmt(tb), bg: C.cream, clr: C.char },
          { l: "Paid so far", v: fmt(tp), bg: C.sageLt, clr: C.sageDk },
          { l: "Remaining", v: fmt(tb - tp), bg: C.blush, clr: C.roseDk },
        ].map((s, i) => (
          <Card key={i} style={{ padding: "18px 20px", background: s.bg }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: s.clr, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4, opacity: 0.7 }}>{s.l}</div>
            <div style={{ fontSize: 30, fontWeight: 600, color: s.clr, fontFamily: "'Playfair Display',serif" }}>{s.v}</div>
          </Card>
        ))}
      </div>
      <Card style={{ marginBottom: 24, padding: "18px 22px" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.warmLt, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Budget allocation</div>
        <div style={{ display: "flex", height: 28, borderRadius: 8, overflow: "hidden", marginBottom: 14 }}>
          {Object.entries(cats).sort((a, b) => b[1].t - a[1].t).map(([cat, d], i) => (
            <div key={cat} title={`${cat}: ${fmt(d.t)}`} style={{ width: `${(d.t / tb) * 100}%`, height: "100%", background: cc[i % cc.length], minWidth: d.t / tb > 0.03 ? 2 : 0 }} />
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px" }}>
          {Object.entries(cats).sort((a, b) => b[1].t - a[1].t).map(([cat, d], i) => (
            <span key={cat} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: C.warm }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: cc[i % cc.length], flexShrink: 0 }} />{cat} · {Math.round((d.t / tb) * 100)}%
            </span>
          ))}
        </div>
      </Card>
      {Object.entries(cats).sort((a, b) => b[1].t - a[1].t).map(([cat, d], ci) => (
        <Card key={cat} style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 12, height: 12, borderRadius: 4, background: cc[ci % cc.length] }} />
              <span style={{ fontSize: 16, fontWeight: 600, color: C.char }}>{cat}</span>
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.warm }}>{fmt(d.t)}</span>
          </div>
          {d.vs.map(v => (
            <div key={v.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: `1px solid ${C.bdr}` }}>
              <div><div style={{ fontSize: 14, color: C.char, fontWeight: 500 }}>{v.name}</div><div style={{ fontSize: 12, color: C.warmLt }}>{v.contact}</div></div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.warm }}>{fmt(v.paid)} / {fmt(v.total)}</div>
                <div style={{ width: 120, marginTop: 4 }}><Bar val={v.paid} max={v.total} color={v.paid >= v.total ? C.sage : cc[ci % cc.length]} /></div>
              </div>
            </div>
          ))}
        </Card>
      ))}
    </div>
  );
}

/* ===== DAY-OF ===== */
function DayOf({ timeline, setTL, vendors }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(i); }, []);
  const tog = id => setTL(p => p.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const done = timeline.filter(t => t.done).length;
  const total = timeline.length;
  const next = timeline.find(t => !t.done);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 600, color: C.char, margin: 0 }}>Day-of dashboard</h2>
        <p style={{ fontSize: 14, color: C.warmLt, margin: "6px 0 0" }}>
          {now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })} · {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
        </p>
      </div>
      <Card style={{ marginBottom: 20, background: C.cream, padding: "24px 28px", textAlign: "center" }}>
        <div style={{ fontSize: 48, fontWeight: 600, fontFamily: "'Playfair Display',serif", color: C.char, lineHeight: 1 }}>{done}/{total}</div>
        <div style={{ fontSize: 13, color: C.warmLt, marginTop: 6, marginBottom: 14 }}>events completed</div>
        <Bar val={done} max={total} color={C.sage} h={10} />
        {done === total && <div style={{ marginTop: 16, fontSize: 20, fontFamily: "'Playfair Display',serif", fontStyle: "italic", color: C.rose }}>Everything is done — congratulations!</div>}
      </Card>
      {next && (
        <Card style={{ marginBottom: 20, border: `2px solid ${C.sage}`, padding: "20px 24px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.sageDk, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8 }}>Up next</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 600, color: C.char, fontFamily: "'Playfair Display',serif" }}>{next.label}</div>
              <div style={{ fontSize: 14, color: C.warmLt, marginTop: 4 }}>{fmtTime(next.time)} · {next.who || "Unassigned"}</div>
            </div>
            <Btn v="sage" onClick={() => tog(next.id)}>Mark done ✓</Btn>
          </div>
        </Card>
      )}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.warmLt, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Quick contacts</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 8 }}>
          {vendors.filter(v => v.status === "confirmed").map(v => (
            <div key={v.id} style={{ background: C.cream, borderRadius: 10, padding: "10px 14px" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.char }}>{v.name}</div>
              <div style={{ fontSize: 11, color: C.warmLt, marginTop: 2 }}>{v.cat}</div>
              <div style={{ fontSize: 12, color: C.rose, fontWeight: 500, marginTop: 4 }}>{v.phone}</div>
            </div>
          ))}
        </div>
      </Card>
      <div style={{ fontSize: 12, fontWeight: 600, color: C.warmLt, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Full timeline checklist</div>
      {timeline.map(item => (
        <div key={item.id} onClick={() => tog(item.id)} style={{
          display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", marginBottom: 6,
          background: item.done ? C.sageLt : C.white, borderRadius: 12,
          border: `1px solid ${item.done ? C.sage : C.bdr}`, cursor: "pointer",
          opacity: item.done ? 0.65 : 1, transition: "all 0.15s",
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8, border: `2px solid ${item.done ? C.sage : C.bdr}`,
            background: item.done ? C.sage : "transparent", display: "flex", alignItems: "center",
            justifyContent: "center", color: C.white, fontSize: 14, fontWeight: 600, flexShrink: 0,
          }}>{item.done ? "✓" : ""}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.char, textDecoration: item.done ? "line-through" : "none" }}>{item.label}</div>
            <div style={{ fontSize: 12, color: C.warmLt, marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}><Dot cat={item.cat} />{item.who || "Unassigned"}</div>
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.warm, fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>{fmtTime(item.time)}</div>
        </div>
      ))}
    </div>
  );
}

/* ===== MAIN ===== */
export default function WedPlan() {
  const [pg, setPg] = useState("dash");
  const [vendors, setV] = useState(INIT_V);
  const [timeline, setTL] = useState(INIT_T);
  const [mobNav, setMobNav] = useState(false);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: C.cream, minHeight: "100vh" }}>
      <style>{`
        @import url('${FONTS_URL}');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${C.bdr}; border-radius: 3px; }
        @media (max-width: 700px) { .dn-mob { display: none !important; } .ds-mob { display: block !important; } }
        @media (min-width: 701px) { .ds-mob { display: none !important; } }
      `}</style>

      <div style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(251,248,244,0.92)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.bdr}`, padding: "0 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20, color: C.rose }}>❋</span>
            <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 600, color: C.char }}>WedPlan</span>
          </div>
          <div style={{ display: "flex", gap: 4 }} className="dn-mob">
            {NAV.map(n => (
              <button key={n.id} onClick={() => setPg(n.id)} style={{
                padding: "8px 16px", borderRadius: 10, border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: 500, background: pg === n.id ? C.warm : "transparent",
                color: pg === n.id ? C.white : C.warmLt, transition: "all 0.15s",
              }}><span style={{ marginRight: 6 }}>{n.icon}</span>{n.label}</button>
            ))}
          </div>
          <button onClick={() => setMobNav(!mobNav)} className="ds-mob" style={{ display: "none", background: "none", border: "none", fontSize: 22, color: C.warm, cursor: "pointer", padding: 4 }}>☰</button>
        </div>
        {mobNav && (
          <div className="ds-mob" style={{ padding: "8px 0 16px", display: "none", flexDirection: "column", gap: 4 }}>
            {NAV.map(n => (
              <button key={n.id} onClick={() => { setPg(n.id); setMobNav(false); }} style={{
                padding: "12px 16px", borderRadius: 10, border: "none", cursor: "pointer",
                fontSize: 14, fontWeight: 500, textAlign: "left",
                background: pg === n.id ? C.warm : "transparent", color: pg === n.id ? C.white : C.warm,
              }}><span style={{ marginRight: 8 }}>{n.icon}</span>{n.label}</button>
            ))}
          </div>
        )}
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "28px 24px 60px" }}>
        {pg === "dash" && <Dash vendors={vendors} timeline={timeline} go={setPg} />}
        {pg === "timeline" && <Timeline timeline={timeline} setTL={setTL} />}
        {pg === "vendors" && <Vendors vendors={vendors} setV={setV} />}
        {pg === "budget" && <Budget vendors={vendors} />}
        {pg === "dayof" && <DayOf timeline={timeline} setTL={setTL} vendors={vendors} />}
      </div>
    </div>
  );
}
