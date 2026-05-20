import { useState, useMemo, useRef } from "react";

// flagcdn.com codes (ISO 3166-1 alpha-2)
const ALL_TEAMS = [
  { code: "FWC", name: "Portada / Historia", flag: null, count: 19, group: "Introducción", page: "1" },
  { code: "MEX", name: "México", flag: "mx", count: 20, group: "Grupo A", page: "2" },
  { code: "RSA", name: "Sudáfrica", flag: "za", count: 20, group: "Grupo A", page: "4" },
  { code: "KOR", name: "Corea del Sur", flag: "kr", count: 20, group: "Grupo A", page: "6" },
  { code: "CZE", name: "Chequia", flag: "cz", count: 20, group: "Grupo A", page: "8" },
  { code: "CAN", name: "Canadá", flag: "ca", count: 20, group: "Grupo B", page: "16" },
  { code: "BIH", name: "Bosnia-Herzegovina", flag: "ba", count: 20, group: "Grupo B", page: "18" },
  { code: "QAT", name: "Qatar", flag: "qa", count: 20, group: "Grupo B", page: "20" },
  { code: "SUI", name: "Suiza", flag: "ch", count: 20, group: "Grupo B", page: "22" },
  { code: "BRA", name: "Brasil", flag: "br", count: 20, group: "Grupo C", page: "24" },
  { code: "MAR", name: "Marruecos", flag: "ma", count: 20, group: "Grupo C", page: "26" },
  { code: "HAI", name: "Haití", flag: "ht", count: 20, group: "Grupo C", page: "28" },
  { code: "SCO", name: "Escocia", flag: "gb-sct", count: 20, group: "Grupo C", page: "30" },
  { code: "USA", name: "Estados Unidos", flag: "us", count: 20, group: "Grupo D", page: "32" },
  { code: "PAR", name: "Paraguay", flag: "py", count: 20, group: "Grupo D", page: "34" },
  { code: "AUS", name: "Australia", flag: "au", count: 20, group: "Grupo D", page: "36" },
  { code: "TUR", name: "Türkiye", flag: "tr", count: 20, group: "Grupo D", page: "38" },
  { code: "GER", name: "Alemania", flag: "de", count: 20, group: "Grupo E", page: "40" },
  { code: "CUW", name: "Curaçao", flag: "cw", count: 20, group: "Grupo E", page: "42" },
  { code: "CIV", name: "Côte d'Ivoire", flag: "ci", count: 20, group: "Grupo E", page: "44" },
  { code: "ECU", name: "Ecuador", flag: "ec", count: 20, group: "Grupo E", page: "46" },
  { code: "NED", name: "Países Bajos", flag: "nl", count: 20, group: "Grupo F", page: "48" },
  { code: "JPN", name: "Japón", flag: "jp", count: 20, group: "Grupo F", page: "50" },
  { code: "SWE", name: "Suecia", flag: "se", count: 20, group: "Grupo F", page: "52" },
  { code: "TUN", name: "Túnez", flag: "tn", count: 20, group: "Grupo F", page: "54" },
  { code: "BEL", name: "Bélgica", flag: "be", count: 20, group: "Grupo G", page: "56" },
  { code: "EGY", name: "Egipto", flag: "eg", count: 20, group: "Grupo G", page: "58" },
  { code: "IRN", name: "IR Irán", flag: "ir", count: 20, group: "Grupo G", page: "60" },
  { code: "NZL", name: "Nueva Zelanda", flag: "nz", count: 20, group: "Grupo G", page: "62" },
  { code: "ESP", name: "España", flag: "es", count: 20, group: "Grupo H", page: "66" },
  { code: "CPV", name: "Cabo Verde", flag: "cv", count: 20, group: "Grupo H", page: "68" },
  { code: "KSA", name: "Arabia Saudita", flag: "sa", count: 20, group: "Grupo H", page: "70" },
  { code: "URU", name: "Uruguay", flag: "uy", count: 20, group: "Grupo H", page: "72" },
  { code: "FRA", name: "Francia", flag: "fr", count: 20, group: "Grupo I", page: "74" },
  { code: "SEN", name: "Senegal", flag: "sn", count: 20, group: "Grupo I", page: "76" },
  { code: "IRQ", name: "Irak", flag: "iq", count: 20, group: "Grupo I", page: "78" },
  { code: "NOR", name: "Noruega", flag: "no", count: 20, group: "Grupo I", page: "80" },
  { code: "ARG", name: "Argentina", flag: "ar", count: 20, group: "Grupo J", page: "82" },
  { code: "ALG", name: "Argelia", flag: "dz", count: 20, group: "Grupo J", page: "84" },
  { code: "AUT", name: "Austria", flag: "at", count: 20, group: "Grupo J", page: "86" },
  { code: "JOR", name: "Jordania", flag: "jo", count: 20, group: "Grupo J", page: "88" },
  { code: "POR", name: "Portugal", flag: "pt", count: 20, group: "Grupo K", page: "90" },
  { code: "COD", name: "Congo DR", flag: "cd", count: 20, group: "Grupo K", page: "92" },
  { code: "UZB", name: "Uzbekistán", flag: "uz", count: 20, group: "Grupo K", page: "94" },
  { code: "COL", name: "Colombia", flag: "co", count: 20, group: "Grupo K", page: "96" },
  { code: "ENG", name: "Inglaterra", flag: "gb-eng", count: 20, group: "Grupo L", page: "98" },
  { code: "CRO", name: "Croacia", flag: "hr", count: 20, group: "Grupo L", page: "100" },
  { code: "GHA", name: "Ghana", flag: "gh", count: 20, group: "Grupo L", page: "102" },
  { code: "PAN", name: "Panamá", flag: "pa", count: 20, group: "Grupo L", page: "104" },
];

function FlagImg({ code, size = 32 }) {
  if (!code) return <span style={{ fontSize: size * 0.7, lineHeight: 1 }}>🌍</span>;
  return (
    <img
      src={`https://flagcdn.com/${size * 2}x${Math.round(size * 1.33)}/xx/${code}.png`
        .replace("/xx/", "/")
      }
      srcSet={`https://flagcdn.com/w${size * 2}/${code}.png`}
      src={`https://flagcdn.com/w${size * 2}/${code}.png`}
      alt={code}
      style={{ width: size, height: "auto", borderRadius: 3, objectFit: "cover", display: "block", boxShadow: "0 1px 4px rgba(0,0,0,0.15)" }}
      onError={e => { e.target.style.display = "none"; }}
    />
  );
}

const FWC_LABELS = {
  1:"Emblema Oficial",2:"Emblema Oficial",3:"Mascotas",4:"Eslogan Oficial",5:"Balón Oficial",
  6:"Canadá (sede)",7:"México (sede)",8:"USA (sede)",
  9:"Italia 1934",10:"Uruguay 1950",11:"Alemania Occ. 1954",12:"Brasil 1962",
  13:"Alemania Occ. 1974",14:"Argentina 1986",15:"Brasil 1994",
  16:"Brasil 2002",17:"Italia 2006",18:"Alemania 2014",19:"Argentina 2022"
};

function getStickerLabel(code, num) {
  if (code === "FWC") return FWC_LABELS[num] || `FWC${num}`;
  if (num === 1) return "Escudo (foil)";
  if (num === 13) return "Foto grupal";
  return `Jugador ${num - 1}`;
}

const STORAGE_KEY = "p2026v5";

function DonutChart({ pct, got, total }) {
  const r = 54, circ = 2 * Math.PI * r;
  const filled = (pct / 100) * circ;
  return (
    <div style={{ position: "relative", width: 140, height: 140, flexShrink: 0 }}>
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={r} fill="none" stroke="#e8eaf0" strokeWidth="16" />
        <circle cx="70" cy="70" r={r} fill="none" stroke="url(#grad)" strokeWidth="16"
          strokeDasharray={`${filled} ${circ}`} strokeDashoffset={circ / 4} strokeLinecap="round"
          style={{ transition: "stroke-dasharray 0.8s ease" }} />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 26, fontWeight: 900, color: "#1a2340", lineHeight: 1 }}>{pct}%</span>
        <span style={{ fontSize: 11, color: "#888", fontFamily: "Barlow", marginTop: 2 }}>{got}/{total}</span>
      </div>
    </div>
  );
}

function TopTeamsChart({ teams, prog }) {
  const sorted = [...teams].filter(t => t.code !== "FWC")
    .map(t => ({ ...t, ...prog(t) })).filter(t => t.have > 0)
    .sort((a, b) => b.pct - a.pct).slice(0, 8);
  if (sorted.length === 0) return (
    <div style={{ textAlign: "center", color: "#bbb", fontSize: 13, padding: "16px 0", fontFamily: "Barlow" }}>
      ¡Empieza a marcar láminas para ver tu progreso aquí!
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
      {sorted.map((t, i) => (
        <div key={t.code}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <FlagImg code={t.flag} size={18} />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#334", fontFamily: "Barlow Condensed" }}>{i + 1}. {t.name}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 900, color: t.pct === 100 ? "#22c55e" : "#f59e0b" }}>{t.have}/{t.total}</span>
          </div>
          <div style={{ height: 7, background: "#e8eaf0", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", borderRadius: 4, width: `${t.pct}%`, background: t.pct === 100 ? "#22c55e" : "linear-gradient(90deg,#f59e0b,#f97316)", transition: "width 0.6s ease" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;900&family=Barlow:wght@400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #f4f6fb; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-thumb { background: #22c55e; border-radius: 3px; }
  .card { transition: transform 0.18s, box-shadow 0.18s; cursor: pointer; }
  .card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.10); }
  .stk { transition: all 0.15s; cursor: pointer; border: none; background: none; }
  .stk:hover { transform: scale(1.04); }
  .stk:active { transform: scale(0.97); }
  input:focus { outline: none; border-color: #22c55e !important; box-shadow: 0 0 0 3px rgba(34,197,94,0.15); }
  .modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 20px; }
  .modal { background: #fff; border-radius: 20px; padding: 24px; width: 100%; max-width: 440px; box-shadow: 0 20px 60px rgba(0,0,0,0.2); max-height: 90vh; overflow-y: auto; }
  .btn-green { background: linear-gradient(135deg,#22c55e,#16a34a); border: none; color: #fff; font-family: 'Barlow Condensed'; font-weight: 900; font-size: 15px; padding: 12px 20px; border-radius: 10px; cursor: pointer; transition: opacity 0.15s; width: 100%; }
  .btn-green:hover { opacity: 0.9; }
  .btn-outline { background: #fff; border: 2px solid #e2e8f0; color: #64748b; font-family: 'Barlow Condensed'; font-weight: 700; font-size: 14px; padding: 10px 20px; border-radius: 10px; cursor: pointer; width: 100%; margin-top: 10px; transition: all 0.15s; }
  .btn-outline:hover { border-color: #22c55e; color: #16a34a; }
  .tab-btn { padding: 7px 14px; border-radius: 20px; font-family: 'Barlow Condensed'; font-weight: 700; font-size: 13px; cursor: pointer; border: none; transition: all 0.15s; }
  .tab-active { background: #22c55e; color: #fff; }
  .tab-inactive { background: #f1f5f9; color: #94a3b8; }
`;

export default function App() {
  const fileInputRef = useRef(null);
  const [collected, setCollected] = useState(() => {
    try { const s = localStorage.getItem(STORAGE_KEY); return s ? new Set(JSON.parse(s)) : new Set(); } catch { return new Set(); }
  });
  const [duplicates, setDuplicates] = useState(() => {
    try { const s = localStorage.getItem(STORAGE_KEY + "_dup"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  });
  const [page, setPage] = useState("home");
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareTeam, setShareTeam] = useState(null);
  const [importFeedback, setImportFeedback] = useState("");
  const [saveFeedback, setSaveFeedback] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);

  const saveCollected = (ns) => { setCollected(ns); try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...ns])); } catch {} };
  const saveDuplicates = (nd) => { setDuplicates(nd); try { localStorage.setItem(STORAGE_KEY + "_dup", JSON.stringify(nd)); } catch {} };

  const toggle = (key) => {
    const n = new Set(collected);
    if (n.has(key)) { n.delete(key); const nd = { ...duplicates }; delete nd[key]; saveDuplicates(nd); }
    else n.add(key);
    saveCollected(n);
  };
  const addDuplicate = (key) => saveDuplicates({ ...duplicates, [key]: (duplicates[key] || 0) + 1 });
  const removeDuplicate = (key) => {
    const cur = duplicates[key] || 0;
    if (cur <= 1) { const nd = { ...duplicates }; delete nd[key]; saveDuplicates(nd); }
    else saveDuplicates({ ...duplicates, [key]: cur - 1 });
  };
  const toggleAll = (team) => {
    const keys = Array.from({ length: team.count }, (_, i) => `${team.code}${i + 1}`);
    const allHave = keys.every(k => collected.has(k));
    const n = new Set(collected);
    keys.forEach(k => allHave ? n.delete(k) : n.add(k));
    saveCollected(n);
  };
  const prog = (team) => {
    const have = Array.from({ length: team.count }, (_, i) => `${team.code}${i + 1}`).filter(k => collected.has(k)).length;
    return { have, total: team.count, pct: Math.round((have / team.count) * 100) };
  };
  const total = ALL_TEAMS.reduce((s, t) => s + t.count, 0);
  const got = ALL_TEAMS.reduce((s, t) => s + prog(t).have, 0);
  const globalPct = Math.round((got / total) * 100);
  const totalDups = Object.values(duplicates).reduce((s, v) => s + v, 0);

  const goToTeam = (code) => { setSelectedTeam(code); setFilter("all"); setPage("team"); window.scrollTo(0, 0); };
  const goHome = () => { setPage("home"); setSelectedTeam(null); window.scrollTo(0, 0); };

  const handleDownload = () => {
    const data = JSON.stringify({ collected: [...collected].sort(), duplicates });
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "album-mundial-2026.json"; a.click();
    URL.revokeObjectURL(url);
    setSaveFeedback("✓ Guardado en Descargas");
    setTimeout(() => setSaveFeedback(""), 3000);
  };
  const handleUpload = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.collected) { saveCollected(new Set(data.collected)); saveDuplicates(data.duplicates || {}); }
        else if (Array.isArray(data)) saveCollected(new Set(data));
        else throw new Error();
        setImportFeedback("✓ ¡Cargado con éxito!");
        setTimeout(() => { setImportFeedback(""); setShowSaveModal(false); }, 2000);
      } catch { setImportFeedback("❌ Archivo inválido."); }
    };
    reader.readAsText(file); e.target.value = "";
  };

  const getShareText = (team) => {
    const repeated = Array.from({ length: team.count }, (_, i) => { const key = `${team.code}${i + 1}`; const cnt = duplicates[key] || 0; return cnt > 0 ? `${key} (x${cnt})` : null; }).filter(Boolean);
    const missing = Array.from({ length: team.count }, (_, i) => { const key = `${team.code}${i + 1}`; return !collected.has(key) ? key : null; }).filter(Boolean);
    let text = `🏆 Álbum Mundial 2026\n📋 ${team.name}\n\n`;
    if (repeated.length > 0) text += `🔁 Repetidas (${repeated.length}):\n${repeated.join(", ")}\n\n`;
    if (missing.length > 0) text += `❌ Me faltan (${missing.length}):\n${missing.join(", ")}`;
    return text;
  };

  const filteredTeams = useMemo(() => ALL_TEAMS.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.group.toLowerCase().includes(search.toLowerCase()) ||
    t.code.toLowerCase().includes(search.toLowerCase())
  ), [search]);

  const groups = useMemo(() => {
    const g = {};
    filteredTeams.forEach(t => { if (!g[t.group]) g[t.group] = []; g[t.group].push(t); });
    return g;
  }, [filteredTeams]);

  const SaveModal = () => (
    <div className="modal-bg" onClick={e => { if (e.target === e.currentTarget) setShowSaveModal(false); }}>
      <div className="modal">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: "#1a2340", fontFamily: "Barlow Condensed" }}>💾 Guardar / Cargar</div>
          <button onClick={() => setShowSaveModal(false)} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "#aaa" }}>✕</button>
        </div>
        <div style={{ background: "#f0fdf4", borderRadius: 10, padding: 12, marginBottom: 14, border: "1px solid #bbf7d0" }}>
          <div style={{ fontSize: 13, color: "#166534", fontFamily: "Barlow", fontWeight: 600 }}>✓ En este dispositivo se guarda automáticamente</div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", fontFamily: "Barlow Condensed", letterSpacing: 1, marginBottom: 10 }}>PASAR A OTRO DISPOSITIVO</div>
        <button className="btn-green" onClick={handleDownload}>📥 Descargar mi progreso (.json)</button>
        {saveFeedback && <div style={{ marginTop: 8, fontSize: 13, color: "#22c55e", fontFamily: "Barlow", fontWeight: 600, textAlign: "center" }}>{saveFeedback}</div>}
        <button className="btn-outline" onClick={() => fileInputRef.current.click()}>📤 Cargar desde archivo</button>
        <input ref={fileInputRef} type="file" accept=".json" onChange={handleUpload} style={{ display: "none" }} />
        {importFeedback && <div style={{ marginTop: 10, fontSize: 13, fontFamily: "Barlow", fontWeight: 600, textAlign: "center", color: importFeedback.includes("✓") ? "#22c55e" : "#ef4444" }}>{importFeedback}</div>}
      </div>
    </div>
  );

  const ShareModal = () => {
    const team = shareTeam; if (!team) return null;
    const text = getShareText(team);
    return (
      <div className="modal-bg" onClick={e => { if (e.target === e.currentTarget) setShowShareModal(false); }}>
        <div className="modal">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <FlagImg code={team.flag} size={28} />
              <div style={{ fontSize: 18, fontWeight: 900, color: "#1a2340", fontFamily: "Barlow Condensed" }}>{team.name}</div>
            </div>
            <button onClick={() => setShowShareModal(false)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#aaa" }}>✕</button>
          </div>
          <textarea readOnly value={text} onClick={e => e.target.select()}
            style={{ width: "100%", height: 180, border: "2px solid #e2e8f0", borderRadius: 10, padding: 12, fontFamily: "Barlow", fontSize: 13, color: "#334", resize: "none", background: "#f8fafc", lineHeight: 1.6 }} />
          <button className="btn-green" style={{ marginTop: 12 }} onClick={() => { navigator.clipboard.writeText(text).then(() => { setCopyFeedback(true); setTimeout(() => setCopyFeedback(false), 2000); }); }}>
            {copyFeedback ? "✓ ¡Copiado!" : "📋 Copiar para WhatsApp"}
          </button>
          <button className="btn-outline" onClick={() => setShowShareModal(false)}>Cerrar</button>
        </div>
      </div>
    );
  };

  // ── Team Detail View ──
  if (page === "team" && selectedTeam) {
    const team = ALL_TEAMS.find(t => t.code === selectedTeam);
    const p = prog(team);
    const stickers = Array.from({ length: team.count }, (_, i) => {
      const num = i + 1, key = `${team.code}${num}`;
      const have = collected.has(key), dups = duplicates[key] || 0;
      const foil = num === 1 || (team.code === "FWC" && num <= 8);
      if (filter === "have" && !have) return null;
      if (filter === "missing" && have) return null;
      if (filter === "repeated" && dups === 0) return null;
      return { num, key, have, dups, label: getStickerLabel(team.code, num), foil };
    }).filter(Boolean);
    const teamDups = Array.from({ length: team.count }, (_, i) => duplicates[`${team.code}${i + 1}`] || 0).reduce((s, v) => s + v, 0);

    return (
      <div style={{ minHeight: "100vh", background: "#f4f6fb", fontFamily: "'Barlow Condensed', sans-serif" }}>
        <style>{CSS}</style>
        {showShareModal && <ShareModal />}
        {showSaveModal && <SaveModal />}

        <div style={{ position: "sticky", top: 0, zIndex: 10, background: "#fff", borderBottom: "3px solid #22c55e", padding: "12px 14px", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
          <button onClick={goHome} style={{ background: "#22c55e", border: "none", color: "#fff", fontFamily: "'Barlow Condensed'", fontWeight: 900, fontSize: 14, padding: "8px 12px", borderRadius: 8, cursor: "pointer", flexShrink: 0 }}>← VOLVER</button>
          <FlagImg code={team.flag} size={28} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "clamp(14px,4vw,20px)", fontWeight: 900, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#1a2340" }}>{team.name}</div>
            <div style={{ fontSize: 11, color: "#22c55e", fontWeight: 700 }}>{team.group} · Pág. {team.page} · {p.have}/{p.total} ({p.pct}%){teamDups > 0 ? ` · 🔁${teamDups}` : ""}</div>
          </div>
          <button onClick={() => { setShareTeam(team); setShowShareModal(true); }} style={{ background: "#f0fdf4", border: "2px solid #bbf7d0", color: "#16a34a", fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 12, padding: "7px 10px", borderRadius: 8, cursor: "pointer", flexShrink: 0 }}>📤</button>
          <button onClick={() => setShowSaveModal(true)} style={{ background: "#f8fafc", border: "2px solid #e2e8f0", color: "#64748b", fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 12, padding: "7px 10px", borderRadius: 8, cursor: "pointer", flexShrink: 0 }}>💾</button>
          <button onClick={() => toggleAll(team)} style={{ background: p.have === p.total ? "#f0fdf4" : "#f8fafc", border: `2px solid ${p.have === p.total ? "#22c55e" : "#e2e8f0"}`, color: p.have === p.total ? "#16a34a" : "#64748b", fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 12, padding: "7px 10px", borderRadius: 8, cursor: "pointer", flexShrink: 0 }}>
            {p.have === p.total ? "✓" : "TODO"}
          </button>
        </div>

        <div style={{ height: 6, background: "#e2e8f0" }}>
          <div style={{ height: "100%", width: `${p.pct}%`, background: "linear-gradient(90deg,#22c55e,#16a34a)", transition: "width 0.4s" }} />
        </div>

        <div style={{ padding: "10px 14px", background: "#fff", display: "flex", gap: 8, borderBottom: "1px solid #f1f5f9", flexWrap: "wrap" }}>
          {[["all", "Todas"], ["have", "✓ Tengo"], ["missing", "✗ Faltan"], ["repeated", "🔁 Repetidas"]].map(([v, l]) => (
            <button key={v} onClick={() => setFilter(v)} className={`tab-btn ${filter === v ? "tab-active" : "tab-inactive"}`}>{l}</button>
          ))}
        </div>

        <div style={{ padding: 14, display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 8 }}>
          {stickers.map(({ key, have, dups, label, foil }) => (
            <div key={key} style={{ borderRadius: 12, overflow: "hidden", border: `2px solid ${have ? (foil ? "#f59e0b" : "#22c55e") : "#e2e8f0"}`, background: have ? (foil ? "#fffbeb" : "#f0fdf4") : "#fff", boxShadow: have ? "0 2px 8px rgba(34,197,94,0.12)" : "0 1px 4px rgba(0,0,0,0.04)" }}>
              <button onClick={() => toggle(key)} className="stk" style={{ width: "100%", padding: "10px 8px", textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 900, color: have ? (foil ? "#d97706" : "#16a34a") : "#cbd5e1", letterSpacing: 1 }}>{key}</div>
                <div style={{ fontSize: 10, marginTop: 4, lineHeight: 1.3, color: have ? "#64748b" : "#94a3b8", fontFamily: "Barlow" }}>{label}</div>
                {have && <div style={{ marginTop: 4, fontSize: 14 }}>{foil ? "⭐" : "✓"}</div>}
              </button>
              {have && (
                <div style={{ borderTop: `1px solid ${foil ? "#fde68a" : "#bbf7d0"}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "5px 6px", background: foil ? "#fefce8" : "#f0fdf4" }}>
                  <button onClick={() => removeDuplicate(key)} style={{ width: 22, height: 22, borderRadius: "50%", border: "none", background: "#e2e8f0", color: "#64748b", fontWeight: 900, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                  <span style={{ fontSize: 12, fontWeight: 700, color: dups > 0 ? "#f97316" : "#94a3b8", minWidth: 28, textAlign: "center", fontFamily: "Barlow Condensed" }}>{dups > 0 ? `+${dups}` : "0"}</span>
                  <button onClick={() => addDuplicate(key)} style={{ width: 22, height: 22, borderRadius: "50%", border: "none", background: "#22c55e", color: "#fff", fontWeight: 900, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                </div>
              )}
            </div>
          ))}
          {stickers.length === 0 && (
            <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "48px 20px", color: "#94a3b8", fontSize: 15 }}>
              {filter === "have" ? "No tienes ninguna lámina aún." : filter === "repeated" ? "No tienes repetidas aquí." : "¡Equipo completo! 🎉"}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Main View ──
  return (
    <div style={{ minHeight: "100vh", background: "#f4f6fb", fontFamily: "'Barlow Condensed', sans-serif" }}>
      <style>{CSS}</style>
      {showSaveModal && <SaveModal />}

      <div style={{ background: "linear-gradient(135deg,#16a34a 0%,#22c55e 60%,#4ade80 100%)", padding: "28px 18px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%,rgba(255,255,255,0.12) 0%,transparent 50%),radial-gradient(circle at 80% 50%,rgba(255,255,255,0.12) 0%,transparent 50%)" }} />
        <div style={{ position: "relative", textAlign: "center" }}>
          <div style={{ fontSize: 10, letterSpacing: 5, color: "rgba(255,255,255,0.8)", fontWeight: 700, marginBottom: 4 }}>ÁLBUM OFICIAL PANINI</div>
          <div style={{ fontSize: "clamp(22px,6vw,36px)", fontWeight: 900, letterSpacing: 2, color: "#fff", lineHeight: 1.1, textShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>🏆 FIFA WORLD CUP 2026™</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 6, fontFamily: "Barlow", letterSpacing: 1 }}>EE.UU · CANADÁ · MÉXICO · 11 JUN – 19 JUL</div>
        </div>
      </div>

      <div style={{ margin: "0 14px", marginTop: -20, background: "#fff", borderRadius: 20, padding: "20px 18px", boxShadow: "0 8px 32px rgba(0,0,0,0.10)", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}>
          <DonutChart pct={globalPct} got={got} total={total} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "#94a3b8", fontFamily: "Barlow", fontWeight: 600, marginBottom: 6, letterSpacing: 1 }}>MI ÁLBUM</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[["✅ Tengo", got + " láminas", "#22c55e"], ["❌ Faltan", (total - got) + " láminas", "#ef4444"], ["🔁 Repetidas", totalDups + " láminas", "#f97316"]].map(([l, v, c]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}>
                  <span style={{ color: "#64748b" }}>{l}</span>
                  <span style={{ color: c }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {got > 0 && (
          <>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#94a3b8", fontWeight: 700, marginBottom: 10 }}>🏅 TOP EQUIPOS CON MÁS AVANCE</div>
            <TopTeamsChart teams={ALL_TEAMS} prog={prog} />
          </>
        )}

        <button className="btn-green" onClick={() => setShowSaveModal(true)} style={{ marginTop: 16, fontSize: 14, padding: "10px 20px" }}>
          💾 Guardar / Cargar progreso
        </button>
      </div>

      <div style={{ padding: "14px 14px 8px" }}>
        <input type="text" placeholder="🔍 Buscar selección, grupo o código..." value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width: "100%", padding: "11px 16px", background: "#fff", border: "2px solid #e2e8f0", borderRadius: 12, color: "#1a2340", fontFamily: "'Barlow Condensed'", fontSize: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }} />
      </div>

      <div style={{ padding: "8px 14px 24px" }}>
        {Object.entries(groups).map(([group, teams]) => (
          <div key={group} style={{ marginBottom: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{ width: 3, height: 18, background: "#22c55e", borderRadius: 2, flexShrink: 0 }} />
              <span style={{ fontSize: 11, letterSpacing: 3, color: "#22c55e", fontWeight: 700 }}>{group.toUpperCase()}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: 10 }}>
              {teams.map(team => {
                const p = prog(team);
                const complete = p.have === p.total, started = p.have > 0;
                const teamDups = Array.from({ length: team.count }, (_, i) => duplicates[`${team.code}${i + 1}`] || 0).reduce((s, v) => s + v, 0);
                return (
                  <div key={team.code} className="card" onClick={() => goToTeam(team.code)}
                    style={{ padding: 14, borderRadius: 14, border: `2px solid ${complete ? "#22c55e" : started ? "#bfdbfe" : "#e2e8f0"}`, background: complete ? "#f0fdf4" : "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <FlagImg code={team.flag} size={24} />
                      <div style={{ fontSize: "clamp(12px,3.5vw,14px)", fontWeight: 900, lineHeight: 1.2, color: complete ? "#16a34a" : "#1a2340", flex: 1 }}>{team.name}</div>
                      <div style={{ fontSize: 10, color: "#94a3b8", background: "#f8fafc", padding: "2px 5px", borderRadius: 4, flexShrink: 0, fontFamily: "Barlow", fontWeight: 600 }}>p.{team.page}</div>
                    </div>
                    <div style={{ height: 5, background: "#e2e8f0", borderRadius: 3, overflow: "hidden", marginBottom: 5 }}>
                      <div style={{ height: "100%", width: `${p.pct}%`, background: complete ? "#22c55e" : "linear-gradient(90deg,#f59e0b,#f97316)", borderRadius: 3, transition: "width 0.4s" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12, color: "#94a3b8", fontFamily: "Barlow" }}>{p.have}/{p.total}</span>
                      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                        {teamDups > 0 && <span style={{ fontSize: 11, color: "#f97316", fontWeight: 700 }}>🔁{teamDups}</span>}
                        <span style={{ fontSize: 12, fontWeight: 900, color: complete ? "#22c55e" : "#f59e0b" }}>{complete ? "✓ LISTO" : `${p.pct}%`}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: "0 16px 24px", textAlign: "center" }}>
        <button onClick={() => { if (window.confirm("¿Resetear todo tu progreso?")) { saveCollected(new Set()); saveDuplicates({}); } }}
          style={{ background: "transparent", border: "1px solid #fecaca", color: "#ef4444", fontFamily: "'Barlow Condensed'", fontSize: 13, padding: "8px 20px", borderRadius: 8, cursor: "pointer" }}>
          Resetear progreso
        </button>
        <div style={{ fontSize: 11, color: "#cbd5e1", marginTop: 8, fontFamily: "Barlow" }}>Tu progreso se guarda automáticamente en este dispositivo</div>
      </div>
    </div>
  );
}
