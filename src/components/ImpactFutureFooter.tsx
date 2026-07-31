import { motion } from "motion/react";
import { 
  Zap, 
  Users, 
  DollarSign, 
  CheckCircle, 
  GitBranch, 
  Settings, 
  Lock, 
  ArrowUp,
  Award
} from "lucide-react";

interface ImpactFutureFooterProps {
  onScrollToDemo: () => void;
}

export default function ImpactFutureFooter({ onScrollToDemo }: ImpactFutureFooterProps) {
  const impacts = [
    {
      title: "Sub-Second Response",
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      desc: "Shifts UPI security from passive post-facto audit logs to direct active inline blocking, intercepting threats in under 100 milliseconds.",
      stat: "99.8% Faster",
      color: "border-cyan-500/20 text-cyan-400"
    },
    {
      title: "Enhanced Analyst Efficiency",
      icon: <Users className="w-5 h-5 text-purple-400" />,
      desc: "SHAP-driven explainable local weight bars clear the mystery out of flagged events, lowering investigative times and false alarms.",
      stat: "4x Speedup",
      color: "border-purple-500/20 text-purple-400"
    },
    {
      title: "Direct Financial Savings",
      icon: <DollarSign className="w-5 h-5 text-pink-400" />,
      desc: "Clamps down immediately on complex multi-tier money mule syndicates by freezing transactional hops as soon as speed anomalies hit.",
      stat: "₹150+ Cr Saved",
      color: "border-pink-500/20 text-pink-400"
    },
    {
      title: "Trust & Transparency",
      icon: <CheckCircle className="w-5 h-5 text-emerald-400" />,
      desc: "Allows banking compliance teams and regulators to audit actual machine learning explanations with strict, robust audit trails.",
      stat: "100% Auditable",
      color: "border-emerald-500/20 text-emerald-400"
    }
  ];

  const futures = [
    {
      title: "Graph Neural Networks (GNNs)",
      icon: <GitBranch className="w-6 h-6 text-cyan-400" />,
      desc: "Upgrading our mathematical processing layer to run Graph-based networks. This allows the algorithm to detect complex cyclic transfers and layered dummy accounts active across multiple banks simultaneously."
    },
    {
      title: "Automated Intervention",
      icon: <Settings className="w-6 h-6 text-purple-400 animate-spin-slow" />,
      desc: "Transitioning from warning-based alert streams to autonomous transactional blocks. Incorporates dynamic friction, immediately spawning OTP limits or biometric challenges on suspicious transfers."
    },
    {
      title: "Federated Learning Co-ops",
      icon: <Lock className="w-6 h-6 text-pink-400" />,
      desc: "Enabling co-op machine learning where multiple private banking systems collaboratively train standard fraud weights without exposing sensitive, personal client transaction data."
    }
  ];

  return (
    <div>
      {/* SECTION 10 — Expected Impact */}
      <section id="impact" className="relative py-24 bg-[#020205] overflow-hidden">
        {/* Horizontal grid divider */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-pink-500/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-pink-500 uppercase mb-2">
              SECTION 10 &bull; PROJECT IMPACT
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
              Real Value, Engineered at Scale
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-xs md:text-sm">
              How CyberPulse transforms payment ecosystem security, changing banking infrastructure from reactive posture to real-time defense.
            </p>
          </div>

          {/* Impact cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impacts.map((imp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`p-6 rounded-xl bg-gradient-to-b from-[#080816] to-[#03030a] border border-white/[0.05] hover:border-pink-500/20 hover:shadow-[0_8px_35px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-2.5 rounded-lg bg-gray-950 border border-gray-900 group-hover:border-pink-500/20 transition-all">
                      {imp.icon}
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-500">
                      BENEFIT 0{idx + 1}
                    </span>
                  </div>

                  <h4 className="text-md font-bold text-gray-200 mb-2 leading-snug font-sans group-hover:text-pink-400 transition-colors">
                    {imp.title}
                  </h4>

                  <p className="text-xs text-gray-500 leading-relaxed mb-6 font-sans">
                    {imp.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-900/60 flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-gray-500 uppercase">PROJ METRIC</span>
                  <span className="text-xs font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                    {imp.stat}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — Future Scope */}
      <section id="future" className="relative py-24 bg-[#020205] overflow-hidden">
        {/* Horizontal grid divider */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />

        {/* Ambient spot */}
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">
              SECTION 11 &bull; FUTURE VENTURES
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
              Our Vision for Tomorrow
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-xs md:text-sm">
              Our roadmap doesn't end with dashboard alerts. We are engineering the future of payment trust systems.
            </p>
          </div>

          {/* Future cards grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {futures.map((fut, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-8 rounded-xl bg-gradient-to-b from-[#060618] to-[#020208] border border-white/[0.05] hover:border-cyan-500/20 transition-all duration-300 relative group"
              >
                {/* Accent top border glow */}
                <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="p-3 rounded-lg bg-gray-950 border border-gray-900 w-fit mb-6 group-hover:border-cyan-500/20 transition-colors">
                  {fut.icon}
                </div>

                <h4 className="text-lg font-bold text-gray-200 mb-3 group-hover:text-cyan-400 transition-colors">
                  {fut.title}
                </h4>

                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  {fut.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative bg-[#010104] text-white py-16 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
          
          {/* Logo Title */}
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold font-sans tracking-tight bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              CyberPulse
            </span>
          </div>

          <p className="text-xs text-gray-400 font-sans max-w-md mb-8">
            Real-time UPI Fraud Detection with Explainable Alerts.
            Designed for the National Security Hackathon &amp; Pitch Competitions.
          </p>

          {/* Credits Box */}
          <div className="p-4 rounded-xl bg-[#030308] border border-white/[0.04] max-w-lg mb-8 font-mono text-[10px] text-gray-500 leading-relaxed">
            <span className="text-gray-300 font-bold block mb-1">Amrita School of Computing</span>
            Department of Computer Science &amp; Engineering &bull; Coimbatore Campus
            <br />
            Pitch Project Demo &bull; Academic Year 2026-2027
          </div>

          {/* Back to top CTA */}
          <button
            onClick={onScrollToDemo}
            className="group px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-mono text-xs font-bold tracking-widest cursor-pointer hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex items-center gap-2"
          >
            <ArrowUp className="w-4 h-4 animate-bounce" />
            LAUNCH LIVE CONSOLE
          </button>

          <div className="mt-12 text-[10px] text-gray-600 font-mono">
            &copy; 2026 CyberPulse Teams. All rights reserved. Encrypted secure preview mode.
          </div>

        </div>
      </footer>
    </div>
  );
}
