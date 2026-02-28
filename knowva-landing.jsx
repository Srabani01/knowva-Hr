import { useState, useEffect } from "react";

const FEATURES = [
  {
    icon: "🧠",
    badge: "AI Assisted ✨",
    title: "Smart Knowledge Vault",
    desc: "Not just storage — intelligent organization. Auto-tagging, version tracking, instant search, and AI-generated summaries keep everything accessible.",
    pills: ["Auto-tagging", "Version Control", "AI Summaries", "Instant Search"],
    accent: "#7c3aed",
  },
  {
    icon: "🔄",
    badge: "Zero Chaos Mode",
    title: "Auto Exit Flow",
    desc: 'The moment HR marks someone "Resigned" — checklists, SOP reminders, successor assignments, and onboarding boards are created automatically.',
    pills: ["Auto Checklists", "SOP Reminders", "Successor Assign", "Zero Panic"],
    accent: "#0ea5e9",
  },
  {
    icon: "🎯",
    badge: "Netflix for Work",
    title: "Successor Onboarding Hub",
    desc: "New employee logs in and instantly sees their role guide, project history, SOPs, KPIs, and pending tasks — all in one beautiful dashboard.",
    pills: ["Role Guide", "Project History", "KPI Dashboard", "Pending Tasks"],
    accent: "#10b981",
  },
  {
    icon: "📊",
    badge: "Data-Driven",
    title: "Knowledge Risk Score™",
    desc: "See who holds critical knowledge, which departments are at risk, SOP coverage %, and your transition health score — all in real time.",
    pills: ["Risk Scoring", "SOP Coverage", "Dept Analytics", "Health Meter"],
    accent: "#f43f5e",
  },
];

const STEPS = [
  { num: "01", icon: "🏢", title: "Company Signs Up", desc: "Add company details and team size. Get instant 30-day full access — no credit card." },
  { num: "02", icon: "👥", title: "Employees Added", desc: "HR adds team members. Employees upload SOPs via drag & drop. Knowledge base builds itself." },
  { num: "03", icon: "🚪", title: "Someone Resigns", desc: "HR changes status. System auto-starts handover, assigns successor, notifies stakeholders." },
  { num: "04", icon: "✨", title: "Smooth Transition", desc: "Successor gets a guided dashboard. Everything centralized. Zero knowledge lost." },
];

const PRICING = [
  {
    plan: "Starter",
    price: "₹149",
    per: "/employee/mo",
    tag: "For startups",
    accent: "#7c3aed",
    features: ["Up to 20 employees", "SOP Vault", "Auto Exit Flow", "Basic Analytics", "Email Support"],
    cta: "Start Free Trial",
    hot: false,
  },
  {
    plan: "Growth",
    price: "₹249",
    per: "/employee/mo",
    tag: "For scaling teams",
    accent: "#0ea5e9",
    features: ["Up to 200 employees", "AI Knowledge Vault", "Knowledge Risk Score™", "Advanced Analytics", "Priority Support", "Ask Knowva AI"],
    cta: "Start Free Trial",
    hot: true,
  },
  {
    plan: "Enterprise",
    price: "Custom",
    per: "",
    tag: "For large orgs",
    accent: "#10b981",
    features: ["Unlimited employees", "Custom integrations", "Dedicated CSM", "SLA guarantee", "SSO & SCIM", "White-label option"],
    cta: "Talk to Sales",
    hot: false,
  },
];

export default function KnowvaLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [email, setEmail] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [hoveredFeat, setHoveredFeat] = useState(null);
  const [hoveredPrice, setHoveredPrice] = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveStep((s) => (s + 1) % 4), 2800);
    return () => clearInterval(t);
  }, []);

  const Badge = ({ children, style = {} }) => (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: "rgba(124,58,237,0.18)", border: "1px solid rgba(124,58,237,0.45)",
      borderRadius: 100, padding: "5px 14px", fontSize: 12, fontWeight: 600,
      color: "#c4b5fd", letterSpacing: 0.4, ...style
    }}>{children}</span>
  );

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", background: "#080910", color: "#e8eaf6", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:#080910;}
        ::-webkit-scrollbar-thumb{background:#7c3aed55;border-radius:10px;}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes gradmove{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
        @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.4}}
        .syne{font-family:'Syne',sans-serif;font-weight:800;}
        .shimmer{
          background:linear-gradient(90deg,#c4b5fd,#f0f4ff,#7dd3fc,#c4b5fd);
          background-size:200% auto;
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
          background-clip:text;
          animation:shimmer 3s linear infinite;
        }
        .gradBtn{
          background:linear-gradient(135deg,#7c3aed,#4f46e5,#0ea5e9);
          background-size:200% 200%;
          animation:gradmove 4s ease infinite;
          border:none;cursor:pointer;color:#fff;
          font-family:'DM Sans',sans-serif;font-weight:600;
          transition:transform .2s,box-shadow .2s;
        }
        .gradBtn:hover{transform:scale(1.04);box-shadow:0 12px 40px rgba(124,58,237,.45);}
        .ghostBtn{
          background:transparent;
          border:1.5px solid rgba(255,255,255,.15);
          color:rgba(232,234,246,.8);
          cursor:pointer;
          font-family:'DM Sans',sans-serif;font-weight:500;
          transition:all .2s;
        }
        .ghostBtn:hover{border-color:rgba(124,58,237,.6);background:rgba(124,58,237,.1);color:#fff;}
        .inp{
          background:rgba(255,255,255,.06);
          border:1.5px solid rgba(255,255,255,.1);
          border-radius:12px;color:#fff;
          font-family:'DM Sans',sans-serif;
          outline:none;transition:border-color .2s;
        }
        .inp:focus{border-color:rgba(124,58,237,.7);}
        .inp::placeholder{color:rgba(232,234,246,.3);}
        .nava{color:rgba(232,234,246,.6);text-decoration:none;font-size:14px;font-weight:500;transition:color .2s;}
        .nava:hover{color:#fff;}
        .dot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.18);transition:all .35s;cursor:pointer;}
        .dotOn{background:#7c3aed;width:22px;border-radius:4px;box-shadow:0 0 12px #7c3aed88;}
        .pulseDot{width:8px;height:8px;border-radius:50%;background:#10b981;animation:blink 2s ease-in-out infinite;}
        .hovCard{transition:transform .3s,box-shadow .3s;}
        .hovCard:hover{transform:translateY(-5px);box-shadow:0 22px 55px rgba(124,58,237,.18);}
      `}</style>

      {/* NAV */}
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:200,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"14px 40px",
        background: scrolled ? "rgba(8,9,16,.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,.06)" : "none",
        transition:"all .3s",
      }}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,#7c3aed,#0ea5e9)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🧠</div>
          <span className="syne" style={{fontSize:20,color:"#fff",letterSpacing:"-0.5px"}}>Knowva</span>
        </div>
        <div style={{display:"flex",gap:28}}>
          {["Features","How It Works","Pricing","AI Tools"].map(l=>(
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g,"-")}`} className="nava">{l}</a>
          ))}
        </div>
        <div style={{display:"flex",gap:10}}>
          <button className="ghostBtn" style={{padding:"9px 20px",borderRadius:10,fontSize:14}}>Log in</button>
          <button className="gradBtn" style={{padding:"9px 22px",borderRadius:10,fontSize:14}}>Start Free Trial</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{position:"relative",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"130px 24px 90px",overflow:"hidden"}}>
        <div style={{position:"absolute",width:700,height:700,borderRadius:"50%",background:"radial-gradient(circle,rgba(124,58,237,.16) 0%,transparent 70%)",top:"5%",left:"50%",transform:"translateX(-50%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(14,165,233,.1) 0%,transparent 70%)",bottom:"10%",right:"10%",pointerEvents:"none"}}/>

        <div style={{animation:"fadeUp .6s ease both",animationDelay:"0s",marginBottom:28}}>
          <Badge>✨ AI-Powered Knowledge Management</Badge>
        </div>

        <h1 className="syne" style={{fontSize:"clamp(38px,6.5vw,76px)",lineHeight:1.07,maxWidth:860,marginBottom:24,color:"#fff",letterSpacing:"-2.5px",animation:"fadeUp .7s ease both",animationDelay:".12s"}}>
          Stop Knowledge From<br/>
          <span className="shimmer">Walking Out the Door 🚪</span>
        </h1>

        <p style={{fontSize:"clamp(15px,1.8vw,19px)",color:"rgba(232,234,246,.6)",maxWidth:540,lineHeight:1.72,marginBottom:40,animation:"fadeUp .7s ease both",animationDelay:".24s"}}>
          When employees leave, your company shouldn't lose intelligence. Knowva protects SOPs, workflows, and insights — <em>automatically.</em>
        </p>

        <div style={{display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center",marginBottom:18,animation:"fadeUp .7s ease both",animationDelay:".36s"}}>
          <button className="gradBtn" style={{padding:"15px 34px",borderRadius:14,fontSize:16}}>✨ Start Free 30-Day Trial</button>
          <button className="ghostBtn" style={{padding:"15px 28px",borderRadius:14,fontSize:16}}>⚡ Watch Demo</button>
        </div>

        <p style={{fontSize:13,color:"rgba(232,234,246,.33)",animation:"fadeUp .7s ease both",animationDelay:".46s"}}>
          No credit card · Full access · Up to 50 employees free
        </p>

        {/* Dashboard mockup */}
        <div style={{marginTop:70,width:"100%",maxWidth:880,background:"rgba(255,255,255,.03)",border:"1px solid rgba(124,58,237,.25)",borderRadius:22,padding:22,backdropFilter:"blur(12px)",animation:"floatY 5s ease-in-out infinite"}}>
          <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:18}}>
            {["#ff5f57","#febc2e","#28c840"].map(c=>(
              <div key={c} style={{width:11,height:11,borderRadius:"50%",background:c}}/>
            ))}
            <div style={{flex:1,height:11,background:"rgba(255,255,255,.05)",borderRadius:6,marginLeft:10}}/>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"190px 1fr",gap:16,minHeight:300,textAlign:"left"}}>
            <div style={{background:"rgba(255,255,255,.025)",borderRadius:14,padding:14}}>
              {[["🏠","Dashboard",true],["👥","Employees",false],["📁","SOP Vault",false],["🔄","Transitions",false],["📊","Analytics",false],["💳","Billing",false]].map(([ic,lb,ac])=>(
                <div key={lb} style={{padding:"9px 12px",borderRadius:10,marginBottom:3,background:ac?"rgba(124,58,237,.22)":"transparent",color:ac?"#c4b5fd":"rgba(232,234,246,.4)",fontSize:13,display:"flex",gap:9,alignItems:"center"}}>
                  <span>{ic}</span><span>{lb}</span>
                </div>
              ))}
            </div>

            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
                {[["Knowledge Risk Score™","72%","Low Risk 🟢","#7c3aed"],["SOP Coverage","88%","4 gaps found 🟡","#0ea5e9"],["Active Transitions","3","2 on track ✅","#10b981"]].map(([t,v,s,c])=>(
                  <div key={t} style={{background:"rgba(255,255,255,.04)",borderRadius:14,padding:16,border:`1px solid ${c}33`}}>
                    <div style={{fontSize:11,color:"rgba(232,234,246,.42)",marginBottom:6}}>{t}</div>
                    <div className="syne" style={{fontSize:30,color:c}}>{v}</div>
                    <div style={{fontSize:11,color:"rgba(232,234,246,.42)",marginTop:5}}>{s}</div>
                  </div>
                ))}
              </div>

              <div style={{background:"rgba(255,255,255,.025)",borderRadius:14,padding:16,border:"1px solid rgba(124,58,237,.15)"}}>
                <div style={{fontSize:11,fontWeight:600,color:"rgba(232,234,246,.4)",marginBottom:12,letterSpacing:1}}>RECENT ACTIVITY</div>
                {[["Ananya Sharma","Resigned — Handover Started","2m ago","#ef4444"],["Rohan Mehta","Successor Assigned","1h ago","#7c3aed"],["Sales SOPs","Updated by AI Vault","3h ago","#0ea5e9"]].map(([n,a,t,c])=>(
                  <div key={n} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:"1px solid rgba(255,255,255,.05)",fontSize:12}}>
                    <div style={{display:"flex",gap:9,alignItems:"center"}}>
                      <div style={{width:7,height:7,borderRadius:"50%",background:c,flexShrink:0}}/>
                      <span style={{color:"#e8eaf6",fontWeight:600}}>{n}</span>
                      <span style={{color:"rgba(232,234,246,.38)"}}>{a}</span>
                    </div>
                    <span style={{color:"rgba(232,234,246,.28)",fontSize:11}}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{padding:"56px 32px",borderTop:"1px solid rgba(255,255,255,.05)",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
        <div style={{maxWidth:860,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24,textAlign:"center"}}>
          {[["500+","Companies Trust Knowva"],["98%","Transition Success Rate"],["10×","Faster Onboarding"],["₹0","Knowledge Lost"]].map(([v,l])=>(
            <div key={l}>
              <div className="syne" style={{fontSize:46,background:"linear-gradient(135deg,#c4b5fd,#7dd3fc)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{v}</div>
              <div style={{fontSize:13,color:"rgba(232,234,246,.42)",marginTop:6}}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{padding:"100px 32px"}}>
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:60}}>
            <div style={{marginBottom:18}}><Badge>💡 Core Features</Badge></div>
            <h2 className="syne" style={{fontSize:"clamp(30px,5vw,54px)",color:"#fff",letterSpacing:"-1.5px"}}>
              Everything HR Needs.<br/><span className="shimmer">Nothing It Doesn't.</span>
            </h2>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:22}}>
            {FEATURES.map((f,i)=>(
              <div key={i} className="hovCard"
                onMouseEnter={()=>setHoveredFeat(i)}
                onMouseLeave={()=>setHoveredFeat(null)}
                style={{
                  padding:32,borderRadius:20,cursor:"default",
                  background: hoveredFeat===i ? `${f.accent}11` : "rgba(255,255,255,.03)",
                  border:`1px solid ${hoveredFeat===i ? f.accent+"44" : "rgba(255,255,255,.08)"}`,
                  transition:"all .3s",
                }}
              >
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
                  <div style={{fontSize:38}}>{f.icon}</div>
                  <div style={{background:`${f.accent}22`,border:`1px solid ${f.accent}44`,borderRadius:100,padding:"4px 12px",fontSize:11,fontWeight:600,color:f.accent,letterSpacing:.5}}>{f.badge}</div>
                </div>
                <h3 className="syne" style={{fontSize:21,color:"#fff",marginBottom:12,letterSpacing:"-.5px"}}>{f.title}</h3>
                <p style={{fontSize:14,color:"rgba(232,234,246,.56)",lineHeight:1.76,marginBottom:22}}>{f.desc}</p>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {f.pills.map(p=>(
                    <span key={p} style={{background:`${f.accent}18`,border:`1px solid ${f.accent}33`,borderRadius:100,padding:"3px 11px",fontSize:12,color:f.accent}}>✓ {p}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{padding:"100px 32px",background:"rgba(124,58,237,.04)",borderTop:"1px solid rgba(124,58,237,.1)",borderBottom:"1px solid rgba(124,58,237,.1)"}}>
        <div style={{maxWidth:1000,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:60}}>
            <div style={{marginBottom:18}}><Badge>🏢 User Flow</Badge></div>
            <h2 className="syne" style={{fontSize:"clamp(30px,5vw,54px)",color:"#fff",letterSpacing:"-1.5px"}}>
              From Signup to<br/><span className="shimmer">Zero Knowledge Loss</span>
            </h2>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:18,position:"relative"}}>
            <div style={{position:"absolute",top:44,left:"12%",right:"12%",height:1,background:"linear-gradient(90deg,rgba(124,58,237,.4),rgba(14,165,233,.4))",zIndex:0}}/>
            {STEPS.map((s,i)=>(
              <div key={i} onClick={()=>setActiveStep(i)} style={{
                padding:26,textAlign:"center",borderRadius:20,position:"relative",zIndex:1,cursor:"pointer",
                background: activeStep===i ? "rgba(124,58,237,.14)" : "rgba(255,255,255,.025)",
                border:`1px solid ${activeStep===i ? "rgba(124,58,237,.5)" : "rgba(255,255,255,.07)"}`,
                transition:"all .35s",
                transform: activeStep===i ? "translateY(-6px)" : "none",
                boxShadow: activeStep===i ? "0 20px 50px rgba(124,58,237,.2)" : "none",
              }}>
                <div className="syne" style={{fontSize:11,color:"rgba(124,58,237,.8)",letterSpacing:2,marginBottom:12}}>STEP {s.num}</div>
                <div style={{fontSize:32,marginBottom:12}}>{s.icon}</div>
                <h4 className="syne" style={{fontSize:15,color:"#fff",marginBottom:10}}>{s.title}</h4>
                <p style={{fontSize:13,color:"rgba(232,234,246,.5)",lineHeight:1.65}}>{s.desc}</p>
              </div>
            ))}
          </div>

          <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:28}}>
            {STEPS.map((_,i)=>(
              <div key={i} className={`dot${i===activeStep?" dotOn":""}`} onClick={()=>setActiveStep(i)}/>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{padding:"100px 32px"}}>
        <div style={{maxWidth:1000,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:60}}>
            <div style={{marginBottom:18}}><Badge>💰 Pricing</Badge></div>
            <h2 className="syne" style={{fontSize:"clamp(30px,5vw,54px)",color:"#fff",letterSpacing:"-1.5px"}}>
              Fair Pricing.<br/><span className="shimmer">Unfair Advantage.</span>
            </h2>
            <p style={{marginTop:16,color:"rgba(232,234,246,.44)",fontSize:16}}>Start free. Scale when ready. Your data never disappears.</p>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:22}}>
            {PRICING.map((p,i)=>(
              <div key={i} className="hovCard"
                onMouseEnter={()=>setHoveredPrice(i)}
                onMouseLeave={()=>setHoveredPrice(null)}
                style={{
                  padding:34,borderRadius:22,position:"relative",
                  background: p.hot ? "rgba(14,165,233,.07)" : "rgba(255,255,255,.025)",
                  border: p.hot ? "1px solid rgba(14,165,233,.35)" : `1px solid ${hoveredPrice===i ? "rgba(124,58,237,.35)" : "rgba(255,255,255,.08)"}`,
                  transition:"all .3s",
                }}
              >
                {p.hot&&(
                  <div style={{position:"absolute",top:-13,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg,#0ea5e9,#7c3aed)",borderRadius:100,padding:"4px 18px",fontSize:12,fontWeight:700,color:"#fff",whiteSpace:"nowrap"}}>
                    Most Popular 🔥
                  </div>
                )}
                <div style={{fontSize:13,color:"rgba(232,234,246,.42)",marginBottom:6}}>{p.tag}</div>
                <div className="syne" style={{fontSize:26,color:"#fff",marginBottom:4}}>{p.plan}</div>
                <div style={{display:"flex",alignItems:"flex-end",gap:4,marginBottom:28}}>
                  <span className="syne" style={{fontSize:44,color:"#fff"}}>{p.price}</span>
                  <span style={{fontSize:13,color:"rgba(232,234,246,.38)",paddingBottom:8}}>{p.per}</span>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:11,marginBottom:32}}>
                  {p.features.map(f=>(
                    <div key={f} style={{display:"flex",gap:10,alignItems:"center",fontSize:14,color:"rgba(232,234,246,.7)"}}>
                      <span style={{color:"#10b981",fontSize:13,flexShrink:0}}>✓</span>{f}
                    </div>
                  ))}
                </div>
                <button className={p.hot?"gradBtn":"ghostBtn"} style={{width:"100%",padding:"13px",borderRadius:12,fontSize:15,fontWeight:600}}>{p.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI TOOLS */}
      <section id="ai-tools" style={{padding:"100px 32px",background:"rgba(124,58,237,.04)",borderTop:"1px solid rgba(124,58,237,.1)",borderBottom:"1px solid rgba(124,58,237,.1)"}}>
        <div style={{maxWidth:960,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center"}}>
          <div>
            <div style={{marginBottom:20}}><Badge>🧠 Ask Knowva AI</Badge></div>
            <h2 className="syne" style={{fontSize:"clamp(28px,4vw,46px)",color:"#fff",letterSpacing:"-1px",marginBottom:18}}>
              Your AI Knowledge<br/><span className="shimmer">Co-Pilot</span>
            </h2>
            <p style={{color:"rgba(232,234,246,.54)",lineHeight:1.76,fontSize:15,marginBottom:32}}>
              Ask anything about your org's knowledge, risk, and transitions. Knowva's AI responds instantly with data-driven insights.
            </p>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {["Show me knowledge risk in Sales team.","Which projects are affected by Ananya's exit?","Generate summary of reporting SOP."].map(q=>(
                <div key={q} style={{background:"rgba(124,58,237,.12)",border:"1px solid rgba(124,58,237,.25)",borderRadius:12,padding:"11px 16px",fontSize:14,color:"#c4b5fd"}}>
                  💬 <em>"{q}"</em>
                </div>
              ))}
            </div>
          </div>

          <div style={{background:"rgba(8,9,16,.7)",border:"1px solid rgba(255,255,255,.08)",borderRadius:22,padding:24,backdropFilter:"blur(12px)"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:22,paddingBottom:16,borderBottom:"1px solid rgba(255,255,255,.06)"}}>
              <div style={{width:32,height:32,borderRadius:10,background:"linear-gradient(135deg,#7c3aed,#0ea5e9)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>✨</div>
              <div>
                <div style={{fontSize:14,fontWeight:600,color:"#fff"}}>Ask Knowva</div>
                <div style={{display:"flex",alignItems:"center",gap:5}}>
                  <div className="pulseDot"/>
                  <span style={{fontSize:11,color:"#10b981"}}>Online</span>
                </div>
              </div>
            </div>

            <div style={{display:"flex",flexDirection:"column",gap:14,marginBottom:18}}>
              <div style={{alignSelf:"flex-end",background:"rgba(124,58,237,.28)",border:"1px solid rgba(124,58,237,.3)",borderRadius:"16px 16px 4px 16px",padding:"10px 15px",fontSize:13,color:"#e8eaf6",maxWidth:"80%"}}>
                Which departments are at risk?
              </div>
              <div style={{alignSelf:"flex-start",background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.07)",borderRadius:"16px 16px 16px 4px",padding:"14px 16px",fontSize:13,color:"rgba(232,234,246,.8)",maxWidth:"92%",lineHeight:1.6}}>
                <div style={{marginBottom:10,fontWeight:600}}>🔍 Analyzed 3 departments:</div>
                {[["Sales","High Risk 🔴","#ef4444"],["Engineering","Medium Risk 🟡","#f59e0b"],["Design","Low Risk 🟢","#10b981"]].map(([d,r,c])=>(
                  <div key={d} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"7px 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
                    <span style={{color:"rgba(232,234,246,.6)"}}>{d}</span>
                    <span style={{color:c,fontWeight:600}}>{r}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{display:"flex",gap:10}}>
              <input className="inp" placeholder="Ask anything about your org..." value={chatInput} onChange={e=>setChatInput(e.target.value)} style={{flex:1,padding:"12px 16px",fontSize:13}}/>
              <button className="gradBtn" style={{padding:"12px 18px",borderRadius:12,fontSize:18,flexShrink:0}}>↑</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{padding:"120px 32px",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",width:800,height:800,borderRadius:"50%",background:"radial-gradient(circle,rgba(124,58,237,.13) 0%,transparent 70%)",top:"50%",left:"50%",transform:"translate(-50%,-50%)",pointerEvents:"none"}}/>
        <div style={{marginBottom:22}}><Badge>🎉 30-Day Free Trial</Badge></div>
        <h2 className="syne" style={{fontSize:"clamp(34px,6vw,64px)",color:"#fff",letterSpacing:"-2px",marginBottom:18}}>
          Start Protecting Your<br/><span className="shimmer">Company's Intelligence</span>
        </h2>
        <p style={{fontSize:18,color:"rgba(232,234,246,.48)",maxWidth:480,margin:"0 auto 44px",lineHeight:1.68}}>
          Join 500+ companies that never lose knowledge when employees leave.
        </p>
        <div style={{display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap",marginBottom:32}}>
          <input className="inp" placeholder="your@company.com" value={email} onChange={e=>setEmail(e.target.value)} style={{padding:"15px 20px",fontSize:15,width:290}}/>
          <button className="gradBtn" style={{padding:"15px 34px",borderRadius:14,fontSize:16}}>✨ Start Free Trial</button>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:28,flexWrap:"wrap"}}>
          {["✔ No credit card","✔ Full AI features","✔ Up to 50 employees","✔ 10GB storage"].map(t=>(
            <span key={t} style={{fontSize:14,color:"rgba(232,234,246,.34)"}}>{t}</span>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{borderTop:"1px solid rgba(255,255,255,.06)",padding:"36px 40px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:18}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,#7c3aed,#0ea5e9)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🧠</div>
          <span className="syne" style={{fontSize:18,color:"#fff"}}>Knowva</span>
          <span style={{fontSize:12,color:"rgba(232,234,246,.28)",marginLeft:6}}>Because knowledge should stay.</span>
        </div>
        <div style={{display:"flex",gap:22}}>
          {["Privacy","Terms","Security","Blog","Docs"].map(l=>(
            <a key={l} href="#" style={{fontSize:13,color:"rgba(232,234,246,.33)",textDecoration:"none"}}>{l}</a>
          ))}
        </div>
        <div style={{fontSize:13,color:"rgba(232,234,246,.22)"}}>© 2025 Knowva. All rights reserved.</div>
      </footer>
    </div>
  );
}
