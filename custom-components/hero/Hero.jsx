"use client"
import { useState, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');`;

const css = `
  @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes shimmer { 0% { background-position:-200% center; } 100% { background-position:200% center; } }
  @keyframes pulseGlow { 0%,100% { box-shadow:0 0 20px rgba(0,229,255,0.3); } 50% { box-shadow:0 0 40px rgba(0,229,255,0.5); } }
  .gradient-text {
    background: linear-gradient(135deg, #00e5ff 0%, #ffffff 50%, #00e5ff 100%);
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; animation: shimmer 4s linear infinite;
  }
  .fade-up-1 { animation: fadeUp 0.6s ease 0.1s both; }
  .fade-up-2 { animation: fadeUp 0.6s ease 0.2s both; }
  .fade-up-3 { animation: fadeUp 0.6s ease 0.3s both; }
  .fade-up-4 { animation: fadeUp 0.6s ease 0.4s both; }
  .fade-up-5 { animation: fadeUp 0.6s ease 0.5s both; }
  .cta-btn { transition: transform 0.15s, box-shadow 0.15s; animation: pulseGlow 3s ease-in-out infinite; }
  .cta-btn:hover { transform: translateY(-3px); }
  .gh-btn { transition: border-color 0.15s, background 0.15s; }
  .gh-btn:hover { border-color: rgba(255,255,255,0.4) !important; background: #131318 !important; }
  @media (max-width: 900px) { .hero-grid { grid-template-columns: 1fr !important; } }
`;

const TERMINAL_LINES = [
  { text: "$ git push origin main",               color: "#a0a0b0", delay: 0 },
  { text: "→ Velocity detected: Next.js 15",      color: "#00e5ff", delay: 600 },
  { text: "→ Installing dependencies...",          color: "#55556a", delay: 1100 },
  { text: "→ Running build...",                    color: "#55556a", delay: 1600 },
  { text: "✓ Build completed in 12.4s",            color: "#00ff88", delay: 2200 },
  { text: "✓ Uploading to S3...",                  color: "#00ff88", delay: 2700 },
  { text: "✓ CDN invalidated globally",            color: "#00ff88", delay: 3100 },
  { text: "⚡ Live → https://my-app.velocity.app", color: "#00e5ff", delay: 3600 },
];

function TerminalWindow() {
  const [visible, setVisible] = useState([]);
  const [cursor, setCursor] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timers = TERMINAL_LINES.map((l, i) =>
      setTimeout(() => setVisible(v => [...v, i]), l.delay)
    );
    const reset = setTimeout(() => { setVisible([]); setTick(t => t + 1); }, 7000);
    const blink = setInterval(() => setCursor(c => !c), 530);
    return () => { timers.forEach(clearTimeout); clearTimeout(reset); clearInterval(blink); };
  }, [tick]);

  return (
    <div style={{ background:"#0c0c10", border:"1px solid #ffffff1a", borderRadius:12, overflow:"hidden", boxShadow:"0 0 60px rgba(0,229,255,0.08), 0 40px 80px rgba(0,0,0,0.6)", maxWidth:520, width:"100%" }}>
      <div style={{ padding:"12px 16px", borderBottom:"1px solid #ffffff0f", display:"flex", alignItems:"center", gap:8, background:"#131318" }}>
        <div style={{ display:"flex", gap:6 }}>
          {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width:11, height:11, borderRadius:"50%", background:c }} />)}
        </div>
        <span style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:12, color:"#55556a", marginLeft:8 }}>velocity — deploy</span>
      </div>
      <div style={{ padding:"20px 20px 24px", minHeight:240 }}>
        {TERMINAL_LINES.map((line, i) => (
          <div key={i} style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:13, lineHeight:1.8, color: visible.includes(i) ? line.color : "transparent", transition:"color 0.25s ease" }}>
            {line.text}
          </div>
        ))}
        <span style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:13, color:"#00e5ff", opacity: cursor ? 1 : 0, transition:"opacity 0.1s" }}>▋</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <div style={{ background:"#050507", color:"#f4f4f6", fontFamily:"'Syne', sans-serif", position:"relative", overflow:"hidden" }}>
      <style>{FONTS + css}</style>

      {/* Grid bg */}
      <div style={{ position:"absolute", inset:0, zIndex:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize:"60px 60px" }} />
      {/* Glow orb */}
      <div style={{ position:"absolute", top:-200, left:"50%", transform:"translateX(-50%)", width:800, height:600, background:"radial-gradient(ellipse, rgba(0,229,255,0.06) 0%, transparent 70%)", pointerEvents:"none", zIndex:0 }} />

      <section style={{ position:"relative", zIndex:1, padding:"100px 24px 100px", maxWidth:1200, margin:"0 auto" }}>
        <div className="hero-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>

          {/* Left */}
          <div>
            <div className="fade-up-1" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 14px", borderRadius:100, border:"1px solid rgba(0,229,255,0.3)", background:"rgba(0,229,255,0.08)", marginBottom:28 }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#00e5ff", display:"inline-block" }} />
              <span style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:12, color:"#00e5ff", letterSpacing:"0.08em" }}>v1.0 — Open Source</span>
            </div>

            <h1 className="fade-up-2" style={{ fontSize:"clamp(40px, 6vw, 72px)", fontWeight:800, lineHeight:1.05, letterSpacing:"-0.04em", marginBottom:24 }}>
              Deploy at the{" "}
              <span className="gradient-text">speed of thought.</span>
            </h1>

            <p className="fade-up-3" style={{ fontSize:18, lineHeight:1.7, color:"#a0a0b0", maxWidth:460, marginBottom:40 }}>
              Velocity is the open-source deployment platform built for React & Next.js teams. Push code, get a live URL. Own your infrastructure.
            </p>

            <div className="fade-up-4" style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <a href="#deploy" className="cta-btn" style={{ padding:"14px 28px", background:"#00e5ff", color:"#000", borderRadius:8, fontSize:15, fontWeight:700, textDecoration:"none", display:"inline-flex", alignItems:"center", gap:8 }}>
                Start Deploying <span>→</span>
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="gh-btn" style={{ padding:"14px 28px", background:"transparent", color:"#f4f4f6", borderRadius:8, border:"1px solid #ffffff1a", fontSize:15, fontWeight:600, textDecoration:"none", display:"inline-flex", alignItems:"center", gap:8 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                View on GitHub
              </a>
            </div>

            <p className="fade-up-5" style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:12, color:"#55556a", marginTop:24 }}>
              MIT License · Next.js · AWS · Supabase · Aiven
            </p>
          </div>

          {/* Right — Terminal */}
          <div style={{ display:"flex", justifyContent:"center" }}>
            <TerminalWindow />
          </div>

        </div>
      </section>
    </div>
  );
}