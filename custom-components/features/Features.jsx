"use client"

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');`;

const css = `
  @keyframes shimmer { 0% { background-position:-200% center; } 100% { background-position:200% center; } }
  .gradient-text {
    background: linear-gradient(135deg, #00e5ff 0%, #ffffff 50%, #00e5ff 100%);
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; animation: shimmer 4s linear infinite;
  }
  .feat-card { transition: border-color 0.2s, transform 0.2s, background 0.2s; cursor: default; }
  .feat-card:hover { transform: translateY(-2px); background: #131318 !important; }
  .compare-row { transition: background 0.15s; }
  @media (max-width: 640px) { .features-2col { grid-template-columns: 1fr !important; } }
`;

const SECTIONS = [
  {
    category: "Deployments",
    color: "#00e5ff",
    items: [
      { icon:"⚡", title:"Zero-Config Detection",  badge:"Automatic",  desc:"Velocity auto-detects your framework — React, Next.js, Vite — and configures the build pipeline with zero setup. No YAML. No config files." },
      { icon:"🌿", title:"Branch Preview URLs",     badge:"Git-native",  desc:"Every pull request gets a unique preview URL. Share with stakeholders, test before merging, auto-delete on merge." },
      { icon:"🔁", title:"Instant Rollback",        badge:"One click",  desc:"Every deployment is immutable. Roll back to any prior deployment in under 5 seconds — no rebuilds needed." },
      { icon:"🏗️", title:"Concurrent Builds",      badge:"Parallel",   desc:"Multiple deployments run in isolated Docker containers on AWS ECS simultaneously. Your builds never queue." },
    ],
  },
  {
    category: "Infrastructure",
    color: "#00ff88",
    items: [
      { icon:"☁️", title:"Your AWS Account",        badge:"Self-hosted", desc:"Deploys to your own AWS account. ECS for builds, S3 for artifacts, CloudFront for CDN. Full infrastructure ownership." },
      { icon:"🌍", title:"Custom Domains + SSL",    badge:"Auto SSL",   desc:"Add any domain to your deployment. SSL auto-provisioned via ACM. DNS routing handled through Route 53." },
      { icon:"🗄️", title:"Managed Database Layer", badge:"Aiven",      desc:"Powered by Aiven for PostgreSQL and Redis. High-availability, automated backups, VPC peering, and connection pooling." },
      { icon:"🔑", title:"Auth & Storage",          badge:"Supabase",   desc:"Supabase handles authentication, OAuth providers, and file storage. Integrate in minutes — no backend code needed." },
    ],
  },
  {
    category: "Developer Experience",
    color: "#a78bfa",
    items: [
      { icon:"📡", title:"Real-time Build Logs",    badge:"Socket.io",  desc:"Socket.io streams every line of your build output live. No refreshing, no polling — watch your deploy as it happens." },
      { icon:"🔐", title:"Environment Variables",   badge:"Encrypted",  desc:"Manage encrypted secrets per project and environment. Synced to each deployment automatically at build time." },
      { icon:"👥", title:"Team Collaboration",      badge:"Roles",      desc:"Invite teammates, assign roles (owner, admin, member), shared project views, and full audit log." },
      { icon:"📊", title:"Deployment Analytics",    badge:"Insights",   desc:"Track build duration, error rates, and deployment frequency. Spot regressions before they hit production." },
    ],
  },
];

const COMPARISON = [
  { feature:"Open Source",               v:true,  ve:false, n:false },
  { feature:"Self-hosted",               v:true,  ve:false, n:false },
  { feature:"Own AWS account",           v:true,  ve:false, n:false },
  { feature:"Real-time build logs",      v:true,  ve:true,  n:true  },
  { feature:"Branch previews",           v:true,  ve:true,  n:true  },
  { feature:"Instant rollbacks",         v:true,  ve:true,  n:true  },
  { feature:"Custom domains + SSL",      v:true,  ve:true,  n:true  },
  { feature:"No per-seat pricing",       v:true,  ve:false, n:false },
  { feature:"Socket.io log streaming",   v:true,  ve:false, n:false },
  { feature:"Supabase auth integration", v:true,  ve:false, n:false },
];

function FeatureCard({ item, color }) {
  return (
    <div className="feat-card"
      style={{ padding:32, border:"1px solid #ffffff0f", borderRadius:10, background:"#0c0c10" }}
      onMouseEnter={e => e.currentTarget.style.borderColor = color + "44"}
      onMouseLeave={e => e.currentTarget.style.borderColor = "#ffffff0f"}
    >
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:18 }}>
        <span style={{ fontSize:26 }}>{item.icon}</span>
        <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:"4px 10px", borderRadius:100, background:color+"18", color, border:`1px solid ${color}33`, letterSpacing:"0.06em" }}>
          {item.badge}
        </span>
      </div>
      <h3 style={{ fontSize:17, fontWeight:700, marginBottom:10, letterSpacing:"-0.02em" }}>{item.title}</h3>
      <p style={{ fontSize:14, color:"#a0a0b0", lineHeight:1.7 }}>{item.desc}</p>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <div style={{ background:"#050507", color:"#f4f4f6", fontFamily:"'Syne',sans-serif", position:"relative", overflow:"hidden" }}>
      <style>{FONTS + css}</style>

      {/* Grid bg */}
      <div style={{ position:"absolute", inset:0, zIndex:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />

      <div style={{ position:"relative", zIndex:1 }}>

        {/* PAGE HEADER */}
        <section style={{ padding:"80px 24px 56px", textAlign:"center", maxWidth:800, margin:"0 auto" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 14px", borderRadius:100, border:"1px solid #ffffff1a", background:"#131318", marginBottom:24 }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#55556a", letterSpacing:"0.08em" }}>features</span>
          </div>
          <h1 style={{ fontSize:"clamp(36px,6vw,60px)", fontWeight:800, letterSpacing:"-0.04em", lineHeight:1.05, marginBottom:18 }}>
            Built for teams who{" "}<span className="gradient-text">move fast.</span>
          </h1>
          <p style={{ fontSize:18, color:"#a0a0b0", lineHeight:1.65, maxWidth:500, margin:"0 auto" }}>
            Every feature was designed around one principle: zero friction between writing code and shipping it.
          </p>
        </section>

        {/* FEATURE SECTIONS */}
        {SECTIONS.map((sec, si) => (
          <section key={si} style={{ padding:"56px 24px", borderTop:"1px solid #ffffff0f", background: si % 2 === 1 ? "#0c0c10" : "transparent" }}>
            <div style={{ maxWidth:1200, margin:"0 auto" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:32 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:sec.color, flexShrink:0 }} />
                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:sec.color, letterSpacing:"0.1em", textTransform:"uppercase" }}>{sec.category}</span>
                <div style={{ flex:1, height:1, background:"#ffffff0f" }} />
              </div>
              <div className="features-2col" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
                {sec.items.map((item, i) => <FeatureCard key={i} item={item} color={sec.color} />)}
              </div>
            </div>
          </section>
        ))}

        {/* COMPARISON TABLE */}
        <section style={{ padding:"80px 24px", borderTop:"1px solid #ffffff0f" }}>
          <div style={{ maxWidth:900, margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:48 }}>
              <p style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#00e5ff", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:12 }}>Comparison</p>
              <h2 style={{ fontSize:"clamp(28px,4vw,44px)", fontWeight:800, letterSpacing:"-0.03em" }}>How Velocity stacks up</h2>
            </div>
            <div style={{ border:"1px solid #ffffff0f", borderRadius:12, overflow:"hidden" }}>
              <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", background:"#131318", borderBottom:"1px solid #ffffff0f", padding:"16px 24px" }}>
                <div style={{ fontSize:13, color:"#55556a", fontWeight:500 }}>Feature</div>
                {["Velocity","Vercel","Netlify"].map(n => (
                  <div key={n} style={{ fontSize:13, fontWeight:700, textAlign:"center", color: n === "Velocity" ? "#00e5ff" : "#a0a0b0" }}>{n}</div>
                ))}
              </div>
              {COMPARISON.map((row, i) => (
                <div key={i} className="compare-row"
                  style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", padding:"14px 24px", borderBottom: i < COMPARISON.length-1 ? "1px solid #ffffff0f" : "none", background: i % 2 === 0 ? "#0c0c10" : "transparent" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#131318"}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? "#0c0c10" : "transparent"}
                >
                  <div style={{ fontSize:14, color:"#a0a0b0" }}>{row.feature}</div>
                  {[row.v, row.ve, row.n].map((val, j) => (
                    <div key={j} style={{ textAlign:"center" }}>
                      {val ? <span style={{ color:"#00ff88", fontSize:16 }}>✓</span> : <span style={{ color:"#55556a", fontSize:16 }}>–</span>}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}



