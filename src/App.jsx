import { useState, useEffect, useRef } from "react";
 
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Geist:wght@300;400;500;600;700&display=swap');
 
  :root {
    --bg: #07080c;
    --surface: #0e0f14;
    --surface2: #141620;
    --border: rgba(255,255,255,0.06);
    --border-bright: rgba(255,255,255,0.13);
    --text: #eceef5;
    --muted: #5a5f72;
    --muted2: #8b91a8;
    --accent: #5b6af0;
    --accent2: #f04f6a;
    --accent3: #00d48a;
    --accent4: #f5b731;
    --glow: rgba(91,106,240,0.3);
    --nav-h: 60px;
    --icon: #6b7280;
  }
 
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Geist', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
 
  @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(1.5)} }
  @keyframes grow { from{transform:scaleY(0);transform-origin:bottom} to{transform:scaleY(1);transform-origin:bottom} }
  @keyframes wave { 0%,100%{transform:scaleY(0.3)} 50%{transform:scaleY(1)} }
  @keyframes slideDown { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
 
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border-bright); border-radius: 2px; }
 
  input, textarea { transition: border-color 0.2s; }
  input:focus, textarea:focus { outline: none; border-color: var(--accent) !important; }
 
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
  .grid-publish { display: grid; grid-template-columns: 1fr 300px; gap: 24px; }
  .grid-analytics-chart { display: grid; grid-template-columns: 2fr 1fr; gap: 18px; }
  .studio-grid { display: grid; grid-template-columns: 190px 1fr 220px; height: calc(100vh - var(--nav-h)); }
  .dashboard-grid { display: grid; grid-template-columns: 170px 1fr; height: 330px; }
 
  .wrap { width: 100%; max-width: 1080px; margin-left: auto; margin-right: auto; padding-left: 20px; padding-right: 20px; }
  .pad-page { padding-top: 36px; padding-bottom: 36px; }
  .pad-features { padding-top: 72px; padding-bottom: 72px; }
 
  .nav-links { display: flex; align-items: center; gap: 2px; }
  .mobile-menu-btn { display: none; }
  .hero-mockup { display: block; }
  .hide-mobile { display: block; }
  .table-scroll { overflow-x: auto; }
  .analytics-table { min-width: 520px; }
 
  @media (max-width: 1024px) {
    .grid-4 { grid-template-columns: repeat(2, 1fr); }
    .grid-3 { grid-template-columns: repeat(2, 1fr); }
    .studio-grid { grid-template-columns: 1fr 200px; }
    .studio-sidebar-left { display: none !important; }
    .grid-publish { grid-template-columns: 1fr; }
    .publish-sidebar { position: static !important; }
    .grid-analytics-chart { grid-template-columns: 1fr; }
    .dashboard-grid { grid-template-columns: 150px 1fr; }
    .wrap { padding-left: 16px; padding-right: 16px; }
  }
 
  @media (max-width: 768px) {
    :root { --nav-h: 56px; }
    .nav-links { display: none; }
    .mobile-menu-btn { display: flex; }
    .mobile-menu-open .nav-links {
      display: flex; flex-direction: column;
      position: fixed; top: 56px; left: 0; right: 0;
      background: rgba(7,8,12,0.97); backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
      padding: 12px; gap: 3px; z-index: 99;
      animation: slideDown 0.2s ease;
    }
    .mobile-menu-open .nav-links li { width: 100%; }
    .mobile-menu-open .nav-links li a { display: flex !important; width: 100%; padding: 10px 14px !important; }
    .grid-3 { grid-template-columns: 1fr; }
    .grid-2 { grid-template-columns: 1fr; }
    .grid-4 { grid-template-columns: 1fr 1fr; }
    .grid-publish { grid-template-columns: 1fr; }
    .grid-analytics-chart { grid-template-columns: 1fr; }
    .studio-grid { grid-template-columns: 1fr; height: auto; min-height: calc(100vh - 56px); }
    .studio-sidebar-right { display: none !important; }
    .pad-features { padding-top: 48px; padding-bottom: 48px; }
    .hero-mockup { display: none; }
    .hide-mobile { display: none; }
    .dashboard-grid { grid-template-columns: 1fr; height: auto; }
    .dashboard-sidebar { display: none !important; }
    .pricing-grid { grid-template-columns: 1fr !important; max-width: 360px !important; }
    .grid-platforms { grid-template-columns: repeat(2, 1fr) !important; }
    .wrap { padding-left: 14px; padding-right: 14px; }
    .pad-page { padding-top: 22px; padding-bottom: 22px; }
  }
 
  @media (max-width: 480px) {
    .grid-4 { grid-template-columns: 1fr; }
    .hero-btns { flex-direction: column; align-items: stretch; }
    .hero-btns > * { width: 100% !important; flex: none !important; }
    .analytics-header { flex-direction: column; align-items: flex-start !important; gap: 12px; }
  }
`;
 
// ── SVG ICONS — all default to --icon (single grey color) ──
const Icon = ({ name, size = 16, color = "var(--icon)", style = {} }) => {
  const icons = {
    zap: <path d="M13 2L4.5 13.5H11L9 22L19.5 9H13L15 2z" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>,
    home: <><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" strokeWidth="1.5" fill="none"/><path d="M9 21V12h6v9" strokeWidth="1.5" fill="none"/></>,
    video: <><rect x="2" y="5" width="15" height="14" rx="2" strokeWidth="1.5" fill="none"/><path d="M17 9l5-3v12l-5-3V9z" strokeWidth="1.5" fill="none"/></>,
    barChart: <path d="M18 20V10M12 20V4M6 20v-6" strokeWidth="2" strokeLinecap="round" fill="none"/>,
    send: <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>,
    cpu: <><rect x="4" y="4" width="16" height="16" rx="2" strokeWidth="1.5" fill="none"/><rect x="9" y="9" width="6" height="6" strokeWidth="1.5" fill="none"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    dollarSign: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" strokeWidth="1.5" strokeLinecap="round" fill="none"/>,
    scissors: <><circle cx="6" cy="6" r="3" strokeWidth="1.5" fill="none"/><circle cx="6" cy="18" r="3" strokeWidth="1.5" fill="none"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    music: <><path d="M9 18V5l12-2v13" strokeWidth="1.5" strokeLinecap="round" fill="none"/><circle cx="6" cy="18" r="3" strokeWidth="1.5" fill="none"/><circle cx="18" cy="16" r="3" strokeWidth="1.5" fill="none"/></>,
    trendingUp: <><path d="M23 6l-9.5 9.5-5-5L1 18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/><path d="M17 6h6v6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></>,
    layers: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>,
    mic: <><rect x="9" y="2" width="6" height="11" rx="3" strokeWidth="1.5" fill="none"/><path d="M5 10a7 7 0 0014 0M12 19v3M9 22h6" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    globe: <><circle cx="12" cy="12" r="10" strokeWidth="1.5" fill="none"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" strokeWidth="1.5" fill="none"/></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" fill="none"/><circle cx="8.5" cy="8.5" r="1.5" strokeWidth="1.5" fill="none"/><path d="M21 15l-5-5L5 21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></>,
    check: <path d="M20 6L9 17l-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>,
    chevronRight: <path d="M9 18l6-6-6-6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>,
    play: <polygon points="5 3 19 12 5 21 5 3" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>,
    upload: <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></>,
    clock: <><circle cx="12" cy="12" r="10" strokeWidth="1.5" fill="none"/><path d="M12 6v6l4 2" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    minus: <path d="M5 12h14" strokeWidth="2" strokeLinecap="round" fill="none"/>,
    film: <><rect x="2" y="2" width="20" height="20" rx="2.18" strokeWidth="1.5" fill="none"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 7h5M17 17h5" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    radio: <><circle cx="12" cy="12" r="2" strokeWidth="1.5" fill="none"/><path d="M16.24 7.76a6 6 0 010 8.49M7.76 16.24a6 6 0 010-8.49M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    sparkles: <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="1.5" fill="none"/><path d="M16 2v4M8 2v4M3 10h18" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    save: <><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" strokeWidth="1.5" strokeLinejoin="round" fill="none"/><path d="M17 21v-8H7v8M7 3v5h8" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>,
    fileText: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeWidth="1.5" strokeLinejoin="round" fill="none"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" strokeWidth="1.5" strokeLinecap="round" fill="none"/></>,
    menu: <path d="M3 12h18M3 6h18M3 18h18" strokeWidth="1.5" strokeLinecap="round" fill="none"/>,
    x: <path d="M18 6L6 18M6 6l12 12" strokeWidth="1.5" strokeLinecap="round" fill="none"/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} style={{display:"inline-block",flexShrink:0,...style}}>
      {icons[name] || null}
    </svg>
  );
};
 
// ── SHARED ──
const BtnPrimary = ({ children, onClick, style }) => (
  <button onClick={onClick} style={{
    display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,
    background:"var(--accent)",color:"#fff",fontFamily:"'Geist',sans-serif",fontWeight:600,
    fontSize:"0.87rem",padding:"11px 22px",borderRadius:9,border:"none",cursor:"pointer",
    letterSpacing:"-0.01em",whiteSpace:"nowrap",
    boxShadow:"0 0 22px var(--glow),0 2px 8px rgba(0,0,0,0.4)",
    transition:"transform 0.15s,box-shadow 0.15s",...style}}
  onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow="0 0 34px var(--glow),0 6px 18px rgba(0,0,0,0.4)"}}
  onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="0 0 22px var(--glow),0 2px 8px rgba(0,0,0,0.4)"}}
  >{children}</button>
);
 
const BtnSecondary = ({ children, onClick, style }) => (
  <button onClick={onClick} style={{
    display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,
    background:"transparent",color:"var(--muted2)",fontFamily:"'Geist',sans-serif",fontWeight:500,
    fontSize:"0.87rem",padding:"10px 20px",borderRadius:9,border:"1px solid var(--border-bright)",
    cursor:"pointer",letterSpacing:"-0.01em",whiteSpace:"nowrap",
    transition:"background 0.15s,color 0.15s",...style}}
  onMouseEnter={e=>{e.currentTarget.style.background="var(--surface2)";e.currentTarget.style.color="var(--text)"}}
  onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="var(--muted2)"}}
  >{children}</button>
);
 
const Tag = ({ children }) => (
  <div style={{display:"inline-flex",alignItems:"center",gap:7,fontSize:"0.65rem",fontWeight:600,
    letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--muted)",marginBottom:11}}>
    <span style={{width:13,height:1,background:"var(--muted)",display:"inline-block"}}/>
    {children}
  </div>
);
 
const H2 = ({ children, style={} }) => (
  <h2 style={{fontFamily:"'Sora',sans-serif",fontWeight:800,lineHeight:1.1,
    letterSpacing:"-0.03em",color:"var(--text)",...style}}>{children}</h2>
);
 
// ── NAV ──
const Nav = ({ page, setPage }) => {
  const [open, setOpen] = useState(false);
  const links = [
    {label:"Home",id:"home",icon:"home"},{label:"Studio",id:"studio",icon:"video"},
    {label:"Analytics",id:"analytics",icon:"barChart"},{label:"Publish",id:"publish",icon:"send"},
    {label:"AI Tools",id:"ai",icon:"cpu"},{label:"Pricing",id:"pricing",icon:"dollarSign"}
  ];
  const go = id => { setPage(id); setOpen(false); };
  return (
    <nav className={open?"mobile-menu-open":""} style={{position:"fixed",top:0,left:0,right:0,zIndex:100,
      background:"rgba(7,8,12,0.92)",backdropFilter:"blur(20px)",borderBottom:"1px solid var(--border)"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"0 20px",height:"var(--nav-h)",maxWidth:1080,margin:"0 auto"}}>
        <a onClick={()=>go("home")} style={{fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"1rem",
          letterSpacing:"-0.03em",color:"var(--text)",cursor:"pointer",textDecoration:"none",flexShrink:0,
          display:"flex",alignItems:"center",gap:8}}>
          <span style={{width:25,height:25,background:"var(--accent)",borderRadius:6,display:"grid",placeItems:"center"}}>
            <Icon name="zap" size={12} color="#fff"/>
          </span>
          CreatorCore
        </a>
        <ul className="nav-links" style={{listStyle:"none"}}>
          {links.map(l=>(
            <li key={l.id}>
              <a onClick={()=>go(l.id)} style={{fontSize:"0.79rem",fontWeight:500,letterSpacing:"-0.01em",
                color:page===l.id?"var(--text)":"var(--muted)",
                background:page===l.id?"var(--surface2)":"transparent",
                padding:"6px 11px",borderRadius:7,cursor:"pointer",textDecoration:"none",
                display:"flex",alignItems:"center",gap:6,transition:"color 0.15s,background 0.15s"}}>
                <Icon name={l.icon} size={13} color={page===l.id?"var(--muted2)":"var(--muted)"}/>
                {l.label}
              </a>
            </li>
          ))}
          <li style={{marginLeft:6}}>
            <a onClick={()=>go("studio")} style={{fontSize:"0.79rem",fontWeight:600,letterSpacing:"-0.01em",
              background:"var(--accent)",color:"#fff",padding:"7px 14px",borderRadius:7,cursor:"pointer",
              textDecoration:"none",display:"flex",alignItems:"center",gap:5}}>
              Open Studio <Icon name="chevronRight" size={12} color="#fff"/>
            </a>
          </li>
        </ul>
        <button className="mobile-menu-btn" onClick={()=>setOpen(o=>!o)} style={{
          background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:8,
          padding:"7px",cursor:"pointer",display:"flex",alignItems:"center"}}>
          <Icon name={open?"x":"menu"} size={17} color="var(--muted2)"/>
        </button>
      </div>
    </nav>
  );
};
 
// ── HOME ──
const HomePage = ({ setPage }) => {
  const bars = [40,60,45,80,65,90,75];
  return (
    <div style={{paddingTop:"var(--nav-h)"}}>
      <section style={{position:"relative",minHeight:"calc(100vh - var(--nav-h))",display:"flex",
        flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",
        padding:"80px 20px 60px",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,zIndex:-1,
          background:"radial-gradient(ellipse 55% 45% at 50% 0%,rgba(91,106,240,0.13) 0%,transparent 65%)," +
          "radial-gradient(ellipse 30% 30% at 82% 78%,rgba(240,79,106,0.07) 0%,transparent 60%)"}}/>
 
        <div style={{display:"inline-flex",alignItems:"center",gap:7,background:"rgba(91,106,240,0.08)",
          border:"1px solid rgba(91,106,240,0.2)",borderRadius:5,padding:"4px 13px",fontSize:"0.67rem",
          fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(160,170,255,0.8)",
          marginBottom:22,animation:"fadeUp 0.6s ease both"}}>
          <span style={{width:5,height:5,background:"var(--accent3)",borderRadius:"50%",
            animation:"pulse 2s ease infinite",display:"inline-block"}}/>
          AI Operating System for Creators
        </div>
 
        <h1 style={{fontFamily:"'Sora',sans-serif",fontWeight:800,
          fontSize:"clamp(2.1rem,6vw,5.2rem)",lineHeight:1.07,letterSpacing:"-0.04em",
          color:"var(--text)",marginBottom:16,animation:"fadeUp 0.7s 0.1s ease both"}}>
          Create More.<br/>
          <span style={{background:"linear-gradient(120deg,var(--accent) 0%,var(--accent2) 55%,var(--accent4) 100%)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Burnout Less.</span>
        </h1>
 
        <p style={{maxWidth:460,fontSize:"clamp(0.87rem,1.8vw,0.98rem)",lineHeight:1.72,color:"var(--muted2)",
          fontWeight:400,marginBottom:30,animation:"fadeUp 0.7s 0.2s ease both"}}>
          CreatorCore unifies recording, AI editing, audio enhancement, publishing, and
          growth analytics into one platform built for streamers, VTubers, and gamers.
        </p>
 
        <div className="hero-btns" style={{display:"flex",gap:9,justifyContent:"center",
          animation:"fadeUp 0.7s 0.3s ease both",marginBottom:52,width:"100%",maxWidth:320}}>
          <BtnPrimary onClick={()=>setPage("studio")} style={{flex:1}}>
            <Icon name="play" size={13} color="#fff"/>Open Studio
          </BtnPrimary>
          <BtnSecondary onClick={()=>setPage("pricing")} style={{flex:1}}>View Plans</BtnSecondary>
        </div>
 
        <div className="hero-mockup" style={{width:"100%",maxWidth:840,background:"var(--surface)",
          border:"1px solid var(--border)",borderRadius:13,overflow:"hidden",
          boxShadow:"0 28px 70px rgba(0,0,0,0.65)",animation:"fadeUp 0.8s 0.4s ease both"}}>
          <div style={{height:37,background:"var(--surface2)",borderBottom:"1px solid var(--border)",
            display:"flex",alignItems:"center",gap:6,padding:"0 13px"}}>
            {["#ff5f57","#ffbd2e","#28c840"].map((c,i)=>(
              <span key={i} style={{width:10,height:10,borderRadius:"50%",background:c}}/>
            ))}
            <span style={{flex:1,textAlign:"center",fontSize:".68rem",color:"var(--muted)",fontWeight:500,letterSpacing:"0.04em"}}>
              CreatorCore — Dashboard
            </span>
          </div>
          <div className="dashboard-grid">
            <div className="dashboard-sidebar" style={{background:"rgba(11,13,18,0.95)",
              borderRight:"1px solid var(--border)",padding:"13px 9px",
              display:"flex",flexDirection:"column",gap:2}}>
              {[["barChart","Dashboard",true],["video","Studio"],["scissors","Clips"],
                ["mic","Audio"],["send","Publish"],["trendingUp","Analytics"],["cpu","AI"]
              ].map(([ic,label,active])=>(
                <div key={label} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 9px",
                  borderRadius:7,fontSize:"0.77rem",fontWeight:500,cursor:"pointer",
                  color:active?"var(--text)":"var(--muted)",
                  background:active?"rgba(91,106,240,0.13)":"transparent"}}>
                  <Icon name={ic} size={13} color={active?"var(--muted2)":"var(--muted)"}/>
                  {label}
                </div>
              ))}
            </div>
            <div style={{padding:13,display:"grid",gridTemplateColumns:"1fr 1fr 1fr",
              gridTemplateRows:"auto auto",gap:8,overflow:"hidden"}}>
              {[["Total Views","2.4M","↑ 18% this week","var(--accent)"],
                ["Clips Generated","347","↑ 42 today","var(--accent2)"],
                ["Avg Retention","68%","↑ 5% vs last mo","var(--accent3)"]
              ].map(([label,val,delta,color])=>(
                <div key={label} style={{background:"var(--surface2)",border:"1px solid var(--border)",
                  borderRadius:8,padding:11,position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,
                    background:`linear-gradient(90deg,${color},transparent)`}}/>
                  <div style={{fontSize:"0.6rem",fontWeight:600,color:"var(--muted)",
                    textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:5}}>{label}</div>
                  <div style={{fontFamily:"'Sora',sans-serif",fontSize:"1.4rem",fontWeight:800,
                    color:"var(--text)",lineHeight:1}}>{val}</div>
                  <div style={{fontSize:"0.62rem",color:"var(--accent3)",marginTop:4,fontWeight:500}}>{delta}</div>
                </div>
              ))}
              <div style={{gridColumn:"span 3",background:"var(--surface2)",
                border:"1px solid var(--border)",borderRadius:8,padding:11}}>
                <div style={{fontSize:"0.62rem",fontWeight:600,color:"var(--muted)",marginBottom:6,
                  letterSpacing:"0.07em",textTransform:"uppercase"}}>Weekly Performance</div>
                <div style={{display:"flex",alignItems:"flex-end",gap:4,height:55}}>
                  {bars.map((h,i)=>(
                    <div key={i} style={{flex:1,height:`${h}%`,borderRadius:"2px 2px 0 0",
                      background:i===4?"linear-gradient(180deg,var(--accent2),rgba(240,79,106,0.12))":
                        i===6?"linear-gradient(180deg,var(--accent3),rgba(0,212,138,0.12))":
                        "linear-gradient(180deg,var(--accent),rgba(91,106,240,0.12))",
                      animation:`grow 0.7s ${i*0.06}s ease both`}}/>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
 
      {/* Features */}
      <div className="wrap pad-features">
        <Tag>Features</Tag>
        <H2 style={{fontSize:"clamp(1.6rem,3.2vw,2.6rem)",marginBottom:10}}>
          Everything you need,<br/>nothing you don't.
        </H2>
        <p style={{fontSize:"0.88rem",color:"var(--muted2)",lineHeight:1.7,maxWidth:420,marginBottom:38}}>
          Six AI-powered modules that replace the entire creator toolstack.
        </p>
        <div className="grid-3">
          {[
            {icon:"video",name:"Smart Recording",desc:"Multi-layer audio capture with automatic event tagging. Never miss a highlight — peak moments are marked in real time.",tag:"Real-time AI"},
            {icon:"scissors",name:"AI Clip Generator",desc:"Automatically detects hype moments and exports vertical clips for YouTube Shorts, TikTok, and Instagram Reels.",tag:"Auto-Export"},
            {icon:"mic",name:"Adaptive Audio AI",desc:"Real-time noise suppression, EQ, and voice enhancement. Sound professional from any mic, anywhere.",tag:"Live Processing"},
            {icon:"globe",name:"Cross-Platform Publishing",desc:"Schedule and auto-format content for every platform simultaneously. Handles thumbnails, captions, and optimal posting times.",tag:"6 Platforms"},
            {icon:"trendingUp",name:"Growth Analytics",desc:"AI-driven engagement insights and content scoring tell you exactly what to make next.",tag:"Predictive"},
            {icon:"layers",name:"VTuber AI Overlay",desc:"Real-time face-tracking overlays and Live2D avatar control integrated directly into your stream.",tag:"VTuber Ready"},
          ].map((f,i)=>(
            <div key={i} style={{background:"var(--surface)",border:"1px solid var(--border)",
              borderRadius:13,padding:"20px 18px",transition:"border-color 0.2s,transform 0.2s"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.borderColor="var(--border-bright)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.borderColor="var(--border)"}}>
              <div style={{width:37,height:37,borderRadius:9,display:"grid",placeItems:"center",
                marginBottom:13,background:"rgba(255,255,255,0.04)",border:"1px solid var(--border)"}}>
                <Icon name={f.icon} size={16}/>
              </div>
              <div style={{fontFamily:"'Sora',sans-serif",fontSize:"0.87rem",fontWeight:700,
                letterSpacing:"-0.02em",marginBottom:7}}>{f.name}</div>
              <div style={{fontSize:"0.82rem",color:"var(--muted2)",lineHeight:1.65}}>{f.desc}</div>
              <span style={{display:"inline-flex",alignItems:"center",marginTop:11,padding:"2px 8px",
                borderRadius:4,fontSize:"0.62rem",fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase",
                background:"rgba(255,255,255,0.04)",border:"1px solid var(--border)",color:"var(--muted)"}}>{f.tag}</span>
            </div>
          ))}
        </div>
      </div>
 
      <footer style={{borderTop:"1px solid var(--border)",padding:"22px 20px"}}>
        <div style={{maxWidth:1080,margin:"0 auto",display:"flex",alignItems:"center",
          justifyContent:"space-between",flexWrap:"wrap",gap:13}}>
          <div style={{fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"0.92rem",
            letterSpacing:"-0.03em",display:"flex",alignItems:"center",gap:7}}>
            <Icon name="zap" size={12} color="var(--accent)"/>CreatorCore
          </div>
          <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
            {["Privacy","Terms","Blog","Discord","Support"].map(l=>(
              <a key={l} style={{fontSize:"0.76rem",color:"var(--muted)",textDecoration:"none",cursor:"pointer",
                transition:"color 0.15s"}}
                onMouseEnter={e=>e.currentTarget.style.color="var(--text)"}
                onMouseLeave={e=>e.currentTarget.style.color="var(--muted)"}>{l}</a>
            ))}
          </div>
          <div style={{fontSize:"0.7rem",color:"var(--muted)"}}>© 2026 CreatorCore Inc.</div>
        </div>
      </footer>
    </div>
  );
};
 
// ── ANALYTICS ──
const AnalyticsPage = () => {
  const [period, setPeriod] = useState("7 Days");
  const rows = [
    {title:"Solo Ranked to Diamond — 10 Kill Game",views:"412K",eng:"8.4%",ret:"72%",trend:"Hot",up:true},
    {title:"Funniest stream moments this week",views:"287K",eng:"11.2%",ret:"68%",trend:"Rising",up:true},
    {title:"Full Stream VOD · 3h 42m",views:"94K",eng:"3.1%",ret:"41%",trend:"Slow",up:false},
    {title:"Clutch 1v5 — best play of the season",views:"198K",eng:"9.7%",ret:"81%",trend:"Top",up:true},
  ];
  return (
    <div style={{paddingTop:"var(--nav-h)"}}>
      <div className="wrap pad-page">
        <div className="analytics-header" style={{display:"flex",alignItems:"center",
          justifyContent:"space-between",marginBottom:22,gap:14}}>
          <div>
            <Tag>Analytics</Tag>
            <H2 style={{fontSize:"clamp(1.3rem,2.5vw,1.7rem)"}}>Growth Dashboard</H2>
          </div>
          <div style={{display:"flex",gap:6,flexShrink:0}}>
            {["7 Days","30 Days","90 Days"].map(p=>(
              <button key={p} onClick={()=>setPeriod(p)} style={{height:30,padding:"0 12px",borderRadius:6,
                background:period===p?"var(--accent)":"var(--surface)",
                border:`1px solid ${period===p?"var(--accent)":"var(--border)"}`,
                color:period===p?"#fff":"var(--muted2)",fontFamily:"'Geist',sans-serif",
                fontSize:"0.75rem",fontWeight:500,cursor:"pointer",letterSpacing:"-0.01em"}}>{p}</button>
            ))}
          </div>
        </div>
 
        <div className="grid-4" style={{marginBottom:16}}>
          {[["Total Views","2.4M","↑ 18.4%","trendingUp"],
            ["New Followers","14.2K","↑ 9.1%","activity"],
            ["Avg Watch Time","4m 32s","↑ 22s","clock"],
            ["Revenue Est.","$1,840","↑ 11.6%","dollarSign"]
          ].map(([label,val,sub,ic])=>(
            <div key={label} style={{background:"var(--surface)",border:"1px solid var(--border)",
              borderRadius:11,padding:"15px 13px",position:"relative",overflow:"hidden",
              transition:"transform 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
              onMouseLeave={e=>e.currentTarget.style.transform=""}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:9}}>
                <div style={{fontSize:"0.62rem",fontWeight:600,color:"var(--muted)",
                  textTransform:"uppercase",letterSpacing:"0.08em"}}>{label}</div>
                <div style={{width:25,height:25,borderRadius:6,background:"rgba(255,255,255,0.04)",
                  border:"1px solid var(--border)",display:"grid",placeItems:"center"}}>
                  <Icon name={ic} size={12}/>
                </div>
              </div>
              <div style={{fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"1.6rem",lineHeight:1}}>{val}</div>
              <div style={{fontSize:"0.68rem",color:"var(--accent3)",marginTop:4,fontWeight:500}}>{sub} vs last period</div>
            </div>
          ))}
        </div>
 
        <div className="grid-analytics-chart" style={{marginBottom:16}}>
          <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:11,padding:17}}>
            <div style={{fontFamily:"'Sora',sans-serif",fontSize:"0.82rem",fontWeight:700,marginBottom:2,letterSpacing:"-0.02em"}}>Views Over Time</div>
            <div style={{fontSize:"0.68rem",color:"var(--muted)",marginBottom:13}}>Daily view counts across all platforms</div>
            <svg width="100%" viewBox="0 0 400 85" preserveAspectRatio="none" style={{height:85,display:"block"}}>
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5b6af0" stopOpacity="0.18"/>
                  <stop offset="100%" stopColor="#5b6af0" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0,68 L57,52 L114,57 L171,28 L228,42 L285,12 L342,24 L400,8" fill="none" stroke="#5b6af0" strokeWidth="1.8" strokeLinecap="round"/>
              <path d="M0,68 L57,52 L114,57 L171,28 L228,42 L285,12 L342,24 L400,8 L400,85 L0,85Z" fill="url(#lg)"/>
              <circle cx="285" cy="12" r="3.5" fill="#5b6af0"/>
            </svg>
          </div>
          <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:11,padding:17}}>
            <div style={{fontFamily:"'Sora',sans-serif",fontSize:"0.82rem",fontWeight:700,marginBottom:2,letterSpacing:"-0.02em"}}>Platform Split</div>
            <div style={{fontSize:"0.68rem",color:"var(--muted)",marginBottom:13}}>Views by platform</div>
            <svg width="96" height="96" viewBox="0 0 120 120" style={{display:"block",margin:"0 auto 12px"}}>
              <circle cx="60" cy="60" r="48" fill="none" stroke="#1a1e2e" strokeWidth="18"/>
              <circle cx="60" cy="60" r="48" fill="none" stroke="#5b6af0" strokeWidth="18" strokeDasharray="180 122" strokeDashoffset="-30" transform="rotate(-90 60 60)"/>
              <circle cx="60" cy="60" r="48" fill="none" stroke="#f04f6a" strokeWidth="18" strokeDasharray="92 210" strokeDashoffset="-210" transform="rotate(-90 60 60)"/>
              <circle cx="60" cy="60" r="48" fill="none" stroke="#00d48a" strokeWidth="18" strokeDasharray="30 272" strokeDashoffset="-302" transform="rotate(-90 60 60)"/>
              <text x="60" y="65" textAnchor="middle" fontFamily="Sora,sans-serif" fontSize="11" fontWeight="800" fill="#eceef5">2.4M</text>
            </svg>
            {[["var(--accent)","YouTube","60%"],["var(--accent2)","TikTok","31%"],["var(--accent3)","Instagram","9%"]].map(([color,label,pct])=>(
              <div key={label} style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
                <div style={{display:"flex",alignItems:"center",gap:7}}>
                  <span style={{width:6,height:6,borderRadius:"50%",background:color,display:"inline-block"}}/>
                  <span style={{fontSize:"0.73rem",color:"var(--muted2)"}}>{label}</span>
                </div>
                <span style={{fontSize:"0.73rem",fontWeight:600}}>{pct}</span>
              </div>
            ))}
          </div>
        </div>
 
        <div className="table-scroll" style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:11,overflow:"hidden"}}>
          <div className="analytics-table">
            <div style={{display:"grid",gridTemplateColumns:"3fr 76px 88px 76px 72px",
              padding:"10px 15px",borderBottom:"1px solid var(--border)",fontSize:"0.61rem",
              fontWeight:600,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.08em"}}>
              <span>Content</span><span>Views</span><span>Engagement</span><span>Retention</span><span>Trend</span>
            </div>
            {rows.map((r,i)=>(
              <div key={i} style={{display:"grid",gridTemplateColumns:"3fr 76px 88px 76px 72px",
                padding:"11px 15px",borderBottom:i<rows.length-1?"1px solid var(--border)":"none",
                alignItems:"center",cursor:"pointer",transition:"background 0.12s"}}
                onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{display:"flex",alignItems:"center",gap:8,fontSize:"0.81rem",fontWeight:500,minWidth:0}}>
                  <div style={{width:29,height:20,borderRadius:4,background:"var(--surface2)",
                    border:"1px solid var(--border)",display:"grid",placeItems:"center",flexShrink:0}}>
                    <Icon name="film" size={10}/>
                  </div>
                  <span style={{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{r.title}</span>
                </div>
                <span style={{fontSize:"0.77rem",color:"var(--muted2)"}}>{r.views}</span>
                <span style={{fontSize:"0.77rem",color:"var(--muted2)"}}>{r.eng}</span>
                <span style={{fontSize:"0.77rem",color:"var(--muted2)"}}>{r.ret}</span>
                <span style={{display:"inline-flex",alignItems:"center",padding:"2px 7px",borderRadius:4,
                  fontSize:"0.61rem",fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",
                  background:r.up?"rgba(0,212,138,0.09)":"rgba(240,79,106,0.09)",
                  color:r.up?"var(--accent3)":"var(--accent2)"}}>
                  {r.trend}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
 
// ── PUBLISH ──
const PublishPage = () => {
  const [selected, setSelected] = useState(["YouTube","TikTok"]);
  const platforms = [
    {name:"YouTube",icon:"play"},{name:"TikTok",icon:"music"},{name:"Instagram",icon:"image"},
    {name:"Twitch",icon:"radio"},{name:"Twitter/X",icon:"send"},{name:"Discord",icon:"layers"},
  ];
  const toggle = name => setSelected(s => s.includes(name) ? s.filter(x=>x!==name) : [...s,name]);
  return (
    <div style={{paddingTop:"var(--nav-h)"}}>
      <div className="wrap pad-page">
        <div className="grid-publish">
          <div>
            <Tag>Publish</Tag>
            <H2 style={{fontSize:"clamp(1.3rem,2.5vw,1.7rem)",marginBottom:18}}>Schedule your content</H2>
            {[["Title","text","My BEST Ranked Game This Season (10 Kill Game)"],
              ["Description","textarea","Today we finally hit Diamond! Watch the craziest comeback...\n\n#gaming #ranked #highlights"],
              ["Tags","text","gaming, ranked, highlights, diamond, clutch, fps"]
            ].map(([label,type,def])=>(
              <div key={label} style={{marginBottom:13}}>
                <label style={{fontSize:"0.62rem",fontWeight:600,color:"var(--muted)",textTransform:"uppercase",
                  letterSpacing:"0.08em",marginBottom:6,display:"block"}}>{label}</label>
                {type==="textarea"
                  ? <textarea defaultValue={def} style={{width:"100%",background:"var(--surface)",
                      border:"1px solid var(--border)",borderRadius:8,padding:"10px 12px",
                      color:"var(--text)",fontFamily:"'Geist',sans-serif",fontSize:"0.84rem",
                      resize:"vertical",minHeight:80}}/>
                  : <input type="text" defaultValue={def} style={{width:"100%",background:"var(--surface)",
                      border:"1px solid var(--border)",borderRadius:8,padding:"10px 12px",
                      color:"var(--text)",fontFamily:"'Geist',sans-serif",fontSize:"0.84rem"}}/>
                }
              </div>
            ))}
            <label style={{fontSize:"0.62rem",fontWeight:600,color:"var(--muted)",textTransform:"uppercase",
              letterSpacing:"0.08em",marginBottom:8,display:"block"}}>Platforms</label>
            <div className="grid-platforms" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:7,marginBottom:16}}>
              {platforms.map(p=>(
                <div key={p.name} onClick={()=>toggle(p.name)} style={{
                  background:selected.includes(p.name)?"rgba(91,106,240,0.07)":"var(--surface)",
                  border:`1px solid ${selected.includes(p.name)?"var(--accent)":"var(--border)"}`,
                  borderRadius:9,padding:"10px 7px",textAlign:"center",cursor:"pointer",
                  transition:"all 0.15s",position:"relative"}}>
                  {selected.includes(p.name) && (
                    <span style={{position:"absolute",top:5,right:5,width:14,height:14,borderRadius:"50%",
                      background:"var(--accent)",display:"grid",placeItems:"center"}}>
                      <Icon name="check" size={8} color="#fff"/>
                    </span>
                  )}
                  <div style={{display:"grid",placeItems:"center",marginBottom:5}}>
                    <Icon name={p.icon} size={18} color={selected.includes(p.name)?"var(--accent)":"var(--muted)"}/>
                  </div>
                  <div style={{fontSize:"0.7rem",fontWeight:600,
                    color:selected.includes(p.name)?"var(--text)":"var(--muted2)"}}>{p.name}</div>
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
              <BtnPrimary><Icon name="send" size={12} color="#fff"/>Publish Now</BtnPrimary>
              <BtnSecondary><Icon name="calendar" size={12}/>Schedule</BtnSecondary>
              <BtnSecondary><Icon name="save" size={12}/>Save Draft</BtnSecondary>
            </div>
          </div>
 
          <div className="publish-sidebar" style={{background:"var(--surface)",border:"1px solid var(--border)",
            borderRadius:11,padding:17,position:"sticky",top:"calc(var(--nav-h) + 14px)",alignSelf:"start"}}>
            <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3}}>
              <Icon name="sparkles" size={13} color="var(--accent)"/>
              <div style={{fontFamily:"'Sora',sans-serif",fontSize:"0.8rem",fontWeight:700,letterSpacing:"-0.02em"}}>AI Scheduling</div>
            </div>
            <div style={{fontSize:"0.71rem",color:"var(--muted)",marginBottom:13}}>Best times based on your audience</div>
            <div style={{background:"rgba(91,106,240,0.06)",border:"1px solid rgba(91,106,240,0.15)",
              borderRadius:8,padding:10,marginBottom:11}}>
              <div style={{fontSize:"0.61rem",fontWeight:700,color:"var(--accent)",marginBottom:4,
                textTransform:"uppercase",letterSpacing:"0.08em"}}>Recommendation</div>
              <div style={{fontSize:"0.74rem",color:"var(--muted2)",lineHeight:1.6}}>
                Your audience is most active Tue & Fri evenings. Posting at 7 PM IST boosts reach by ~34%.
              </div>
            </div>
            {[["Tuesday","7:00 PM IST","94"],["Friday","6:30 PM IST","91"],
              ["Saturday","3:00 PM IST","83"],["Sunday","2:00 PM IST","78"]].map(([day,time,score])=>(
              <div key={day} style={{display:"flex",alignItems:"center",justifyContent:"space-between",
                padding:"7px 0",borderBottom:"1px solid var(--border)"}}>
                <div>
                  <div style={{fontSize:"0.76rem",fontWeight:500}}>{day}</div>
                  <div style={{fontSize:"0.68rem",color:"var(--muted)"}}>{time}</div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <div style={{width:28,height:2,borderRadius:2,background:"var(--surface2)",overflow:"hidden"}}>
                    <div style={{width:`${score}%`,height:"100%",background:"var(--accent3)",borderRadius:2}}/>
                  </div>
                  <span style={{fontSize:"0.66rem",fontWeight:700,color:"var(--accent3)",width:18}}>{score}</span>
                </div>
              </div>
            ))}
            <BtnPrimary style={{width:"100%",marginTop:13,fontSize:"0.78rem",padding:"9px 12px"}}>
              <Icon name="sparkles" size={12} color="#fff"/>Use AI Schedule
            </BtnPrimary>
          </div>
        </div>
      </div>
    </div>
  );
};
 
// ── AI TOOLS ──
const AIPage = () => {
  const waveH = [70,40,90,55,80,35,65,85,45,70,60,40];
  return (
    <div style={{paddingTop:"var(--nav-h)"}}>
      <div className="wrap pad-page">
        <Tag>AI Tools</Tag>
        <H2 style={{fontSize:"clamp(1.3rem,2.5vw,1.7rem)",marginBottom:5}}>Your AI Creative Suite</H2>
        <p style={{color:"var(--muted2)",fontSize:"0.86rem",marginBottom:26,lineHeight:1.65}}>
          Six intelligent tools trained on creator data to elevate your content.
        </p>
        <div className="grid-2">
          {[
            {icon:"scissors",title:"Highlight Detector",desc:"Analyzes audio, chat activity, and motion to pinpoint your most engaging moments automatically.",
              demo:<div>
                <div style={{fontWeight:600,fontSize:"0.77rem",marginBottom:8}}>3 highlights found</div>
                {[["Kill streak","98"],["Chat hype spike","87"],["Funny moment","82"]].map(([label,score])=>(
                  <div key={label} style={{marginBottom:7}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.69rem",marginBottom:3}}>
                      <span style={{color:"var(--muted2)"}}>{label}</span>
                      <span style={{color:"var(--muted2)",fontWeight:600}}>{score}</span>
                    </div>
                    <div style={{height:2,borderRadius:2,background:"var(--border)",overflow:"hidden"}}>
                      <div style={{width:`${score}%`,height:"100%",background:"var(--accent)",borderRadius:2}}/>
                    </div>
                  </div>
                ))}
              </div>},
            {icon:"mic",title:"Audio Enhancer",desc:"Real-time noise suppression, voice clarity boost, and dynamic EQ trained on professional streams.",
              demo:<div>
                <div style={{fontWeight:600,fontSize:"0.77rem",marginBottom:8}}>Live Processing</div>
                <div style={{display:"flex",alignItems:"center",gap:2,height:30}}>
                  {waveH.map((h,i)=>(
                    <div key={i} style={{width:4,height:`${h}%`,borderRadius:4,
                      background:"var(--accent)",opacity:0.65,
                      animation:`wave ${0.9+i*0.05}s ${i*0.08}s ease infinite`}}/>
                  ))}
                </div>
                <div style={{marginTop:6,fontSize:"0.67rem",color:"var(--accent3)",fontWeight:500}}>Noise removed · EQ: +2dB clarity boost</div>
              </div>},
            {icon:"fileText",title:"Script Writer",desc:"Generate hooks, intros, stream plans, and video scripts based on your top performers.",
              demo:<div>
                <div style={{fontWeight:600,fontSize:"0.77rem",marginBottom:7}}>Generated Hook</div>
                <div style={{fontSize:"0.79rem",lineHeight:1.65,color:"var(--muted2)"}}>
                  "What if I told you this one clip changed my entire ranked strategy? Stick around — because it changed everything..."
                </div>
              </div>},
            {icon:"image",title:"Thumbnail AI",desc:"Creates click-optimized thumbnails from your video frames and predicts CTR before you publish.",
              demo:<div>
                <div style={{fontWeight:600,fontSize:"0.77rem",marginBottom:8}}>CTR Prediction</div>
                <div style={{display:"flex",gap:7}}>
                  {[["Variant A","8.4%",false],["Variant B ★","11.2%",true]].map(([label,val,win])=>(
                    <div key={label} style={{flex:1,background:"rgba(255,255,255,0.03)",
                      border:`1px solid ${win?"rgba(0,212,138,0.28)":"var(--border)"}`,
                      borderRadius:7,padding:9,textAlign:"center"}}>
                      <div style={{fontSize:"0.6rem",color:"var(--muted)",marginBottom:3,
                        textTransform:"uppercase",letterSpacing:"0.04em"}}>{label}</div>
                      <div style={{fontFamily:"'Sora',sans-serif",fontSize:"1.1rem",fontWeight:800,
                        color:win?"var(--accent3)":"var(--muted2)"}}>{val}</div>
                    </div>
                  ))}
                </div>
              </div>},
          ].map((card,i)=>(
            <div key={i} style={{background:"var(--surface)",border:"1px solid var(--border)",
              borderRadius:13,padding:21,transition:"transform 0.2s,border-color 0.2s"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.borderColor="var(--border-bright)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.borderColor="var(--border)"}}>
              <div style={{width:37,height:37,borderRadius:9,background:"rgba(255,255,255,0.04)",
                border:"1px solid var(--border)",display:"grid",placeItems:"center",marginBottom:11}}>
                <Icon name={card.icon} size={16}/>
              </div>
              <div style={{fontFamily:"'Sora',sans-serif",fontSize:"0.88rem",fontWeight:700,
                marginBottom:6,letterSpacing:"-0.02em"}}>{card.title}</div>
              <div style={{fontSize:"0.82rem",color:"var(--muted2)",lineHeight:1.65,marginBottom:13}}>{card.desc}</div>
              <div style={{background:"var(--surface2)",border:"1px solid var(--border)",
                borderRadius:8,padding:12,fontSize:"0.82rem",color:"var(--muted)"}}>{card.demo}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
 
// ── PRICING ──
const PricingPage = () => (
  <div style={{paddingTop:"var(--nav-h)"}}>
    <div className="wrap pad-page" style={{textAlign:"center"}}>
      <Tag>Pricing</Tag>
      <H2 style={{fontSize:"clamp(1.6rem,3.2vw,2.6rem)",marginBottom:10}}>Simple, transparent pricing.</H2>
      <p style={{color:"var(--muted2)",fontSize:"0.86rem",maxWidth:360,margin:"0 auto 34px",lineHeight:1.7}}>
        Start free. Scale when you grow. Cancel anytime.
      </p>
      <div className="pricing-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",
        gap:13,maxWidth:800,margin:"0 auto",textAlign:"left"}}>
        {[
          {tier:"Starter",price:"₹0",desc:"Perfect for new creators just starting out.",
            features:["5 hrs recording / month","10 AI clips / month","Basic audio enhancement","2 platform publishing"],
            dim:["Advanced analytics","AI Script Writer","Priority support"],featured:false},
          {tier:"Pro",price:"₹799",desc:"For growing creators who need the full AI toolkit.",
            features:["Unlimited recording","Unlimited AI clips","Advanced audio AI","All 6 platforms","Full analytics suite","AI Script Writer"],
            dim:["Dedicated support"],featured:true},
          {tier:"Agency",price:"₹2,499",desc:"For agencies and professional creator studios.",
            features:["Everything in Pro","Up to 10 team members","White-label exports","Revenue Intelligence AI","API access","Dedicated support"],
            dim:[],featured:false},
        ].map((plan,i)=>(
          <div key={i} style={{background:plan.featured?"rgba(91,106,240,0.06)":"var(--surface)",
            border:`1px solid ${plan.featured?"var(--accent)":"var(--border)"}`,
            borderRadius:15,padding:"22px 18px",position:"relative",
            boxShadow:plan.featured?"0 0 40px rgba(91,106,240,0.1)":"none",
            transition:"transform 0.2s"}}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"}
            onMouseLeave={e=>e.currentTarget.style.transform=""}>
            {plan.featured && (
              <div style={{position:"absolute",top:-10,left:"50%",transform:"translateX(-50%)",
                background:"var(--accent)",color:"#fff",fontSize:"0.58rem",fontWeight:700,
                letterSpacing:"0.08em",textTransform:"uppercase",padding:"3px 11px",
                borderRadius:4,whiteSpace:"nowrap"}}>Most Popular</div>
            )}
            <div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",
              color:plan.featured?"var(--accent)":"var(--muted)",marginBottom:7}}>{plan.tier}</div>
            <div style={{display:"flex",alignItems:"baseline",gap:3,marginBottom:5}}>
              <span style={{fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:"2.2rem",lineHeight:1}}>{plan.price}</span>
              <span style={{fontSize:"0.75rem",color:"var(--muted)"}}> / mo</span>
            </div>
            <div style={{fontSize:"0.76rem",color:"var(--muted2)",marginBottom:16,lineHeight:1.6}}>{plan.desc}</div>
            <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:7,marginBottom:20}}>
              {plan.features.map(f=>(
                <li key={f} style={{display:"flex",alignItems:"center",gap:7,fontSize:"0.78rem"}}>
                  <Icon name="check" size={11} color="var(--accent3)"/>
                  {f}
                </li>
              ))}
              {plan.dim.map(f=>(
                <li key={f} style={{display:"flex",alignItems:"center",gap:7,fontSize:"0.78rem",color:"var(--muted)"}}>
                  <Icon name="minus" size={11}/>
                  {f}
                </li>
              ))}
            </ul>
            {plan.featured
              ? <BtnPrimary style={{width:"100%"}}>Start 14-day Free Trial</BtnPrimary>
              : <BtnSecondary style={{width:"100%"}}>{plan.tier==="Starter"?"Get Started Free":"Contact Sales"}</BtnSecondary>
            }
          </div>
        ))}
      </div>
    </div>
  </div>
);
 
// ── STUDIO ──
const StudioPage = () => (
  <div style={{paddingTop:"var(--nav-h)"}}>
    <div className="studio-grid" style={{borderTop:"1px solid var(--border)"}}>
      <div className="studio-sidebar-left" style={{borderRight:"1px solid var(--border)",
        padding:"13px 9px",overflowY:"auto",background:"var(--bg)"}}>
        <div style={{fontSize:"0.61rem",fontWeight:700,textTransform:"uppercase",
          letterSpacing:"0.1em",color:"var(--muted)",marginBottom:8}}>Media Library</div>
        {[["film","Stream_2026-02-17.mp4","3h 42m · 4.2 GB"],
          ["video","VOD_highlight_reel.mp4","12m 08s"],
          ["music","bg_music_lofi.mp3","Audio · 24 MB"],
          ["image","overlay_vtuber.png","Overlay · 2.4 MB"]
        ].map(([ic,name,meta])=>(
          <div key={name} style={{display:"flex",alignItems:"center",gap:8,background:"var(--surface)",
            border:"1px solid var(--border)",borderRadius:8,padding:"7px 9px",marginBottom:5,
            cursor:"pointer",transition:"border-color 0.15s"}}
            onMouseEnter={e=>e.currentTarget.style.borderColor="var(--border-bright)"}
            onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border)"}>
            <div style={{width:36,height:26,borderRadius:5,background:"var(--surface2)",
              border:"1px solid var(--border)",display:"grid",placeItems:"center",flexShrink:0}}>
              <Icon name={ic} size={12}/>
            </div>
            <div style={{minWidth:0}}>
              <div style={{fontSize:"0.71rem",fontWeight:500,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{name}</div>
              <div style={{fontSize:"0.61rem",color:"var(--muted)",marginTop:1}}>{meta}</div>
            </div>
          </div>
        ))}
      </div>
 
      <div style={{background:"#050608",display:"flex",flexDirection:"column"}}>
        <div style={{height:46,background:"var(--surface2)",borderBottom:"1px solid var(--border)",
          display:"flex",alignItems:"center",gap:5,padding:"0 13px",overflowX:"auto",flexShrink:0}}>
          {[["play","Preview",true],["scissors","Cut"],["mic","Audio"],["fileText","Captions"],["cpu","AI Edit"]].map(([ic,label,active])=>(
            <button key={label} style={{height:28,padding:"0 9px",borderRadius:6,
              display:"flex",alignItems:"center",gap:5,flexShrink:0,
              background:active?"var(--accent)":"var(--surface)",
              border:`1px solid ${active?"var(--accent)":"var(--border)"}`,
              color:active?"#fff":"var(--muted)",fontFamily:"'Geist',sans-serif",
              fontSize:"0.72rem",fontWeight:500,cursor:"pointer"}}>
              <Icon name={ic} size={11} color={active?"#fff":"var(--muted)"}/>
              {label}
            </button>
          ))}
          <button style={{marginLeft:"auto",height:28,padding:"0 11px",borderRadius:6,flexShrink:0,
            background:"var(--accent2)",border:"none",color:"#fff",fontFamily:"'Geist',sans-serif",
            fontSize:"0.7rem",fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",
            gap:5,letterSpacing:"0.06em"}}>
            <span style={{width:5,height:5,borderRadius:"50%",background:"#fff",
              animation:"pulse 1.5s infinite",display:"inline-block"}}/>
            REC
          </button>
        </div>
 
        <div style={{flex:1,display:"grid",placeItems:"center",position:"relative",padding:20}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:11,textAlign:"center"}}>
            <div style={{width:50,height:50,borderRadius:11,background:"var(--surface2)",
              border:"1px solid var(--border)",display:"grid",placeItems:"center"}}>
              <Icon name="upload" size={20}/>
            </div>
            <div>
              <div style={{fontFamily:"'Sora',sans-serif",fontWeight:700,fontSize:"0.88rem",
                color:"var(--text)",marginBottom:3,letterSpacing:"-0.02em"}}>Drop media or select from library</div>
              <div style={{fontSize:".76rem",color:"var(--muted)"}}>Supports MP4, MOV, WebM, MKV</div>
            </div>
            <BtnPrimary style={{fontSize:".76rem",padding:"8px 15px"}}>
              <Icon name="upload" size={12} color="#fff"/>Import Media
            </BtnPrimary>
          </div>
          <div style={{position:"absolute",top:12,left:12,background:"rgba(240,79,106,0.88)",
            borderRadius:5,padding:"2px 8px",fontSize:".61rem",fontWeight:700,
            display:"flex",alignItems:"center",gap:5,letterSpacing:"0.08em"}}>
            <span style={{width:5,height:5,background:"#fff",borderRadius:"50%",
              display:"inline-block",animation:"pulse 1.5s infinite"}}/>
            LIVE
          </div>
        </div>
 
        <div style={{height:110,borderTop:"1px solid var(--border)",background:"var(--surface)",
          padding:"9px 13px",flexShrink:0}}>
          <div style={{fontSize:"0.61rem",fontWeight:600,color:"var(--muted)",
            textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:6}}>Timeline</div>
          {[["Video","91,106,240"],["Audio","0,212,138"],["Highlights","240,79,106"]].map(([track,rgb])=>(
            <div key={track} style={{height:22,borderRadius:5,marginBottom:4,position:"relative",
              display:"flex",alignItems:"center",background:`rgba(${rgb},0.05)`,
              border:`1px solid rgba(${rgb},0.11)`}}>
              <span style={{position:"absolute",left:7,fontSize:"0.61rem",fontWeight:600,
                color:`rgba(${rgb},0.55)`,zIndex:1}}>{track}</span>
              <div style={{position:"absolute",left:0,width:"40%",height:"100%",borderRadius:5,
                background:`rgba(${rgb},0.17)`,borderRight:`1px solid rgba(${rgb},0.22)`}}/>
            </div>
          ))}
        </div>
      </div>
 
      <div className="studio-sidebar-right" style={{padding:"13px 11px",overflowY:"auto",
        borderLeft:"1px solid var(--border)",background:"var(--bg)",display:"flex",
        flexDirection:"column",gap:7}}>
        <div style={{fontSize:"0.61rem",fontWeight:700,textTransform:"uppercase",
          letterSpacing:"0.1em",color:"var(--muted)",marginBottom:4}}>AI Actions</div>
        <BtnPrimary style={{fontSize:".75rem",padding:"9px 10px",borderRadius:8}}>
          <Icon name="sparkles" size={12} color="#fff"/>Auto Generate Clips
        </BtnPrimary>
        <BtnSecondary style={{fontSize:".75rem",padding:"8px 10px",borderRadius:8}}>
          <Icon name="mic" size={12}/>Enhance Audio
        </BtnSecondary>
        <BtnSecondary style={{fontSize:".75rem",padding:"8px 10px",borderRadius:8}}>
          <Icon name="fileText" size={12}/>Generate Captions
        </BtnSecondary>
      </div>
    </div>
  </div>
);
 
// ── APP ROOT ──
export default function App() {
  const [page, setPage] = useState("home");
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({x:0,y:0});
  const ring = useRef({x:0,y:0});
 
  useEffect(()=>{
    const move = e => {
      mouse.current = {x:e.clientX,y:e.clientY};
      if(cursorRef.current) cursorRef.current.style.transform=`translate(${e.clientX-4}px,${e.clientY-4}px)`;
    };
    window.addEventListener("mousemove",move);
    let id;
    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x)*0.1;
      ring.current.y += (mouse.current.y - ring.current.y)*0.1;
      if(ringRef.current) ringRef.current.style.transform=`translate(${ring.current.x-13}px,${ring.current.y-13}px)`;
      id = requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener("mousemove",move); cancelAnimationFrame(id); };
  },[]);
 
  useEffect(()=>{ window.scrollTo(0,0); },[page]);
 
  const pages = {
    home:<HomePage setPage={setPage}/>, studio:<StudioPage/>,
    analytics:<AnalyticsPage/>, publish:<PublishPage/>, ai:<AIPage/>, pricing:<PricingPage/>
  };
 
  return (
    <>
      <style>{styles}</style>
      <div ref={cursorRef} className="hide-mobile" style={{width:8,height:8,background:"var(--accent)",
        borderRadius:"50%",position:"fixed",top:0,left:0,pointerEvents:"none",zIndex:9999,mixBlendMode:"screen"}}/>
      <div ref={ringRef} className="hide-mobile" style={{width:26,height:26,
        border:"1px solid rgba(91,106,240,0.4)",borderRadius:"50%",position:"fixed",
        top:0,left:0,pointerEvents:"none",zIndex:9998}}/>
      <Nav page={page} setPage={setPage}/>
      {pages[page]}
    </>
  );
}