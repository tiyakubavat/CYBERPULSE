import { motion } from "motion/react";
import { AlertCircle, Clock, EyeOff, ShieldAlert, Award } from "lucide-react";

export default function ProblemChallenges() {
  const stats = [
    {
      id: "stat-1",
      value: "₹21,750 Cr",
      label: "Lost to UPI Fraud in 2024",
      desc: "An unprecedented surge in online transaction fraud, threatening public trust.",
      borderCol: "border-red-500/30",
      textCol: "text-red-400",
      glow: "shadow-[0_0_20px_rgba(239,68,68,0.1)]",
    },
    {
      id: "stat-2",
      value: "Hours/Days",
      label: "Average Detection Delay",
      desc: "Traditional batch systems detect suspicious activity long after the money is gone.",
      borderCol: "border-pink-500/30",
      textCol: "text-pink-400",
      glow: "shadow-[0_0_20px_rgba(236,72,153,0.1)]",
    },
    {
      id: "stat-3",
      value: "0% Context",
      label: "Explainability Rate",
      desc: "Legacy rules engines flag anomalies without explaining the underlying ML reasoning.",
      borderCol: "border-purple-500/30",
      textCol: "text-purple-400",
      glow: "shadow-[0_0_20px_rgba(168,85,247,0.1)]",
    },
  ];

  const challenges = [
    {
      id: "challenge-1",
      title: "The \"Black Box\" Problem",
      icon: <EyeOff className="w-8 h-8 text-pink-500" />,
      desc: "Current machine learning systems flag fraud as a single score without context. Bank security analysts waste critical hours manual-auditing logs to verify if a flag was a true positive or a false alarm, second-guessing the system.",
      badge: "No Explanation",
    },
    {
      id: "challenge-2",
      title: "Fatal Processing Latency",
      icon: <Clock className="w-8 h-8 text-cyan-500 animate-pulse" />,
      desc: "Most fraud protection works on offline batch processing or delayed data lakes. By the time a suspicious velocity pattern is flagged, the malicious actor has already transferred the loot through multiple layers of mule accounts.",
      badge: "Delayed Response",
    },
    {
      id: "challenge-3",
      title: "Total Blind Spot",
      icon: <AlertCircle className="w-8 h-8 text-purple-500" />,
      desc: "Analysts look at infinite spreadsheet rows of transactions. Without dynamic pattern visualizers and network graphs, complex attacks targeting multiple vulnerable merchants are caught far too late.",
      badge: "Invisible Patterns",
    },
  ];

  return (
    <div>
      {/* SECTION 2 — Problem Statement */}
      <section id="problem" className="relative py-24 bg-[#030308] overflow-hidden">
        {/* Decorative Grid Line */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-blue-500/10 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">
              SECTION 02 &bull; THE PROBLEM
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
              UPI Transactions are Instant. Fraud is Too.
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              As India shifts to a digital-first cash-free ecosystem, UPI fraud has scaled exponentially, exposing the vulnerability of current banking infrastructure.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`p-8 rounded-xl bg-[#080814]/60 border border-white/[0.04] ${stat.glow} backdrop-blur-md hover:border-blue-500/30 transition-all duration-300 group`}
              >
                <div className={`text-4xl md:text-5xl font-mono font-black ${stat.textCol} mb-2 group-hover:scale-105 transition-transform duration-300 origin-left`}>
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-gray-200 mb-2 tracking-wide font-sans">
                  {stat.label}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mission Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 rounded-2xl bg-gradient-to-r from-[#07091a] via-[#0b071a] to-[#0a071a] border border-white/[0.05] text-center max-w-4xl mx-auto shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
          >
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-blue-500/10 mb-4 border border-blue-500/30">
              <Award className="w-6 h-6 text-cyan-400" />
            </div>
            <h4 className="text-lg font-bold text-gray-200 mb-2">
              CyberPulse Mission Statement
            </h4>
            <p className="text-lg md:text-xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 font-medium leading-relaxed italic">
              "To secure India's instant payment network by delivering sub-second, explainable fraud scoring, transforming security analysts from passive observers to real-time interceptors."
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — Existing Challenges */}
      <section className="relative py-24 bg-[#020205] overflow-hidden">
        {/* Decorative Grid Line */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-purple-500/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-pink-500 uppercase mb-2">
              SECTION 03 &bull; THE CHALLENGES
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
              Why Existing Systems Fail
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Legacy fraud monitoring mechanisms were engineered for card transactions, failing to adapt to the velocity of UPI.
            </p>
          </div>

          {/* Challenges 3-Card Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {challenges.map((challenge, i) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative p-8 rounded-xl bg-gradient-to-b from-[#080816] to-[#030308] border border-white/[0.04] hover:border-pink-500/20 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] group"
              >
                {/* Neon glow effect on hover */}
                <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-b from-transparent via-transparent to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-lg bg-gray-900 border border-gray-800 group-hover:border-pink-500/20 transition-colors">
                    {challenge.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-gray-900 border border-gray-800 text-gray-400 tracking-wider uppercase">
                    {challenge.badge}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-white mb-4 font-sans group-hover:text-pink-400 transition-colors">
                  {challenge.title}
                </h4>
                
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  {challenge.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
