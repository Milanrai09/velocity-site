"use client"

import { useState, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');`;

const css = `
  @keyframes shimmer { 0% { background-position:-200% center; } 100% { background-position:200% center; } }
  @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0;} }
  @keyframes pulseGlow { 0%,100%{box-shadow:0 0 20px rgba(0,229,255,0.3);} 50%{box-shadow:0 0 40px rgba(0,229,255,0.5);} }
  .gradient-text {
    background: linear-gradient(135deg, #00e5ff 0%, #ffffff 50%, #00e5ff 100%);
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; animation: shimmer 4s linear infinite;
  }
  .cta-btn { transition: transform 0.15s; animation: pulseGlow 3s ease-in-out infinite; }
  .cta-btn:hover { transform: translateY(-2px); }
  .outline-btn { transition: border-color 0.15s, background 0.15s; }
  .outline-btn:hover { border-color: rgba(255,255,255,0.4) !important; background: #131318 !important; }
  .fw-card { transition: border-color 0.15s, background 0.15s; }
  .fw-card:hover { border-color: #ffffff1a !important; background: #131318 !important; }
  @media (max-width: 768px) {
    .step-row { grid-template-columns: 1fr !important; gap: 24px !important; }
    .step-text, .step-code { order: unset !important; }
    .log-grid { grid-template-columns: 1fr !important; }
    .fw-grid { grid-template-columns: 1fr 1fr !important; }
  }
  @media (max-width: 480px) { .fw-grid { grid-template-columns: 1fr !important; } }
`;

const STEPS = [
  {
    num:"01", icon:"🔗",
    title:"Connect Your Repository",
    desc:"Authenticate with GitHub and select the repo you want to deploy. Velocity requests only the minimum permissions needed.",
    code:`# Or use the Velocity CLI
npx velocity-cli login
npx velocity-cli link`,
  },
  {
    num:"02", icon:"⚙️",
    title:"Configure Your Project",
    desc:"Velocity auto-detects your framework and fills in sensible defaults. Override the build command, output directory, or Node version if needed.",
    code:`{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDir": ".next",
  "nodeVersion": "20.x"
}`,
  },
  {
    num:"03", icon:"🔐",
    title:"Add Environment Variables",
    desc:"Securely add your secrets before the first deploy. All values are encrypted at rest and injected at build time — never exposed in logs.",
    code:`DATABASE_URL=postgresql://...
NEXT_PUBLIC_API_URL=https://api.myapp.com
SUPABASE_SERVICE_ROLE_KEY=eyJ...
AWS_ACCESS_KEY_ID=AKIA...`,
  },
  {
    num:"04", icon:"🚀",
    title:"Deploy",
    desc:"Click Deploy or push to your connected branch. Watch the real-time build log as Velocity installs, builds, and ships your app globally.",
    code:`git push origin main

→ Velocity: Deployment triggered
→ Build queued on AWS ECS...
✓ Live in 18.2s`,
  },
];

const LOG_LINES = [
  { text:"[12:04:01] Cloning repository...",            type:"info" },
  { text:"[12:04:02] Detected: Next.js 15",             type:"success" },
  { text:"[12:04:02] Node.js v20.11.0",                 type:"info" },
  { text:"[12:04:03] Installing dependencies (npm ci)", type:"info" },
  { text:"[12:04:08] ✓ 847 packages installed",         type:"success" },
  { text:"[12:04:08] Running: npm run build",           type:"info" },
  { text:"[12:04:10]   ▲ Next.js 15.0.3",              type:"dim" },
  { text:"[12:04:10]   Creating an optimized build...", type:"dim" },
  { text:"[12:04:17]   ✓ Compiled successfully",        type:"success" },
  { text:"[12:04:17]   Route (app)    Size   First Load JS", type:"dim" },
  { text:"[12:04:17]   ○ /            5.2 kB  102 kB",  type:"dim" },
  { text:"[12:04:17]   ○ /features    4.8 kB   98 kB",  type:"dim" },
  { text:"[12:04:17]   ○ /deploy      6.1 kB  104 kB",  type:"dim" },
  { text:"[12:04:18] Uploading artifacts to S3...",     type:"info" },
  { text:"[12:04:19] ✓ 143 files uploaded",             type:"success" },
  { text:"[12:04:19] Invalidating CloudFront cache...", type:"info" },
  { text:"[12:04:20] ✓ CDN invalidated (14 edge locations)", type:"success" },
  { text:"[12:04:20] ──────────────────────────────────",     type:"dim" },
  { text:"[12:04:20] ⚡ Deployment complete in 18.2s",  type:"accent" },
  { text:"[12:04:20] 🌍 https://my-app.velocity.app",   type:"accent" },
];

const colorMap = { info:"#a0a0b0", success:"#00ff88", dim:"#55556a", accent:"#00e5ff", error:"#ff4466" };

const FRAMEWORKS = [
  { name:"Next.js",      logo:"▲" },
  { name:"React (Vite)", logo:"⚡" },
  { name:"React (CRA)",  logo:"⚛" },
  { name:"Remix",        logo:"💿" },
  { name:"Astro",        logo:"🚀" },
  { name:"Gatsby",       logo:"🔮" },
];

const FAQS = [
  { q:"Do I need an AWS account?",      a:"Yes — Velocity deploys to your own AWS account so you retain full control. Setup takes ~10 minutes with our CDK scripts." },
  { q:"Is Velocity really free?",       a:"Velocity is MIT-licensed and free. You pay your own AWS and Aiven bills — significantly cheaper than managed platforms at scale." },
  { q:"How does authentication work?",  a:"Velocity uses Supabase Auth. GitHub OAuth is recommended, but any Supabase-supported provider works." },
  { q:"Can I deploy monorepos?",        a:"Monorepo detection is on the roadmap. Currently each app can be deployed as a separate Velocity project pointing to the same repo." },
  { q:"What regions are supported?",    a:"Any region supported by AWS ECS and S3. CloudFront then serves your app from 400+ edge locations globally." },
];

function LiveLog() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= LOG_LINES.length) return;
    const t = setTimeout(() => setVisible(v => v + 1), visible < 4 ? 400 : visible < 8 ? 280 : 190);
    return () => clearTimeout(t);
  }, [visible]);

  const done = visible >= LOG_LINES.length;

  return (
    <div style={{ background:"#0c0c10", border:"1px solid #ffffff1a", borderRadius:12, overflow:"hidden", boxShadow:"0 0 40px rgba(0,229,255,0.06), 0 32px 64px rgba(0,0,0,0.5)" }}>
      <div style={{ padding:"12px 16px", borderBottom:"1px solid #ffffff0f", display:"flex", alignItems:"center", justifyContent:"space-between", background:"#131318" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ display:"flex", gap:6 }}>
            {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width:10, height:10, borderRadius:"50%", background:c }} />)}
          </div>
          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#55556a" }}>build log — my-nextjs-app</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background: done ? "#00ff88" : "#00e5ff" }} />
          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#55556a" }}>{done ? "complete" : "building..."}</span>
        </div>
      </div>
      <div style={{ padding:16, height:340, overflowY:"auto", fontFamily:"'JetBrains Mono',monospace", fontSize:12 }}>
        {LOG_LINES.slice(0, visible).map((line, i) => (
          <div key={i} style={{ color:colorMap[line.type], lineHeight:1.7 }}>{line.text}</div>
        ))}
        {!done && <span style={{ color:"#00e5ff", animation:"blink 1s step-end infinite" }}>▋</span>}
      </div>
    </div>
  );
}

function FAQ({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom:"1px solid #ffffff0f" }}>
      <button onClick={() => setOpen(!open)} style={{ width:"100%", background:"none", border:"none", cursor:"pointer", padding:"20px 0", display:"flex", justifyContent:"space-between", alignItems:"center", textAlign:"left" }}>
        <span style={{ fontSize:15, fontWeight:600, color:"#f4f4f6", fontFamily:"'Syne',sans-serif" }}>{q}</span>
        <span style={{ color:"#00e5ff", fontSize:20, transition:"transform 0.2s", transform: open ? "rotate(45deg)" : "none", flexShrink:0, marginLeft:16 }}>+</span>
      </button>
      <div style={{ maxHeight: open ? 160 : 0, overflow:"hidden", transition:"max-height 0.3s ease" }}>
        <p style={{ fontSize:14, color:"#a0a0b0", lineHeight:1.7, paddingBottom:20 }}>{a}</p>
      </div>
    </div>
  );
}

export default function DeploySection() {
  return (
    <div style={{ background:"#050507", color:"#f4f4f6", fontFamily:"'Syne',sans-serif", position:"relative", overflow:"hidden" }}>
      <style>{FONTS + css}</style>

      {/* Grid bg */}
      <div style={{ position:"absolute", inset:0, zIndex:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />

      <div style={{ position:"relative", zIndex:1 }}>

        {/* HEADER */}
        <section style={{ padding:"80px 24px 56px", textAlign:"center" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 14px", borderRadius:100, border:"1px solid #00ff8844", background:"rgba(0,255,136,0.08)", marginBottom:22 }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:"#00ff88", display:"inline-block" }} />
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#00ff88", letterSpacing:"0.08em" }}>deploy — 4 steps</span>
          </div>
          <h1 style={{ fontSize:"clamp(36px,6vw,60px)", fontWeight:800, letterSpacing:"-0.04em", lineHeight:1.05, marginBottom:16, maxWidth:760, margin:"0 auto 16px" }}>
            From code to live URL{" "}<span className="gradient-text">in under 2 minutes.</span>
          </h1>
          <p style={{ fontSize:18, color:"#a0a0b0", maxWidth:500, margin:"0 auto", lineHeight:1.65 }}>
            Follow the steps below to ship your first app on Velocity. No DevOps experience required.
          </p>
        </section>

        {/* STEPS */}
        <section style={{ padding:"32px 24px 72px", maxWidth:1100, margin:"0 auto" }}>
          {STEPS.map((step, i) => (
            <div key={i} className="step-row" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"center", padding:"56px 0", borderBottom: i < 3 ? "1px solid #ffffff0f" : "none" }}>
              <div className="step-text" style={{ order: i % 2 === 0 ? 0 : 1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:18 }}>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#00e5ff", background:"rgba(0,229,255,0.1)", border:"1px solid rgba(0,229,255,0.3)", padding:"4px 10px", borderRadius:4, letterSpacing:"0.1em" }}>STEP {step.num}</span>
                  <span style={{ fontSize:22 }}>{step.icon}</span>
                </div>
                <h2 style={{ fontSize:"clamp(22px,3vw,32px)", fontWeight:800, letterSpacing:"-0.03em", marginBottom:12, lineHeight:1.15 }}>{step.title}</h2>
                <p style={{ fontSize:16, color:"#a0a0b0", lineHeight:1.7, maxWidth:420 }}>{step.desc}</p>
              </div>
              <div className="step-code" style={{ order: i % 2 === 0 ? 1 : 0 }}>
                <div style={{ background:"#0c0c10", border:"1px solid #ffffff1a", borderRadius:10, overflow:"hidden" }}>
                  <div style={{ padding:"10px 16px", borderBottom:"1px solid #ffffff0f", background:"#131318", display:"flex", gap:6 }}>
                    {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width:10, height:10, borderRadius:"50%", background:c }} />)}
                  </div>
                  <pre style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:13, lineHeight:1.8, color:"#a0a0b0", padding:20, margin:0, overflowX:"auto", whiteSpace:"pre-wrap" }}>{step.code}</pre>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* LIVE LOG */}
        <section style={{ borderTop:"1px solid #ffffff0f", padding:"72px 24px", background:"#0c0c10" }}>
          <div className="log-grid" style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
            <div>
              <p style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#00e5ff", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:12 }}>Real-time logs</p>
              <h2 style={{ fontSize:"clamp(24px,3.5vw,40px)", fontWeight:800, letterSpacing:"-0.03em", lineHeight:1.1, marginBottom:16 }}>Watch your deployment happen live.</h2>
              <p style={{ fontSize:16, color:"#a0a0b0", lineHeight:1.7, marginBottom:24 }}>Powered by Socket.io, every line of your build is streamed directly to your browser. No polling, no page refreshes.</p>
              {["Dependency install progress","Build compiler output","Upload & CDN status","Deployment URL on completion"].map(item => (
                <div key={item} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                  <span style={{ color:"#00ff88", fontSize:14 }}>✓</span>
                  <span style={{ fontSize:14, color:"#a0a0b0" }}>{item}</span>
                </div>
              ))}
            </div>
            <LiveLog />
          </div>
        </section>

        {/* FRAMEWORKS */}
        <section style={{ padding:"72px 24px", borderTop:"1px solid #ffffff0f" }}>
          <div style={{ maxWidth:900, margin:"0 auto", textAlign:"center" }}>
            <h2 style={{ fontSize:"clamp(24px,3vw,36px)", fontWeight:800, letterSpacing:"-0.03em", marginBottom:10 }}>Supported frameworks</h2>
            <p style={{ color:"#a0a0b0", fontSize:15, marginBottom:40 }}>Velocity detects and configures these frameworks automatically.</p>
            <div className="fw-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
              {FRAMEWORKS.map(fw => (
                <div key={fw.name} className="fw-card" style={{ padding:"20px 24px", border:"1px solid #ffffff0f", borderRadius:10, background:"#0c0c10", display:"flex", alignItems:"center", gap:14 }}>
                  <span style={{ fontSize:22 }}>{fw.logo}</span>
                  <div>
                    <div style={{ fontSize:14, fontWeight:600 }}>{fw.name}</div>
                    <div style={{ fontSize:12, color:"#00ff88", fontFamily:"'JetBrains Mono',monospace", marginTop:2 }}>supported</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ borderTop:"1px solid #ffffff0f", padding:"72px 24px", background:"#0c0c10" }}>
          <div style={{ maxWidth:720, margin:"0 auto" }}>
            <h2 style={{ fontSize:"clamp(24px,3vw,36px)", fontWeight:800, letterSpacing:"-0.03em", marginBottom:40, textAlign:"center" }}>Frequently asked</h2>
            {FAQS.map((faq, i) => <FAQ key={i} q={faq.q} a={faq.a} />)}
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding:"100px 24px", textAlign:"center", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:700, height:400, background:"radial-gradient(ellipse,rgba(0,229,255,0.06) 0%,transparent 70%)", pointerEvents:"none" }} />
          <div style={{ position:"relative" }}>
            <h2 style={{ fontSize:"clamp(30px,5vw,52px)", fontWeight:800, letterSpacing:"-0.04em", lineHeight:1.1, marginBottom:16 }}>
              Your app, live in{" "}<span style={{ color:"#00e5ff" }}>18 seconds.</span>
            </h2>
            <p style={{ color:"#a0a0b0", fontSize:17, marginBottom:36, maxWidth:420, margin:"0 auto 36px" }}>Join developers who've left managed platforms behind.</p>
            <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="cta-btn" style={{ padding:"14px 28px", background:"#00e5ff", color:"#000", borderRadius:8, fontSize:15, fontWeight:700, textDecoration:"none", display:"inline-flex", alignItems:"center", gap:8 }}>
                ⭐ Star on GitHub
              </a>
              <a href="#features" className="outline-btn" style={{ padding:"14px 28px", border:"1px solid #ffffff1a", color:"#f4f4f6", borderRadius:8, fontSize:15, fontWeight:600, textDecoration:"none", background:"transparent" }}>
                Read the docs
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}