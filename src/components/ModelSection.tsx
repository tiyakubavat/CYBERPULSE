import { useState } from "react";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip 
} from "recharts";
import { 
  Cpu, 
  Database, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Building2, 
  ShieldAlert, 
  Sliders, 
  Activity, 
  ArrowRight,
  ChevronRight,
  Lock,
  FileSpreadsheet
} from "lucide-react";
import { motion } from "motion/react";

// Section 1: Donut Chart Data
const DONUT_DATA = [
  { name: "Synthetic Data (SMOTE)", value: 70, color: "#7c3aed", count: "1.61M", desc: "Balanced oversampling of extreme edge-case fraud vectors" },
  { name: "Public Datasets (Kaggle/RBI)", value: 20, color: "#ec4899", count: "460K", desc: "Historical anonymized banking and UPI settlement logs" },
  { name: "RBI/NPCI Statistics", value: 10, color: "#06b6d4", count: "230K", desc: "Regulatory fraud report filings & high-risk merchant telemetry" }
];

// Section 2: Real Indian Fraud Cases
const INDIAN_FRAUD_CASES = [
  {
    caseName: "Jamtara Phishing Gang",
    amount: "₹1,000+ Cr",
    pattern: "New device + odd hours + phishing links",
    location: "Jharkhand Hub",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20"
  },
  {
    caseName: "Mewat Mule Network",
    amount: "₹500+ Cr",
    pattern: "Rapid account hops + small test transactions",
    location: "Haryana/Rajasthan Cyber Belt",
    badgeColor: "bg-pink-500/10 text-pink-400 border-pink-500/20"
  },
  {
    caseName: "Sukesh Chandrashekhar",
    amount: "₹200 Cr",
    pattern: "Impersonation + single large transfer",
    location: "High-Profile VIP Fraud",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20"
  },
  {
    caseName: "Punjab National Bank",
    amount: "₹13,000 Cr",
    pattern: "Velocity spike + location mismatch",
    location: "LoU/Trade Finance Breach",
    badgeColor: "bg-red-500/10 text-red-400 border-red-500/20"
  },
  {
    caseName: "OLX Cyber Scam",
    amount: "₹100+ Cr",
    pattern: "First transaction high value + new device",
    location: "Pan-India Marketplace Scam",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
  }
];

// Section 3: Performance Stats
const METRICS = [
  { label: "Accuracy", value: "94.2%", detail: "Overall model correctness across 2.3M evaluation runs", color: "from-purple-500 to-indigo-500", glow: "shadow-[0_0_20px_rgba(124,58,237,0.25)]" },
  { label: "Precision", value: "91.8%", detail: "Low false positives, minimizing legitimate user friction", color: "from-pink-500 to-rose-500", glow: "shadow-[0_0_20px_rgba(236,72,153,0.25)]" },
  { label: "Recall", value: "96.3%", detail: "High sensitivity catching 96.3% of true fraud vectors", color: "from-cyan-500 to-blue-500", glow: "shadow-[0_0_20px_rgba(6,182,212,0.25)]" },
  { label: "False Positive Rate", value: "2.3%", detail: "Industry-leading baseline preserving smooth checkout flow", color: "from-emerald-500 to-teal-500", glow: "shadow-[0_0_20px_rgba(16,185,129,0.25)]" }
];

// Section 4: Feature Engineering Badges
const FEATURES = [
  { name: "Device Fingerprinting", category: "Hardware & Telemetry", icon: Cpu, desc: "SIM swap detection, hardware UUID, emulator/sandbox checks" },
  { name: "Transaction Velocity", category: "Temporal Analysis", icon: Activity, desc: "1-hour & 24-hour frequency spikes, micro-burst test transfers" },
  { name: "Hour-of-Day Risk", category: "Behavioral Timing", icon: Sliders, desc: "Circadian sleep-window anomalies, odd-hours money transfers" },
  { name: "Merchant Category Risk", category: "Counterparty Profiling", icon: Building2, desc: "High-risk MCC tracking, crypto OTC desks, peer-to-peer mule nodes" },
  { name: "Geographic Anomaly", category: "Spatial Intelligence", icon: ShieldAlert, desc: "Impossible speed hops (km/h), IP ASN proxy and VPN detection" },
  { name: "Behavioral Baseline", category: "Account History", icon: Layers, desc: "Account age, beneficiary age, average transaction ratio deviation" }
];

// Section 5: Training Pipeline Timeline
const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Raw Data Collection",
    subtitle: "RBI + Kaggle + Case Studies",
    desc: "Aggregated 2.3M historical UPI, AEPS, and netbanking transaction logs enriched with Indian financial fraud case patterns.",
    icon: Database,
    accent: "border-purple-500/40 text-purple-400 bg-purple-500/10"
  },
  {
    step: "02",
    title: "SMOTE Oversampling",
    subtitle: "0.1% fraud → balanced dataset",
    desc: "Applied Synthetic Minority Over-sampling Technique to resolve severe class imbalance without losing subtle risk signals.",
    icon: Sparkles,
    accent: "border-pink-500/40 text-pink-400 bg-pink-500/10"
  },
  {
    step: "03",
    title: "XGBoost Training",
    subtitle: "2.3M transactions, 47 features",
    desc: "Trained gradient boosted decision trees with custom loss functions optimizing low latency (sub-15ms) inference.",
    icon: Cpu,
    accent: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10"
  },
  {
    step: "04",
    title: "SHAP Calibration",
    subtitle: "Explainability layer",
    desc: "Generated exact Shapley additive explanations for every score output, providing human-interpretable audit trails.",
    icon: Layers,
    accent: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
  }
];

export default function ModelSection() {
  const [activeHoverSegment, setActiveHoverSegment] = useState<number | null>(null);

  return (
    <section id="model" className="py-24 border-b border-white/[0.05] relative bg-[#030309] overflow-hidden">
      {/* Background ambient light effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-900/15 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-pink-900/15 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-20">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono font-bold tracking-widest uppercase">
            <Cpu className="w-3.5 h-3.5" />
            AI Model Architecture & Training Rigor
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            Engineered on <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">2.3M Real-World Transactions</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base font-sans leading-relaxed">
            The CyberPulse risk model combines high-precision gradient boosted decision trees with SMOTE synthetic balance and SHAP explainability anchors trained directly against historic Indian cybercrime patterns.
          </p>
        </div>

        {/* SECTION 1: TRAINING DATA COMPOSITION (DONUT CHART) */}
        <div className="bg-[#060613]/80 border border-white/[0.08] rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-gray-800/80 pb-4 mb-6">
            <div>
              <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest block mb-1">
                SECTION 01 // DATASET ARCHITECTURE
              </span>
              <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
                <Database className="w-5 h-5 text-purple-400" />
                Training Data Composition
              </h3>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-gray-400 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.05]">
              <FileSpreadsheet className="w-4 h-4 text-cyan-400" />
              <span>Dataset Size: <strong className="text-white">2,300,000 Records</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Recharts Donut Chart */}
            <div className="lg:col-span-5 relative flex items-center justify-center min-h-[300px]">
              <div className="w-full h-[280px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={DONUT_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={75}
                      outerRadius={110}
                      paddingAngle={4}
                      dataKey="value"
                      isAnimationActive={false}
                      onMouseEnter={(_, index) => setActiveHoverSegment(index)}
                      onMouseLeave={() => setActiveHoverSegment(null)}
                    >
                      {DONUT_DATA.map((entry, index) => (
                        <Cell 
                          key={`cell-${entry.name || index}`} 
                          fill={entry.color} 
                          stroke="#060613"
                          strokeWidth={3}
                          style={{
                            filter: activeHoverSegment === index ? `drop-shadow(0 0 12px ${entry.color})` : 'none',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                          }}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-[#0a0a1a] border border-white/10 p-3 rounded-lg shadow-xl font-mono text-xs text-white">
                              <div className="font-bold flex items-center gap-1.5" style={{ color: data.color }}>
                                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: data.color }} />
                                {data.name}
                              </div>
                              <div className="text-gray-300 mt-1">{data.value}% of total dataset ({data.count})</div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Donut Center Text Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                  <span className="text-2xl md:text-3xl font-black font-mono text-white tracking-tight">
                    2.3M
                  </span>
                  <span className="text-[10px] font-mono text-gray-400 tracking-wider uppercase">
                    Transactions
                  </span>
                </div>
              </div>
            </div>

            {/* Segment Explanations */}
            <div className="lg:col-span-7 space-y-4">
              {DONUT_DATA.map((item, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setActiveHoverSegment(index)}
                  onMouseLeave={() => setActiveHoverSegment(null)}
                  className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                    activeHoverSegment === index
                      ? "bg-white/[0.06] border-white/20 shadow-lg"
                      : "bg-[#020208]/70 border-white/[0.05] hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <span 
                        className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm" 
                        style={{ backgroundColor: item.color }} 
                      />
                      <h4 className="font-mono font-bold text-sm text-white">
                        {item.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="px-2 py-0.5 rounded font-bold text-white" style={{ backgroundColor: `${item.color}30`, border: `1px solid ${item.color}50` }}>
                        {item.value}%
                      </span>
                      <span className="text-gray-400">({item.count})</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 font-sans pl-6">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* SECTION 2: REAL INDIAN FRAUD CASES USED AS TRAINING ANCHORS */}
        <div className="bg-[#060613]/80 border border-white/[0.08] rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center justify-between border-b border-gray-800/80 pb-4 mb-6">
            <div>
              <span className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-widest block mb-1">
                SECTION 02 // HISTORICAL BENCHMARKS
              </span>
              <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-pink-400" />
                Real Indian Fraud Cases Used as Training Anchors
              </h3>
            </div>
            <span className="text-xs font-mono text-gray-400 hidden sm:inline-block">
              Calibrated on High-Impact RBI Case Studies
            </span>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4 font-bold">Case Name</th>
                  <th className="py-3 px-4 font-bold">Estimated Amount</th>
                  <th className="py-3 px-4 font-bold">Fraud Pattern Trained into Model</th>
                  <th className="py-3 px-4 font-bold text-right">Geographic / Origin Hub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50 text-gray-300">
                {INDIAN_FRAUD_CASES.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="py-4 px-4 font-bold text-white group-hover:text-pink-300 transition-colors">
                      <div className="flex items-center gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                        <span>{row.caseName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-block px-2.5 py-1 rounded font-bold border ${row.badgeColor}`}>
                        {row.amount}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-sans text-xs text-gray-300">
                      <span className="font-mono text-cyan-300 font-medium">
                        {row.pattern}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right text-gray-400 font-sans text-xs">
                      {row.location}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Card View */}
          <div className="md:hidden space-y-3">
            {INDIAN_FRAUD_CASES.map((row, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#020208] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono font-bold text-white text-sm">
                    {row.caseName}
                  </h4>
                  <span className={`px-2 py-0.5 rounded font-mono text-xs font-bold border ${row.badgeColor}`}>
                    {row.amount}
                  </span>
                </div>
                <p className="text-xs font-mono text-cyan-300">
                  <strong className="text-gray-400 font-sans">Pattern:</strong> {row.pattern}
                </p>
                <p className="text-[11px] text-gray-400 font-sans">
                  Origin: {row.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: MODEL PERFORMANCE METRICS */}
        <div>
          <div className="mb-6">
            <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest block mb-1">
              SECTION 03 // BENCHMARK VERIFICATION
            </span>
            <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-cyan-400" />
              Model Performance Metrics
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {METRICS.map((metric, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`p-6 rounded-2xl bg-[#060613]/90 border border-white/[0.08] backdrop-blur-xl relative overflow-hidden flex flex-col justify-between ${metric.glow}`}
              >
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                    {metric.label}
                  </span>
                  <div className={`text-4xl md:text-5xl font-black font-mono bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
                    {metric.value}
                  </div>
                </div>
                <p className="text-xs text-gray-400 font-sans mt-4 leading-relaxed border-t border-gray-800/60 pt-3">
                  {metric.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION 4: FEATURE ENGINEERING */}
        <div className="bg-[#060613]/80 border border-white/[0.08] rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
          <div className="border-b border-gray-800/80 pb-4 mb-6">
            <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest block mb-1">
              SECTION 04 // INPUT VECTOR PIPELINE
            </span>
            <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
              <Sliders className="w-5 h-5 text-purple-400" />
              Feature Engineering (47 Telemetry Signals)
            </h3>
          </div>

          {/* Pill/Badge Wrap Layout */}
          <div className="flex flex-wrap gap-3 mb-8">
            {FEATURES.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <div
                  key={idx}
                  className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#020208] border border-white/[0.1] hover:border-purple-500/50 hover:bg-purple-500/10 transition-all cursor-pointer shadow-md"
                >
                  <span className="p-1 rounded-full bg-purple-500/20 text-purple-300 group-hover:scale-110 transition-transform">
                    <IconComp className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-gray-200 group-hover:text-white transition-colors">
                    {feat.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Detailed Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <div key={idx} className="p-4 rounded-xl bg-[#020208]/90 border border-white/[0.05] hover:border-white/10 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-bold text-white">
                        {feat.name}
                      </h4>
                      <span className="text-[10px] text-gray-500 font-mono">
                        {feat.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 5: TRAINING PIPELINE TIMELINE (STEPPER) */}
        <div className="bg-[#060613]/80 border border-white/[0.08] rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
          <div className="border-b border-gray-800/80 pb-4 mb-8">
            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block mb-1">
              SECTION 05 // END-TO-END EXECUTION
            </span>
            <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-400" />
              Training Pipeline Timeline
            </h3>
          </div>

          {/* Stepper Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {PIPELINE_STEPS.map((stepItem, idx) => {
              const StepIcon = stepItem.icon;
              return (
                <div key={idx} className="relative group">
                  
                  {/* Connecting Line between steps on desktop */}
                  {idx < PIPELINE_STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-7 left-1/2 w-full h-[2px] bg-gradient-to-r from-gray-700 via-gray-800 to-transparent z-0" />
                  )}

                  <div className="relative z-10 p-5 rounded-2xl bg-[#020208] border border-white/[0.06] hover:border-purple-500/40 transition-all duration-300 space-y-3 h-full flex flex-col justify-between">
                    <div>
                      {/* Step Header Badge */}
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-2.5 py-1 rounded-full font-mono text-xs font-bold border ${stepItem.accent}`}>
                          STEP {stepItem.step}
                        </span>
                        <div className="p-2 rounded-xl bg-white/[0.03] text-gray-400 border border-white/[0.05]">
                          <StepIcon className="w-4 h-4" />
                        </div>
                      </div>

                      <h4 className="font-mono text-sm font-bold text-white">
                        {stepItem.title}
                      </h4>
                      <p className="text-[11px] font-mono text-purple-300/80 mt-0.5">
                        {stepItem.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-gray-400 font-sans leading-relaxed pt-2 border-t border-gray-800/60">
                      {stepItem.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
