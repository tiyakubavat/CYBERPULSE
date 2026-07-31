import { motion } from "motion/react";
import { 
  Laptop2, 
  Cpu, 
  Binary, 
  Search, 
  Database, 
  MapPin, 
  Compass, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Workflow
} from "lucide-react";

export default function StackRoadmap() {
  const techCategories = [
    {
      title: "Frontend Console",
      icon: <Laptop2 className="text-cyan-400 w-5 h-5" />,
      glow: "border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.05)]",
      techs: ["React 19", "Tailwind CSS v4", "WebGL Canvas Graph", "Lucide Vector Icons"]
    },
    {
      title: "Backend & Data Pipeline",
      icon: <Cpu className="text-purple-400 w-5 h-5" />,
      glow: "border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.05)]",
      techs: ["FastAPI (Python)", "Node.js (Express)", "Apache Kafka Streaming", "Secure WebSockets"]
    },
    {
      title: "Machine Learning Core",
      icon: <Binary className="text-pink-400 w-5 h-5" />,
      glow: "border-pink-500/20 shadow-[0_0_15px_rgba(236,72,153,0.05)]",
      techs: ["Python AI Stack", "Scikit-Learn (Forests)", "Pandas & NumPy", "Isolation Forest ML"]
    },
    {
      title: "Explainability Engine",
      icon: <Search className="text-amber-400 w-5 h-5" />,
      glow: "border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.05)]",
      techs: ["SHAP (Game Theory)", "Feature Contribution", "Unified Local Weights", "Additive Explanations"]
    },
    {
      title: "Databases & Storage",
      icon: <Database className="text-emerald-400 w-5 h-5" />,
      glow: "border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]",
      techs: ["Redis Cache (In-Memory)", "PostgreSQL (Logs)", "TimescaleDB Metrics", "Drizzle ORM Engine"]
    }
  ];

  const roadmapPhases = [
    {
      phase: "PHASE 1",
      title: "Pipeline Infrastructure",
      desc: "Architect the real-time WebSocket communication pipelines, model data structures, database schema, and high-velocity streaming interceptors.",
      status: "COMPLETED",
      statusColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
    },
    {
      phase: "PHASE 2",
      title: "Model Training & Profiling",
      desc: "Train the Isolation Forest model on historical UPI datasets, profile user behavioral schedules, and establish secure geo-fingerprinting limits.",
      status: "COMPLETED",
      statusColor: "bg-purple-500/10 text-purple-400 border-purple-500/20"
    },
    {
      phase: "PHASE 3",
      title: "SHAP Explainability & Console",
      desc: "Integrate localized SHAP value computation libraries, build the web-based visual alerts console, and wire active notifications.",
      status: "IN ACTIVE PROGRESS",
      statusColor: "bg-pink-500/10 text-pink-400 border-pink-500/20 animate-pulse"
    },
    {
      phase: "PHASE 4",
      title: "Stress Testing & Pilot",
      desc: "Benchmark transaction pipelines up to 10,000 transactions/second, reduce false-positive parameters below 1.5%, and prepare for private sandboxed pilot.",
      status: "Q4 ROADMAP",
      statusColor: "bg-gray-900 text-gray-500 border-gray-800"
    }
  ];

  return (
    <div>
      {/* SECTION 8 — Tech Stack */}
      <section id="tech-stack" className="relative py-24 bg-[#020205] overflow-hidden">
        {/* Horizontal grid divider */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">
              SECTION 08 &bull; TECH STACK
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
              Production-Grade Infrastructure
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-xs md:text-sm">
              Engineered using microservices that seamlessly plug into standard digital payment gateways without adding structural overhead.
            </p>
          </div>

          {/* Grouped Icon Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {techCategories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`p-6 rounded-xl bg-[#070718]/80 border border-white/[0.05] hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between ${cat.glow}`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-800">
                    {cat.icon}
                    <h4 className="text-xs font-mono font-bold text-gray-200 tracking-wider">
                      {cat.title}
                    </h4>
                  </div>
                  <ul className="space-y-2.5">
                    {cat.techs.map((tech, techIdx) => (
                      <li key={techIdx} className="flex items-center gap-2 text-xs text-gray-400 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50 inline-block" />
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — Implementation Roadmap */}
      <section id="roadmap" className="relative py-24 bg-[#020205] overflow-hidden">
        {/* Horizontal grid divider */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-purple-500/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase mb-2">
              SECTION 09 &bull; IMPLEMENTATION ROADMAP
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
              Milestones to Production Scale
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-xs md:text-sm">
              Our 4-phase development track coordinates data engineering with algorithmic optimizations to guarantee seamless performance.
            </p>
          </div>

          {/* Horizontal timeline layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Visual connected vector line across phases (Desktop only) */}
            <div className="hidden md:block absolute top-[27px] left-8 right-8 h-[2px] bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-gray-800 z-0" />

            {roadmapPhases.map((phase, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative z-10 flex flex-col group"
              >
                {/* Visual Circle Marker */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center font-mono font-bold text-xs border ${
                    idx < 2 
                      ? "bg-cyan-950/40 border-cyan-500/50 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]" 
                      : idx === 2 
                      ? "bg-purple-950/40 border-purple-500/50 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                      : "bg-[#030308] border-white/[0.04] text-gray-500"
                  }`}>
                    {idx < 2 ? <CheckCircle2 className="w-5 h-5" /> : `0${idx + 1}`}
                  </div>
                  
                  {/* Status badge beside it on mobile */}
                  <div className="block md:hidden">
                    <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${phase.statusColor}`}>
                      {phase.status}
                    </span>
                  </div>
                </div>

                {/* Status badge above text (Desktop only) */}
                <div className="hidden md:block mb-3">
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${phase.statusColor}`}>
                    {phase.status}
                  </span>
                </div>

                <div className="text-[10px] font-mono text-purple-400 font-bold uppercase mb-1">
                  {phase.phase}
                </div>

                <h4 className="text-md font-bold text-gray-200 mb-2 leading-snug group-hover:text-purple-400 transition-colors">
                  {phase.title}
                </h4>

                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  {phase.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom callout */}
          <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-[#06061a]/40 to-[#0a071f]/40 border border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Workflow className="w-5 h-5 text-purple-400" />
              <p className="text-xs text-gray-400 font-sans">
                Currently tracking milestones for Phase 3: Explainability and visual analytics validation protocols.
              </p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400 tracking-wider">
              TARGET AUDIT GO-LIVE: Q1 2027
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
