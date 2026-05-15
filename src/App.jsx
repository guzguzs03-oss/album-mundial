import { useState, useMemo, useRef } from "react";

const ALL_TEAMS = [
  { code: "FWC", name: "🌍 Portada / Historia", count: 19, group: "Introducción", page: "1" },
  { code: "MEX", name: "🇲🇽 México", count: 20, group: "Grupo A", page: "2" },
  { code: "RSA", name: "🇿🇦 Sudáfrica", count: 20, group: "Grupo A", page: "4" },
  { code: "KOR", name: "🇰🇷 Corea del Sur", count: 20, group: "Grupo A", page: "6" },
  { code: "CZE", name: "🇨🇿 Chequia", count: 20, group: "Grupo A", page: "8" },
  { code: "CAN", name: "🇨🇦 Canadá", count: 20, group: "Grupo B", page: "16" },
  { code: "BIH", name: "🇧🇦 Bosnia-Herzegovina", count: 20, group: "Grupo B", page: "18" },
  { code: "QAT", name: "🇶🇦 Qatar", count: 20, group: "Grupo B", page: "20" },
  { code: "SUI", name: "🇨🇭 Suiza", count: 20, group: "Grupo B", page: "22" },
  { code: "BRA", name: "🇧🇷 Brasil", count: 20, group: "Grupo C", page: "24" },
  { code: "MAR", name: "🇲🇦 Marruecos", count: 20, group: "Grupo C", page: "26" },
  { code: "HAI", name: "🇭🇹 Haití", count: 20, group: "Grupo C", page: "28" },
  { code: "SCO", name: "⬛ Escocia", count: 20, group: "Grupo C", page: "30" },
  { code: "USA", name: "🇺🇸 Estados Unidos", count: 20, group: "Grupo D", page: "32" },
  { code: "PAR", name: "🇵🇾 Paraguay", count: 20, group: "Grupo D", page: "34" },
  { code: "AUS", name: "🇦🇺 Australia", count: 20, group: "Grupo D", page: "36" },
  { code: "TUR", name: "🇹🇷 Türkiye", count: 20, group: "Grupo D", page: "38" },
  { code: "GER", name: "🇩🇪 Alemania", count: 20, group: "Grupo E", page: "40" },
  { code: "CUW", name: "🇨🇼 Curaçao", count: 20, group: "Grupo E", page: "42" },
  { code: "CIV", name: "🇨🇮 Côte d'Ivoire", count: 20, group: "Grupo E", page: "44" },
  { code: "ECU", name: "🇪🇨 Ecuador", count: 20, group: "Grupo E", page: "46" },
  { code: "NED", name: "🇳🇱 Países Bajos", count: 20, group: "Grupo F", page: "48" },
  { code: "JPN", name: "🇯🇵 Japón", count: 20, group: "Grupo F", page: "50" },
  { code: "SWE", name: "🇸🇪 Suecia", count: 20, group: "Grupo F", page: "52" },
  { code: "TUN", name: "🇹🇳 Túnez", count: 20, group: "Grupo F", page: "54" },
  { code: "BEL", name: "🇧🇪 Bélgica", count: 20, group: "Grupo G", page: "56" },
  { code: "EGY", name: "🇪🇬 Egipto", count: 20, group: "Grupo G", page: "58" },
  { code: "IRN", name: "🇮🇷 IR Irán", count: 20, group: "Grupo G", page: "60" },
  { code: "NZL", name: "🇳🇿 Nueva Zelanda", count: 20, group: "Grupo G", page: "62" },
  { code: "ESP", name: "🇪🇸 España", count: 20, group: "Grupo H", page: "66" },
  { code: "CPV", name: "🇨🇻 Cabo Verde", count: 20, group: "Grupo H", page: "68" },
  { code: "KSA", name: "🇸🇦 Arabia Saudita", count: 20, group: "Grupo H", page: "70" },
  { code: "URU", name: "🇺🇾 Uruguay", count: 20, group: "Grupo H", page: "72" },
  { code: "FRA", name: "🇫🇷 Francia", count: 20, group: "Grupo I", page: "74" },
  { code: "SEN", name: "🇸🇳 Senegal", count: 20, group: "Grupo I", page: "76" },
  { code: "IRQ", name: "🇮🇶 Irak", count: 20, group: "Grupo I", page: "78" },
  { code: "NOR", name: "🇳🇴 Noruega", count: 20, group: "Grupo I", page: "80" },
  { code: "ARG", name: "🇦🇷 Argentina", count: 20, group: "Grupo J", page: "82" },
  { code: "ALG", name: "🇩🇿 Argelia", count: 20, group: "Grupo J", page: "84" },
  { code: "AUT", name: "🇦🇹 Austria", count: 20, group: "Grupo J", page: "86" },
  { code: "JOR", name: "🇯🇴 Jordania", count: 20, group: "Grupo J", page: "88" },
  { code: "POR", name: "🇵🇹 Portugal", count: 20, group: "Grupo K", page: "90" },
  { code: "COD", name: "🇨🇩 Congo DR", count: 20, group: "Grupo K", page: "92" },
  { code: "UZB", name: "🇺🇿 Uzbekistán", count: 20, group: "Grupo K", page: "94" },
  { code: "COL", name: "🇨🇴 Colombia", count: 20, group: "Grupo K", page: "96" },
  { code: "ENG", name: "🏴 Inglaterra", count: 20, group: "Grupo L", page: "98" },
  { code: "CRO", name: "🇭🇷 Croacia", count: 20, group: "Grupo L", page: "100" },
  { code: "GHA", name: "🇬🇭 Ghana", count: 20, group: "Grupo L", page: "102" },
  { code: "PAN", name: "🇵🇦 Panamá", count: 20, group: "Grupo L", page: "104" },
];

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

const STORAGE_KEY = "p2026v4";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;900&family=Barlow:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080e1c; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-thumb { background: #e8c43a; border-radius: 3px; }
  .card { transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s; cursor: pointer; }
  .card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(232,196,58,0.18); border-color: #e8c43a !important; }
  .stk { transition: all 0.15s; cursor: pointer; border: none; }
  .stk:hover { transform: scale(1.06); }
  .stk:active { transform: scale(0.96); }
  input:focus { outline: none; border-color: #e8c43a !important; }
  .modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 20px; }
  .modal { background: #0f1828; border: 2px solid #e8c43a; border-radius: 16px; padding: 24px; width: 100%; max-width: 420px; }
  .btn-gold { background: #e8c43a; border: none; color: #080e1c; font-family: 'Barlow Condensed'; font-weight: 900; font-size: 15px; padding: 10px 20px; border-radius: 8px; cursor: pointer; letter-spacing: 1px; transition: opacity 0.15s; width: 100%; }
  .btn-gold:hover { opacity: 0.85; }
  .btn-secondary { background: #1a2a50; border: 2px solid #2a3d70; color: #8899cc; font-family: 'Barlow Condensed'; font-weight: 700; font-size: 14px; padding: 10px 20px; border-radius: 8px; cursor: pointer; width: 100%; margin-top: 10px; }
  .btn-secondary:hover { border-color: #e8c43a; color: #e8c43a; }
`;

export default function App() {
  const fileInputRef = useRef(null);

  const [collected, setCollected] = useState(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      return s ? new Set(JSON.parse(s)) : new Set();
    } catch { return new Set(); }
  });

  // Navigation using state instead of router — fixes blank page on browser back
  const [page, setPage] = useState("home"); // "home" | "team"
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [importFeedback, setImportFeedback] = useState("");
  const [saveFeedback, setSaveFeedback] = useState("");

  const save = (ns) => {
    setCollected(ns);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...ns])); } catch {}
  };

  const goToTeam = (code) => {
    setSelectedTeam(code);
    setFilter("all");
    setPage("team");
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setPage("home");
    setSelectedTeam(null);
    window.scrollTo(0, 0);
  };

  const toggle = (key) => {
    const n = new Set(collected);
    n.has(key) ? n.delete(key) : n.add(key);
    save(n);
  };

  const toggleAll = (team) => {
    const keys = Array.from({length: team.count}, (_, i) => `${team.code}${i+1}`);
    const allHave = keys.every(k => collected.has(k));
    const n = new Set(collected);
    keys.forEach(k => allHave ? n.delete(k) : n.add(k));
    save(n);
  };

  const prog = (team) => {
    const have = Array.from({length: team.count}, (_, i) => `${team.code}${i+1}`)
      .filter(k => collected.has(k)).length;
    return { have, total: team.count, pct: Math.round((have / team.count) * 100) };
  };

  const total = ALL_TEAMS.reduce((s, t) => s + t.count, 0);
  const got = ALL_TEAMS.reduce((s, t) => s + prog(t).have, 0);
  const globalPct = Math.round((got / total) * 100);

  // Save: download as .json file
  const handleDownload = () => {
    const data = JSON.stringify([...collected].sort());
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "album-mundial-2026.json";
    a.click();
    URL.revokeObjectURL(url);
    setSaveFeedback("✓ Archivo guardado en Descargas");
    setTimeout(() => setSaveFeedback(""), 3000);
  };

  // Load: upload .json file
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!Array.isArray(data)) throw new Error();
        save(new Set(data));
        setImportFeedback("✓ Progreso cargado con éxito");
        setTimeout(() => { setImportFeedback(""); setShowSaveModal(false); }, 2000);
      } catch {
        setImportFeedback("❌ Archivo inválido. Usa el archivo .json descargado.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const filteredTeams = useMemo(() =>
    ALL_TEAMS.filter(t =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.group.toLowerCase().includes(search.toLowerCase()) ||
      t.code.toLowerCase().includes(search.toLowerCase())
    ), [search]);

  const groups = useMemo(() => {
    const g = {};
    filteredTeams.forEach(t => { if (!g[t.group]) g[t.group] = []; g[t.group].push(t); });
    return g;
  }, [filteredTeams]);

  // ── Save Modal ──
  const SaveModal = () => (
    <div className="modal-bg" onClick={e => { if (e.target === e.currentTarget) setShowSaveModal(false); }}>
      <div className="modal">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}>
          <div style={{fontSize:"20px",fontWeight:900,color:"#f0f0f0",fontFamily:"'Barlow Condensed'",letterSpacing:"1px"}}>
            💾 GUARDAR / CARGAR
          </div>
          <button onClick={()=>setShowSaveModal(false)}
            style={{background:"none",border:"none",color:"#556",fontSize:"24px",cursor:"pointer",lineHeight:1}}>✕</button>
        </div>

        <div style={{background:"#0a1020",borderRadius:"10px",padding:"14px",marginBottom:"12px",border:"1px solid #1a2d5c"}}>
          <div style={{fontSize:"13px",color:"#8899bb",fontFamily:"'Barlow'",marginBottom:"4px"}}>📱 En este dispositivo</div>
          <div style={{fontSize:"12px",color:"#4a6a4a",fontFamily:"'Barlow'"}}>
            ✓ Tu progreso se guarda automáticamente. No necesitas hacer nada.
          </div>
        </div>

        <div style={{fontSize:"13px",fontWeight:700,color:"#e8c43a",fontFamily:"'Barlow Condensed'",letterSpacing:"1px",marginBottom:"10px"}}>
          📲 PASAR A OTRO CELULAR O PC
        </div>

        <button className="btn-gold" onClick={handleDownload}>
          📥 Descargar mi progreso (.json)
        </button>
        {saveFeedback && (
          <div style={{marginTop:"8px",fontSize:"13px",color:"#4caf50",fontFamily:"'Barlow'",fontWeight:600,textAlign:"center"}}>
            {saveFeedback}
          </div>
        )}

        <div style={{height:"1px",background:"#1a2d5c",margin:"16px 0"}}/>

        <button className="btn-secondary" onClick={()=>fileInputRef.current.click()}>
          📤 Cargar progreso desde archivo
        </button>
        <input ref={fileInputRef} type="file" accept=".json" onChange={handleUpload} style={{display:"none"}}/>

        {importFeedback && (
          <div style={{marginTop:"10px",fontSize:"13px",fontFamily:"'Barlow'",fontWeight:600,textAlign:"center",
            color:importFeedback.includes("✓")?"#4caf50":"#e05050"}}>
            {importFeedback}
          </div>
        )}

        <div style={{marginTop:"16px",fontSize:"11px",color:"#3a4a6a",fontFamily:"'Barlow'",textAlign:"center",lineHeight:"1.5"}}>
          El archivo .json guarda todas tus láminas. Descárgalo y pásalo a otro dispositivo para continuar desde donde lo dejaste.
        </div>
      </div>
    </div>
  );

  // ── Team Detail View ──
  if (page === "team" && selectedTeam) {
    const team = ALL_TEAMS.find(t => t.code === selectedTeam);
    const p = prog(team);
    const stickers = Array.from({length: team.count}, (_, i) => {
      const num = i + 1;
      const key = `${team.code}${num}`;
      const have = collected.has(key);
      if (filter === "have" && !have) return null;
      if (filter === "missing" && have) return null;
      const foil = num === 1 || (team.code === "FWC" && num <= 8);
      return { num, key, have, label: getStickerLabel(team.code, num), foil };
    }).filter(Boolean);

    return (
      <div style={{minHeight:"100vh",background:"#080e1c",color:"#f0f0f0",fontFamily:"'Barlow Condensed',sans-serif"}}>
        <style>{CSS}</style>
        {showSaveModal && <SaveModal />}

        <div style={{position:"sticky",top:0,zIndex:10,background:"linear-gradient(135deg,#0c1730,#172548)",borderBottom:"3px solid #e8c43a",padding:"12px 14px",display:"flex",alignItems:"center",gap:"8px"}}>
          <button onClick={goHome}
            style={{background:"#e8c43a",border:"none",color:"#080e1c",fontFamily:"'Barlow Condensed'",fontWeight:900,fontSize:"14px",padding:"8px 12px",borderRadius:"6px",cursor:"pointer",flexShrink:0}}>
            ← VOLVER
          </button>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:"clamp(14px,4vw,20px)",fontWeight:900,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{team.name}</div>
            <div style={{fontSize:"11px",color:"#e8c43a",fontWeight:700}}>{team.group} · Pág. {team.page} · {p.have}/{p.total} ({p.pct}%)</div>
          </div>
          <button onClick={()=>setShowSaveModal(true)}
            style={{background:"#1a2a50",border:"2px solid #2a3d70",color:"#8899cc",fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:"13px",padding:"7px 10px",borderRadius:"6px",cursor:"pointer",flexShrink:0}}>
            💾
          </button>
          <button onClick={()=>toggleAll(team)}
            style={{background:p.have===p.total?"#1a3d1a":"#1a2a50",border:`2px solid ${p.have===p.total?"#4caf50":"#3a5090"}`,color:p.have===p.total?"#4caf50":"#8899cc",fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:"12px",padding:"7px 10px",borderRadius:"6px",cursor:"pointer",flexShrink:0}}>
            {p.have===p.total?"✓":"TODO"}
          </button>
        </div>

        <div style={{height:"6px",background:"#111827"}}>
          <div style={{height:"100%",width:`${p.pct}%`,background:"linear-gradient(90deg,#e8c43a,#f0a500)",transition:"width 0.4s"}}/>
        </div>

        <div style={{padding:"10px 14px",background:"#0c1220",display:"flex",gap:"8px",borderBottom:"1px solid #1a2340"}}>
          {[["all","Todas","#aaa"],["have","✓ Tengo","#4caf50"],["missing","✗ Faltan","#e05050"]].map(([v,l,c])=>(
            <button key={v} onClick={()=>setFilter(v)}
              style={{padding:"6px 14px",borderRadius:"20px",background:filter===v?"#1a2d5c":"transparent",border:`1.5px solid ${filter===v?c:"#2a3560"}`,color:filter===v?c:"#555",fontFamily:"'Barlow Condensed'",fontWeight:700,fontSize:"13px",cursor:"pointer"}}>
              {l}
            </button>
          ))}
        </div>

        <div style={{padding:"14px",display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:"8px"}}>
          {stickers.map(({key, have, label, foil}) => (
            <button key={key} onClick={()=>toggle(key)} className="stk"
              style={{padding:"12px 8px",borderRadius:"10px",width:"100%",textAlign:"center",
                border:`2px solid ${have?(foil?"#e8c43a":"#3a8a3a"):"#1a2340"}`,
                background:have?(foil?"linear-gradient(135deg,#3d2a00,#5c3d00)":"linear-gradient(135deg,#0d2a0d,#1a3d1a)"):"#0f1624"}}>
              <div style={{fontSize:"20px",fontWeight:900,color:have?(foil?"#e8c43a":"#5cba5c"):"#2a3a5a",letterSpacing:"1px"}}>{key}</div>
              <div style={{fontSize:"10px",marginTop:"5px",lineHeight:"1.3",color:have?"#bbb":"#444",fontFamily:"'Barlow'"}}>{label}</div>
              {have && <div style={{marginTop:"5px",fontSize:"16px"}}>{foil?"⭐":"✓"}</div>}
            </button>
          ))}
          {stickers.length === 0 && (
            <div style={{gridColumn:"1/-1",textAlign:"center",padding:"48px 20px",color:"#444",fontSize:"15px"}}>
              {filter==="have" ? "No tienes ninguna lámina aún." : "¡Equipo completo! 🎉"}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Main View ──
  return (
    <div style={{minHeight:"100vh",background:"#080e1c",color:"#f0f0f0",fontFamily:"'Barlow Condensed',sans-serif"}}>
      <style>{CSS}</style>
      {showSaveModal && <SaveModal />}

      <div style={{background:"linear-gradient(135deg,#0c1730 0%,#192a56 50%,#0c1730 100%)",padding:"22px 18px 18px",borderBottom:"3px solid #e8c43a",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(ellipse at 15% 50%,rgba(232,196,58,0.06) 0%,transparent 55%),radial-gradient(ellipse at 85% 50%,rgba(232,196,58,0.06) 0%,transparent 55%)"}}/>
        <div style={{position:"relative",textAlign:"center"}}>
          <div style={{fontSize:"10px",letterSpacing:"5px",color:"#e8c43a",fontWeight:700,marginBottom:"4px"}}>ÁLBUM OFICIAL PANINI</div>
          <div style={{fontSize:"clamp(20px,6vw,34px)",fontWeight:900,letterSpacing:"2px",lineHeight:1.1}}>🏆 FIFA WORLD CUP 2026™</div>
          <div style={{fontSize:"12px",color:"#6a7f9a",marginTop:"6px",fontFamily:"'Barlow'",letterSpacing:"1px"}}>EE.UU · CANADÁ · MÉXICO · 11 JUN – 19 JUL</div>

          <div style={{marginTop:"18px",maxWidth:"380px",margin:"18px auto 0",background:"rgba(0,0,0,0.3)",borderRadius:"12px",padding:"14px 18px",border:"1px solid #1a2d5c"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:"8px"}}>
              <span style={{fontSize:"11px",letterSpacing:"2px",color:"#8899bb",fontWeight:700}}>MI PROGRESO</span>
              <span style={{fontSize:"26px",fontWeight:900,color:"#e8c43a",lineHeight:1}}>{got}<span style={{fontSize:"14px",color:"#445",fontWeight:600}}>/{total}</span></span>
            </div>
            <div style={{height:"10px",background:"#111827",borderRadius:"5px",overflow:"hidden"}}>
              <div style={{height:"100%",width:`${globalPct}%`,background:"linear-gradient(90deg,#e8c43a,#f0a500)",borderRadius:"5px",transition:"width 0.5s ease"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:"5px"}}>
              <span style={{fontSize:"11px",color:"#4a5a7a",fontFamily:"'Barlow'"}}>{total-got} láminas restantes</span>
              <span style={{fontSize:"13px",fontWeight:900,color:"#e8c43a"}}>{globalPct}%</span>
            </div>
          </div>

          <button className="btn-gold" onClick={()=>setShowSaveModal(true)}
            style={{marginTop:"14px",width:"auto",fontSize:"14px",padding:"9px 28px",borderRadius:"20px"}}>
            💾 Guardar / Cargar progreso
          </button>
        </div>
      </div>

      <div style={{padding:"12px 14px",background:"#0c1220",borderBottom:"1px solid #111d30"}}>
        <input type="text" placeholder="🔍 Buscar selección, grupo o código..." value={search}
          onChange={e=>setSearch(e.target.value)}
          style={{width:"100%",padding:"10px 14px",background:"#0f1828",border:"2px solid #1e2e50",borderRadius:"8px",color:"#f0f0f0",fontFamily:"'Barlow Condensed'",fontSize:"16px"}}/>
      </div>

      <div style={{padding:"16px"}}>
        {Object.entries(groups).map(([group, teams]) => (
          <div key={group} style={{marginBottom:"22px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"10px"}}>
              <div style={{width:"3px",height:"18px",background:"#e8c43a",borderRadius:"2px",flexShrink:0}}/>
              <span style={{fontSize:"11px",letterSpacing:"3px",color:"#e8c43a",fontWeight:700}}>{group.toUpperCase()}</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))",gap:"10px"}}>
              {teams.map(team => {
                const p = prog(team);
                const complete = p.have === p.total;
                const started = p.have > 0;
                return (
                  <div key={team.code} className="card" onClick={()=>goToTeam(team.code)}
                    style={{padding:"14px",borderRadius:"12px",
                      border:`2px solid ${complete?"#3a7a3a":started?"#1e3a6a":"#131f3a"}`,
                      background:complete?"linear-gradient(135deg,#0a1f0a,#0f2e0f)":"#0c1424"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"8px"}}>
                      <div style={{fontSize:"clamp(13px,3.5vw,16px)",fontWeight:900,lineHeight:1.2,color:complete?"#5cba5c":"#f0f0f0",flex:1}}>{team.name}</div>
                      <div style={{fontSize:"10px",color:"#334",background:"#0a1020",padding:"2px 6px",borderRadius:"4px",marginLeft:"6px",flexShrink:0,fontFamily:"'Barlow'",fontWeight:600}}>p.{team.page}</div>
                    </div>
                    <div style={{height:"4px",background:"#111827",borderRadius:"2px",overflow:"hidden",marginBottom:"5px"}}>
                      <div style={{height:"100%",width:`${p.pct}%`,background:complete?"#4caf50":"linear-gradient(90deg,#e8c43a,#f0a500)",borderRadius:"2px"}}/>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <span style={{fontSize:"12px",color:"#445a7a",fontFamily:"'Barlow'"}}>{p.have}/{p.total}</span>
                      <span style={{fontSize:"12px",fontWeight:900,color:complete?"#4caf50":"#e8c43a"}}>{complete?"✓ LISTO":`${p.pct}%`}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div style={{padding:"20px 16px",textAlign:"center",borderTop:"1px solid #111d30"}}>
        <button onClick={()=>{if(window.confirm("¿Resetear todo tu progreso?"))save(new Set());}}
          style={{background:"transparent",border:"1px solid #2a1515",color:"#664444",fontFamily:"'Barlow Condensed'",fontSize:"13px",padding:"8px 20px",borderRadius:"6px",cursor:"pointer",letterSpacing:"1px"}}>
          Resetear progreso
        </button>
        <div style={{fontSize:"11px",color:"#2a3a5a",marginTop:"8px",fontFamily:"'Barlow'"}}>Tu progreso se guarda automáticamente en este dispositivo</div>
      </div>
    </div>
  );
}
