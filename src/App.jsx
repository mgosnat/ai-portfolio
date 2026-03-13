import { useState, useEffect } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Dot
} from "recharts";

/* ─── DESIGN TOKENS ─────────────────────────────────────── */
const C = {
  navy:    "#0A2342",
  blue:    "#1B4F8A",
  teal:    "#028090",
  mint:    "#02C39A",
  gold:    "#F0A500",
  amber:   "#E07B00",
  red:     "#C0392B",
  crimson: "#8B0000",
  slate:   "#4A6080",
  mid:     "#8A9DB5",
  light:   "#E8EEF4",
  off:     "#F4F7FA",
  white:   "#FFFFFF",
  dark:    "#2C3E50",
};

const NAV = [
  { id: "overview",    label: "Executive Overview",   icon: "◈" },
  { id: "portfolio",   label: "Project Portfolio",    icon: "⊞" },
  { id: "compliance",  label: "EU AI Act Compliance", icon: "⚖" },
  { id: "maturity",    label: "AI Maturity Scoring",  icon: "◎" },
  { id: "kpis",        label: "KPIs & ROI",           icon: "↗" },
  { id: "risks",       label: "Risk Management",      icon: "⚠" },
];

/* ─── DATA ───────────────────────────────────────────────── */
const PROJECTS = [
  { id: "P01", name: "ADMET-AI",      domain: "Drug Discovery",     stage: "Validation",  budget: 850, spent: 663, progress: 78,  euRisk: "HIGH",    maturity: 7, status: "on_track", compliance: 82 },
  { id: "P02", name: "HTS-Predict",   domain: "Hit Selection",      stage: "Validation",  budget: 720, spent: 468, progress: 65,  euRisk: "HIGH",    maturity: 6, status: "at_risk",  compliance: 75 },
  { id: "P03", name: "KnowledgeBase", domain: "Knowledge Mgmt",     stage: "Production",  budget: 480, spent: 480, progress: 100, euRisk: "LIMITED", maturity: 9, status: "on_track", compliance: 95 },
  { id: "P04", name: "Safety-AI",     domain: "Pharmacovigilance",  stage: "Prototype",   budget: 650, spent: 260, progress: 40,  euRisk: "HIGH",    maturity: 4, status: "at_risk",  compliance: 68 },
  { id: "P05", name: "DMPK-ML",       domain: "Pharmacokinetics",   stage: "Production",  budget: 380, spent: 380, progress: 100, euRisk: "MINIMAL", maturity: 8, status: "on_track", compliance: 98 },
  { id: "P06", name: "ClinTrial-AI",  domain: "Clinical Trials",    stage: "Prototype",   budget: 420, spent: 147, progress: 35,  euRisk: "HIGH",    maturity: 4, status: "on_track", compliance: 60 },
  { id: "P07", name: "Biomarker-AI",  domain: "Oncology R&D",       stage: "Prototype",   budget: 510, spent: 265, progress: 52,  euRisk: "HIGH",    maturity: 5, status: "critical",  compliance: 55 },
  { id: "P08", name: "Formula-Opt",   domain: "Formulation",        stage: "Ideation",    budget: 190, spent: 29,  progress: 15,  euRisk: "MINIMAL", maturity: 2, status: "on_track", compliance: 90 },
];

const MATURITY_DIMS = {
  "P01": [{ d: "Data Quality", v: 8 }, { d: "Model Perf.", v: 7 }, { d: "IT Integration", v: 6 }, { d: "Validation", v: 7 }, { d: "Governance", v: 8 }],
  "P02": [{ d: "Data Quality", v: 7 }, { d: "Model Perf.", v: 6 }, { d: "IT Integration", v: 5 }, { d: "Validation", v: 6 }, { d: "Governance", v: 6 }],
  "P03": [{ d: "Data Quality", v: 9 }, { d: "Model Perf.", v: 9 }, { d: "IT Integration", v: 9 }, { d: "Validation", v: 9 }, { d: "Governance", v: 9 }],
  "P04": [{ d: "Data Quality", v: 5 }, { d: "Model Perf.", v: 4 }, { d: "IT Integration", v: 3 }, { d: "Validation", v: 4 }, { d: "Governance", v: 5 }],
};

const ROI_TREND = [
  { q: "Q1 '24", roi: 8 }, { q: "Q2 '24", roi: 12 }, { q: "Q3 '24", roi: 18 },
  { q: "Q4 '24", roi: 20 }, { q: "Q1 '25", roi: 24 }, { q: "Q2 '25", roi: 27 },
  { q: "Q3 '25", roi: 31 }, { q: "Q4 '25", roi: 34 },
];

const RISKS = [
  { risk: "Data Quality — Training Set Bias",        project: "ADMET-AI",      level: "HIGH", action: "Data augmentation + bias audit Q1", prob: 2, impact: 2 },
  { risk: "EU AI Act — High Risk Documentation",     project: "Safety-AI",     level: "HIGH", action: "Accelerate technical file preparation", prob: 2, impact: 1 },
  { risk: "Model Drift — Production Monitoring",     project: "KnowledgeBase", level: "MED",  action: "Monthly drift detection pipeline", prob: 1, impact: 2 },
  { risk: "Talent Gap — MLOps Expertise",            project: "Portfolio",     level: "MED",  action: "External consultant onboarding", prob: 1, impact: 1 },
  { risk: "IT Infrastructure — Scalability",         project: "HTS-Predict",   level: "MED",  action: "Cloud migration roadmap Q1", prob: 1, impact: 1 },
  { risk: "Regulatory Uncertainty — AI Guidance",    project: "ClinTrial-AI",  level: "HIGH", action: "EMA early consultation request", prob: 2, impact: 2 },
];

/* ─── HELPERS ────────────────────────────────────────────── */
const statusConfig = {
  on_track: { label: "On Track", color: C.mint,  bg: "#02C39A20" },
  at_risk:  { label: "At Risk",  color: C.gold,  bg: "#F0A50020" },
  critical: { label: "Critical", color: C.red,   bg: "#C0392B20" },
};
const riskConfig = {
  HIGH:    { color: C.red,   bg: "#C0392B18" },
  LIMITED: { color: C.gold,  bg: "#F0A50018" },
  MINIMAL: { color: C.mint,  bg: "#02C39A18" },
};
const scoreColor = (s) => s >= 8 ? C.mint : s >= 6 ? C.teal : s >= 4 ? C.gold : C.red;
const stageOrder = { "Ideation": 1, "Prototype": 2, "Validation": 3, "Production": 4 };

/* ─── SUB-COMPONENTS ─────────────────────────────────────── */

function KpiCard({ label, value, sub, color, icon }) {
  return (
    <div style={{
      background: C.white, borderRadius: 12, padding: "20px 22px",
      boxShadow: "0 2px 16px rgba(10,35,66,0.08)",
      borderTop: `3px solid ${color}`, flex: 1, minWidth: 160,
      transition: "transform 0.2s, box-shadow 0.2s",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(10,35,66,0.14)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 16px rgba(10,35,66,0.08)"; }}
    >
      <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontSize: 30, fontWeight: 800, color, lineHeight: 1.1, fontFamily: "'Sora', sans-serif" }}>{value}</div>
      <div style={{ fontSize: 11, color: C.mid, marginTop: 3 }}>{sub}</div>
      <div style={{ fontSize: 12, fontWeight: 600, color: C.dark, marginTop: 6 }}>{label}</div>
    </div>
  );
}

function Badge({ text, color, bg }) {
  return (
    <span style={{
      display: "inline-block", padding: "2px 9px", borderRadius: 5,
      fontSize: 11, fontWeight: 700, color, background: bg || color + "18",
      border: `1px solid ${color}40`, letterSpacing: "0.03em"
    }}>{text}</span>
  );
}

function ProgressBar({ value, color }) {
  return (
    <div style={{ background: C.light, borderRadius: 4, height: 7, width: "100%", overflow: "hidden" }}>
      <div style={{
        height: "100%", width: `${value}%`,
        background: color || (value >= 80 ? C.mint : value >= 50 ? C.teal : C.gold),
        borderRadius: 4, transition: "width 0.8s ease"
      }} />
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: C.navy, fontFamily: "'Sora', sans-serif" }}>{title}</h2>
      {subtitle && <p style={{ margin: "4px 0 0", fontSize: 13, color: C.slate }}>{subtitle}</p>}
    </div>
  );
}

/* ─── SECTIONS ───────────────────────────────────────────── */

function Overview() {
  const totalBudget = PROJECTS.reduce((s, p) => s + p.budget, 0);
  const onTrack = PROJECTS.filter(p => p.status === "on_track").length;
  const avgCompliance = Math.round(PROJECTS.reduce((s, p) => s + p.compliance, 0) / PROJECTS.length);

  const stageData = ["Ideation", "Prototype", "Validation", "Production"].map(stage => ({
    name: stage, value: PROJECTS.filter(p => p.stage === stage).length
  }));
  const PIE_COLORS = [C.mid, C.gold, C.teal, C.mint];

  const budgetData = PROJECTS.map(p => ({ name: p.name, Budget: p.budget, Spent: p.spent }));

  return (
    <div>
      <SectionHeader title="Executive Overview" subtitle="AI R&D Portfolio Snapshot · Q4 2025" />

      {/* KPI Row */}
      <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
        <KpiCard label="Active Projects" value={PROJECTS.length} sub="Pharma R&D programs" color={C.blue} icon="⊞" />
        <KpiCard label="Total Budget" value={`€${(totalBudget/1000).toFixed(1)}M`} sub="FY2025 allocation" color={C.teal} icon="€" />
        <KpiCard label="On Schedule" value={`${Math.round(onTrack/PROJECTS.length*100)}%`} sub={`${onTrack}/${PROJECTS.length} projects`} color={C.mint} icon="✓" />
        <KpiCard label="Compliance Score" value={`${avgCompliance}%`} sub="EU AI Act avg." color={C.gold} icon="⚖" />
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: 20 }}>
        <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.navy }}>Budget vs. Actual Spend (k€)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={budgetData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.light} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: C.slate }} />
              <YAxis tick={{ fontSize: 10, fill: C.slate }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Budget" fill={C.blue} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Spent" fill={C.mint} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
          <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 700, color: C.navy }}>Portfolio by Stage</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={stageData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {stageData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("name");
  const [search, setSearch] = useState("");

  const filtered = PROJECTS
    .filter(p => filter === "all" || p.status === filter || p.stage === filter || p.euRisk === filter)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.domain.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "budget") return b.budget - a.budget;
      if (sort === "progress") return b.progress - a.progress;
      if (sort === "maturity") return b.maturity - a.maturity;
      if (sort === "stage") return stageOrder[b.stage] - stageOrder[a.stage];
      return 0;
    });

  const filters = [
    { id: "all", label: "All" },
    { id: "on_track", label: "On Track" },
    { id: "at_risk", label: "At Risk" },
    { id: "critical", label: "Critical" },
    { id: "HIGH", label: "High Risk EU" },
    { id: "Production", label: "Production" },
  ];

  return (
    <div>
      <SectionHeader title="Project Portfolio" subtitle="8 Active AI Projects · Pharma R&D" />

      {/* Controls */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <input
          placeholder="Search project or domain..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: "8px 14px", borderRadius: 8, border: `1.5px solid ${C.light}`,
            fontSize: 13, color: C.dark, outline: "none", width: 220,
            fontFamily: "inherit"
          }}
        />
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: "6px 12px", borderRadius: 20, border: `1.5px solid ${filter === f.id ? C.teal : C.light}`,
              background: filter === f.id ? C.teal : C.white, color: filter === f.id ? C.white : C.slate,
              fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.15s"
            }}>{f.label}</button>
          ))}
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} style={{
          padding: "7px 12px", borderRadius: 8, border: `1.5px solid ${C.light}`,
          fontSize: 13, color: C.dark, outline: "none", cursor: "pointer",
          marginLeft: "auto", fontFamily: "inherit"
        }}>
          <option value="name">Sort: Name</option>
          <option value="budget">Sort: Budget</option>
          <option value="progress">Sort: Progress</option>
          <option value="maturity">Sort: Maturity</option>
          <option value="stage">Sort: Stage</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ background: C.white, borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: C.navy }}>
                {["Project", "Domain", "Stage", "Budget", "Progress", "EU AI Risk", "Maturity", "Compliance", "Status"].map(h => (
                  <th key={h} style={{ padding: "12px 14px", textAlign: "left", fontSize: 10, fontWeight: 700, color: C.light, letterSpacing: "0.07em", whiteSpace: "nowrap" }}>
                    {h.toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => {
                const sc = statusConfig[p.status];
                const rc = riskConfig[p.euRisk];
                return (
                  <tr key={p.id} style={{ background: i % 2 === 0 ? C.white : C.off, borderLeft: `3px solid ${sc.color}`, transition: "background 0.1s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#E8EEF4"}
                    onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? C.white : C.off}
                  >
                    <td style={{ padding: "12px 14px", fontWeight: 700, color: C.navy, fontSize: 13 }}>{p.name}</td>
                    <td style={{ padding: "12px 14px", fontSize: 12, color: C.slate }}>{p.domain}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ fontSize: 12, color: C.teal, fontWeight: 600 }}>{p.stage}</span>
                    </td>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: C.dark }}>€{p.budget}k</td>
                    <td style={{ padding: "12px 14px", minWidth: 100 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: scoreColor(p.progress / 10), marginBottom: 4 }}>{p.progress}%</div>
                      <ProgressBar value={p.progress} />
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <Badge text={p.euRisk} color={rc.color} bg={rc.bg} />
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ fontSize: 14, fontWeight: 800, color: scoreColor(p.maturity) }}>{p.maturity}</span>
                      <span style={{ fontSize: 11, color: C.mid }}>/10</span>
                    </td>
                    <td style={{ padding: "12px 14px", minWidth: 80 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: scoreColor(p.compliance / 10), marginBottom: 3 }}>{p.compliance}%</div>
                      <ProgressBar value={p.compliance} color={scoreColor(p.compliance / 10)} />
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <Badge text={sc.label} color={sc.color} bg={sc.bg} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "10px 16px", borderTop: `1px solid ${C.light}`, fontSize: 12, color: C.mid }}>
          {filtered.length} project{filtered.length !== 1 ? "s" : ""} displayed
        </div>
      </div>
    </div>
  );
}

function Compliance() {
  const pyramidLevels = [
    { label: "UNACCEPTABLE RISK", sub: "Banned uses — No projects", w: "28%", color: C.crimson, projects: [] },
    { label: "HIGH RISK", sub: "ADMET-AI · HTS-Predict · Safety-AI · ClinTrial-AI · Biomarker-AI", w: "55%", color: C.red, projects: ["P01","P02","P04","P06","P07"] },
    { label: "LIMITED RISK", sub: "KnowledgeBase · Biomarker-AI", w: "75%", color: C.gold, projects: ["P03","P07"] },
    { label: "MINIMAL RISK", sub: "DMPK-ML · Formula-Opt", w: "100%", color: C.mint, projects: ["P05","P08"] },
  ];

  const complianceData = PROJECTS.map(p => ({ name: p.name, score: p.compliance }));

  const requirements = [
    "Risk management system", "Data governance & quality",
    "Technical documentation", "Transparency & logging",
    "Human oversight capability", "Accuracy & robustness",
    "Conformity assessment", "EU database registration",
  ];

  return (
    <div>
      <SectionHeader title="EU AI Act Compliance" subtitle="Regulatory Governance · Risk Classification & Compliance Tracking" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 20, marginBottom: 20 }}>
        {/* Pyramid */}
        <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 14, fontWeight: 700, color: C.navy }}>Risk Classification Pyramid</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
            {pyramidLevels.map((lv, i) => (
              <div key={i} style={{
                width: lv.w, background: lv.color, borderRadius: 6,
                padding: "10px 16px", textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: C.white, letterSpacing: "0.05em" }}>{lv.label}</div>
                <div style={{ fontSize: 9.5, color: "rgba(255,255,255,0.85)", marginTop: 3, lineHeight: 1.3 }}>{lv.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements checklist */}
        <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.navy }}>High-Risk AI System Requirements</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {requirements.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 10px", background: C.off, borderRadius: 7 }}>
                <span style={{ color: C.mint, fontWeight: 700, fontSize: 13, marginTop: 1 }}>✓</span>
                <span style={{ fontSize: 12, color: C.dark }}>{r}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16, padding: "12px 14px", background: "#1B4F8A0D", borderRadius: 8, borderLeft: `3px solid ${C.blue}` }}>
            <div style={{ fontSize: 12, color: C.blue, fontWeight: 600 }}>⚠ Article 10 Notice</div>
            <div style={{ fontSize: 11, color: C.slate, marginTop: 4, lineHeight: 1.5 }}>
              5 projects classified HIGH RISK require conformity assessment before market placement. Deadline: August 2026.
            </div>
          </div>
        </div>
      </div>

      {/* Compliance scores chart */}
      <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.navy }}>Compliance Score by Project</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={complianceData} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 3" stroke={C.light} vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: C.slate }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: C.slate }} tickFormatter={v => `${v}%`} />
            <Tooltip formatter={v => [`${v}%`, "Compliance"]} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
            <Bar dataKey="score" radius={[4, 4, 0, 0]}>
              {complianceData.map((entry, i) => (
                <Cell key={i} fill={scoreColor(entry.score / 10)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 16, marginTop: 8, justifyContent: "center" }}>
          {[{ label: "≥80% · Compliant", c: C.mint }, { label: "65-79% · Action Required", c: C.gold }, { label: "<65% · Critical Gap", c: C.red }].map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: C.slate }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: l.c }} />
              {l.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Maturity() {
  const [selected, setSelected] = useState("P01");
  const proj = PROJECTS.find(p => p.id === selected);
  const dims = MATURITY_DIMS[selected];

  const radarData = dims ? dims.map(d => ({ subject: d.d, value: d.v, fullMark: 10 })) : [];

  const levelBands = [
    { range: "1-3", label: "Exploration", color: C.mid },
    { range: "4-5", label: "Development", color: C.gold },
    { range: "6-7", label: "Validation",  color: C.teal },
    { range: "8-9", label: "Deployment",  color: C.mint },
    { range: "10",  label: "Industrialized", color: "#27AE60" },
  ];

  return (
    <div>
      <SectionHeader title="AI Maturity Scoring" subtitle="Technology Readiness Level adapted for AI Systems in Pharmaceutical R&D" />

      {/* Level legend */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {levelBands.map((b, i) => (
          <div key={i} style={{ background: b.color, borderRadius: 6, padding: "6px 14px", display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: C.white }}>{b.range}</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.85)" }}>· {b.label}</span>
          </div>
        ))}
      </div>

      {/* All project cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {PROJECTS.map(p => (
          <div key={p.id} onClick={() => MATURITY_DIMS[p.id] && setSelected(p.id)}
            style={{
              background: C.white, borderRadius: 10, padding: "16px",
              boxShadow: selected === p.id ? `0 0 0 2.5px ${C.teal}, 0 4px 20px rgba(2,128,144,0.18)` : "0 2px 12px rgba(10,35,66,0.07)",
              cursor: MATURITY_DIMS[p.id] ? "pointer" : "default",
              transition: "all 0.2s", opacity: MATURITY_DIMS[p.id] ? 1 : 0.7,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.navy }}>{p.name}</div>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                border: `2.5px solid ${scoreColor(p.maturity)}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: scoreColor(p.maturity) + "18"
              }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: scoreColor(p.maturity) }}>{p.maturity}</span>
              </div>
            </div>
            <div style={{ fontSize: 10, color: C.mid, marginBottom: 8 }}>{p.domain}</div>
            <ProgressBar value={p.maturity * 10} color={scoreColor(p.maturity)} />
            {MATURITY_DIMS[p.id] && (
              <div style={{ marginTop: 8, fontSize: 10, color: C.teal, fontWeight: 600 }}>Click for details →</div>
            )}
          </div>
        ))}
      </div>

      {/* Detail panel */}
      {dims && proj && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.navy }}>{proj.name} · Dimension Breakdown</h3>
            {dims.map((d, i) => (
              <div key={i} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: C.dark }}>{d.d}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: scoreColor(d.v) }}>{d.v}/10</span>
                </div>
                <ProgressBar value={d.v * 10} color={scoreColor(d.v)} />
              </div>
            ))}
          </div>
          <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 700, color: C.navy }}>{proj.name} · Maturity Radar</h3>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                <PolarGrid stroke={C.light} />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: C.slate }} />
                <Radar name={proj.name} dataKey="value" stroke={C.teal} fill={C.teal} fillOpacity={0.25} strokeWidth={2} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

function KPIs() {
  const topKpis = [
    { label: "Portfolio ROI",   value: "+34%",  desc: "vs. previous year",     color: C.mint, icon: "↗" },
    { label: "Cost Avoidance",  value: "€1.8M", desc: "via early AI insights", color: C.teal, icon: "€" },
    { label: "Time-to-Insight", value: "-40%",  desc: "lead optimization",     color: C.blue, icon: "⚡" },
    { label: "Cycle Time",      value: "-22%",  desc: "hit-to-lead phase",     color: C.gold, icon: "⏱" },
  ];

  const budgetVsActual = PROJECTS.map(p => ({ name: p.name, Budget: p.budget, Spent: p.spent }));

  return (
    <div>
      <SectionHeader title="KPIs & ROI Tracking" subtitle="Financial Performance · Value Generation · FY2025" />

      <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
        {topKpis.map((k, i) => (
          <div key={i} style={{
            flex: 1, minWidth: 160, background: C.white, borderRadius: 12, padding: "20px 22px",
            boxShadow: "0 2px 16px rgba(10,35,66,0.07)",
            borderLeft: `4px solid ${k.color}`,
            transition: "transform 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
          onMouseLeave={e => e.currentTarget.style.transform = ""}
          >
            <div style={{ fontSize: 24 }}>{k.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: k.color, lineHeight: 1.1, marginTop: 4, fontFamily: "'Sora', sans-serif" }}>{k.value}</div>
            <div style={{ fontSize: 11, color: C.mid, marginTop: 3 }}>{k.desc}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.dark, marginTop: 6 }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}>
        <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.navy }}>Budget vs. Actual Spend (k€)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={budgetVsActual} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.light} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 9.5, fill: C.slate }} />
              <YAxis tick={{ fontSize: 10, fill: C.slate }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Budget" fill={C.blue} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Spent" fill={C.mint} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.navy }}>Portfolio ROI Trend (quarterly)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={ROI_TREND}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.light} vertical={false} />
              <XAxis dataKey="q" tick={{ fontSize: 9.5, fill: C.slate }} />
              <YAxis tick={{ fontSize: 10, fill: C.slate }} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={v => [`${v}%`, "ROI"]} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }} />
              <Line type="monotone" dataKey="roi" stroke={C.mint} strokeWidth={3}
                dot={<Dot r={4} fill={C.mint} stroke={C.white} strokeWidth={2} />}
                activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function RiskManagement() {
  const levelColor = { HIGH: C.red, MED: C.gold, LOW: C.mint };
  const cellColor = (prob, impact) => {
    const score = prob * impact;
    if (score >= 4) return C.red;
    if (score >= 2) return C.gold;
    return C.light;
  };

  const riskByLevel = [
    { label: "HIGH", count: RISKS.filter(r => r.level === "HIGH").length, color: C.red },
    { label: "MED",  count: RISKS.filter(r => r.level === "MED").length,  color: C.gold },
    { label: "LOW",  count: RISKS.filter(r => r.level === "LOW").length,  color: C.mint },
  ];

  return (
    <div>
      <SectionHeader title="Risk Management" subtitle="Risk Register · Heat Matrix · Mitigation Actions" />

      {/* Summary pills */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        {riskByLevel.map(r => (
          <div key={r.label} style={{
            background: r.color + "15", border: `1.5px solid ${r.color}40`,
            borderRadius: 10, padding: "12px 20px", textAlign: "center", minWidth: 100
          }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: r.color }}>{r.count}</div>
            <div style={{ fontSize: 11, color: C.slate, marginTop: 2 }}>{r.label} Risk</div>
          </div>
        ))}
        <div style={{ background: C.navy + "0D", border: `1.5px solid ${C.navy}25`, borderRadius: 10, padding: "12px 20px", textAlign: "center", minWidth: 100 }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.navy }}>{RISKS.length}</div>
          <div style={{ fontSize: 11, color: C.slate, marginTop: 2 }}>Total Risks</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 20 }}>
        {/* Heat matrix */}
        <div style={{ background: C.white, borderRadius: 12, padding: "20px 24px", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: C.navy }}>Risk Heat Matrix</h3>

          <div style={{ display: "flex", gap: 0 }}>
            {/* Y axis label */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-around", paddingRight: 8, paddingBottom: 28 }}>
              {["High", "Med", "Low"].map(l => (
                <div key={l} style={{ fontSize: 10, color: C.mid, textAlign: "right", lineHeight: 1 }}>{l}</div>
              ))}
            </div>

            <div style={{ flex: 1 }}>
              {/* Grid */}
              {[2, 1, 0].map(prob => (
                <div key={prob} style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                  {[0, 1, 2].map(impact => {
                    const bg = cellColor(prob + 1, impact + 1);
                    const dotRisks = RISKS.filter(r => r.prob === prob + 1 && r.impact === impact + 1);
                    return (
                      <div key={impact} style={{
                        flex: 1, aspectRatio: "1", borderRadius: 6,
                        background: bg === C.light ? C.light : bg + "30",
                        border: `1px solid ${bg === C.light ? "#ddd" : bg + "60"}`,
                        display: "flex", flexDirection: "column", alignItems: "center",
                        justifyContent: "center", gap: 2, padding: 4, minHeight: 64
                      }}>
                        {dotRisks.map((r, i) => (
                          <div key={i} title={r.risk} style={{ width: 10, height: 10, borderRadius: "50%", background: levelColor[r.level], cursor: "pointer" }} />
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}

              {/* X axis labels */}
              <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                {["Low", "Med", "High"].map(l => (
                  <div key={l} style={{ flex: 1, fontSize: 10, color: C.mid, textAlign: "center" }}>{l}</div>
                ))}
              </div>
              <div style={{ fontSize: 10, color: C.mid, textAlign: "center", marginTop: 4 }}>Impact →</div>
            </div>
          </div>
          <div style={{ fontSize: 10, color: C.mid, marginTop: 4 }}>← Likelihood</div>
        </div>

        {/* Risk register */}
        <div style={{ background: C.white, borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 16px rgba(10,35,66,0.07)" }}>
          <div style={{ background: C.navy, padding: "12px 16px" }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: C.white }}>Active Risk Register</h3>
          </div>
          {RISKS.map((r, i) => {
            const lc = levelColor[r.level];
            return (
              <div key={i} style={{
                padding: "14px 16px",
                borderBottom: `1px solid ${C.light}`,
                borderLeft: `3px solid ${lc}`,
                background: i % 2 === 0 ? C.white : C.off,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.navy }}>{r.risk}</div>
                    <div style={{ fontSize: 11, color: C.mid, marginTop: 2, fontStyle: "italic" }}>{r.project}</div>
                  </div>
                  <Badge text={r.level} color={lc} />
                </div>
                <div style={{ fontSize: 11, color: C.slate, background: C.off, padding: "6px 8px", borderRadius: 5 }}>
                  → {r.action}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN APP ───────────────────────────────────────────── */
export default function App() {
  const [active, setActive] = useState("overview");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Inject Google Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    setTimeout(() => setMounted(true), 100);
  }, []);

  const sections = { overview: <Overview />, portfolio: <Portfolio />, compliance: <Compliance />, maturity: <Maturity />, kpis: <KPIs />, risks: <RiskManagement /> };

  return (
    <div style={{
      display: "flex", minHeight: "100vh",
      fontFamily: "'DM Sans', sans-serif",
      background: C.off,
      opacity: mounted ? 1 : 0,
      transition: "opacity 0.4s ease",
    }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, background: C.navy, display: "flex", flexDirection: "column",
        position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 100,
        boxShadow: "4px 0 24px rgba(10,35,66,0.2)"
      }}>
        {/* Logo area */}
        <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid rgba(255,255,255,0.08)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, background: C.mint,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, fontWeight: 800, color: C.navy
            }}>AI</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.white, lineHeight: 1.2, fontFamily: "'Sora', sans-serif" }}>Portfolio Mgmt</div>
              <div style={{ fontSize: 10, color: C.mid }}>Pharma R&D · 2025</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
          {NAV.map(item => (
            <button key={item.id} onClick={() => setActive(item.id)} style={{
              display: "flex", alignItems: "center", gap: 10,
              width: "100%", padding: "10px 14px", borderRadius: 8,
              background: active === item.id ? "rgba(2,195,154,0.15)" : "transparent",
              border: active === item.id ? `1px solid ${C.mint}30` : "1px solid transparent",
              color: active === item.id ? C.mint : C.mid,
              fontSize: 12.5, fontWeight: active === item.id ? 700 : 500,
              cursor: "pointer", textAlign: "left", transition: "all 0.15s",
              marginBottom: 2, fontFamily: "inherit"
            }}
            onMouseEnter={e => { if (active !== item.id) { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = C.white; } }}
            onMouseLeave={e => { if (active !== item.id) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.mid; } }}
            >
              <span style={{ fontSize: 16, opacity: 0.9 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: "16px 20px", borderTop: `1px solid rgba(255,255,255,0.08)` }}>
          <div style={{ fontSize: 10, color: C.slate, lineHeight: 1.6 }}>
            <div style={{ color: C.mid, fontWeight: 600, marginBottom: 2 }}>Portfolio Stats</div>
            <div>8 projects · €4.2M budget</div>
            <div>87% avg. compliance</div>
            <div style={{ marginTop: 6, color: C.mint, fontWeight: 600 }}>Q4 2025 · Live</div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ marginLeft: 240, flex: 1, padding: "32px 36px", minHeight: "100vh", maxWidth: "calc(100vw - 240px)" }}>
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {NAV.map((n, i) => {
              const isActive = n.id === active;
              const activeIdx = NAV.findIndex(n => n.id === active);
              const navIdx = NAV.findIndex(x => x.id === n.id);
              if (navIdx > activeIdx) return null;
              return (
                <span key={n.id} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {navIdx > 0 && <span style={{ color: C.mid, fontSize: 11 }}>›</span>}
                  <span style={{ fontSize: 12, color: isActive ? C.navy : C.mid, fontWeight: isActive ? 700 : 400 }}>{n.label}</span>
                </span>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ background: C.mint + "18", border: `1px solid ${C.mint}40`, borderRadius: 20, padding: "5px 12px", fontSize: 11, color: C.mint, fontWeight: 600 }}>
              ● Live Dashboard
            </div>
            <div style={{ background: C.white, border: `1.5px solid ${C.light}`, borderRadius: 20, padding: "5px 14px", fontSize: 11, color: C.slate, fontWeight: 500 }}>
              Q4 2025
            </div>
          </div>
        </div>

        {/* Section content with fade animation */}
        <div key={active} style={{ animation: "fadeIn 0.25s ease" }}>
          {sections[active]}
        </div>
      </main>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${C.light}; border-radius: 3px; }
        body { margin: 0; }
      `}</style>
    </div>
  );
}
