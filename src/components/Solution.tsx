import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Zap, Activity, Info, Sparkles, CheckCircle } from "lucide-react";

export default function Solution() {
  const [animationTick, setAnimationTick] = useState(0);

  // Trigger re-runs of the horizontal bar animation for demonstrative effect
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationTick((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="solution" className="relative py-24 bg-[#030308] overflow-hidden">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">
            SECTION 04 &bull; OUR PROPOSED SOLUTION
          </h2>
          <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
            The CyberPulse Paradigm
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Replacing slow heuristics with instant, machine-learned inference and providing deep, explainable contexts for every flagged action.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Real-Time Detection */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-8 rounded-xl bg-gradient-to-b from-[#080816] to-[#030308] border border-white/[0.04] hover:border-cyan-500/20 transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.5)] flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Zap className="w-6 h-6 animate-pulse" />
                </div>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-1 rounded border border-cyan-500/10">
                  Sub-Second Scoring
                </span>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Real-Time Detection
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Every single UPI transaction goes through our low-latency evaluation pipelines. Using in-memory caches, CyberPulse computes anomalies and issues danger scores in under <span className="text-cyan-400 font-semibold">100ms</span>. There are absolutely no batches or queues; threats are stopped on-the-wire.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-gray-500 border-t border-gray-900 pt-4 font-sans">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> Runs inside API gateway interceptors
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> Integrates seamlessly with UPI switches
              </li>
            </ul>
          </motion.div>

          {/* Card 2: Explainable Alerts (With Stacked Bar) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-8 rounded-xl bg-gradient-to-b from-[#0a071c]/90 to-[#04030d]/95 border border-purple-500/15 hover:border-purple-500/40 shadow-[0_12px_40px_rgba(168,85,247,0.04)] transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Ambient purple spotlight */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 blur-xl rounded-full" />
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                  <Info className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono text-purple-400 bg-purple-950/40 px-2 py-1 rounded border border-purple-500/10">
                  SHAP Explainability
                </span>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Explainable Alerts
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Instead of simple binary "yes/no" classifications, our SHAP module outputs exact contribution percentages. Analysts see instantly *why* a transaction is flagged, eliminating guesswork and boosting security audit speeds.
              </p>

              {/* DEMO STACKED BAR CHART */}
              <div className="bg-[#030308] border border-white/[0.04] rounded-xl p-4 mt-2 mb-6">
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono mb-2">
                  <span>ML EXPLANATION BREAKDOWN</span>
                  <span className="text-pink-400 font-bold">RISK: HIGH (87%)</span>
                </div>

                {/* Animated stacked horizontal bar */}
                <div key={animationTick} className="h-6 w-full rounded-md bg-gray-950 overflow-hidden flex text-[10px] font-mono font-bold text-white text-center">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "50%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="bg-cyan-500 flex items-center justify-center cursor-help"
                    title="New Device contribution: 50%"
                  >
                    <span>50%</span>
                  </motion.div>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "30%" }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="bg-purple-500 flex items-center justify-center border-l border-gray-950 cursor-help"
                    title="2:00 AM context contribution: 30%"
                  >
                    <span>30%</span>
                  </motion.div>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "20%" }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="bg-pink-500 flex items-center justify-center border-l border-gray-950 cursor-help"
                    title="Amount Spike contribution: 20%"
                  >
                    <span>20%</span>
                  </motion.div>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-3 gap-1 mt-3 text-[9px] font-mono">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-sm bg-cyan-500 inline-block" />
                    <span className="text-gray-300">New Device</span>
                  </div>
                  <div className="flex items-center gap-1 justify-center">
                    <span className="w-2 h-2 rounded-sm bg-purple-500 inline-block" />
                    <span className="text-gray-300">2:00 AM</span>
                  </div>
                  <div className="flex items-center gap-1 justify-end">
                    <span className="w-2 h-2 rounded-sm bg-pink-500 inline-block" />
                    <span className="text-gray-300">Amt Spike</span>
                  </div>
                </div>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-gray-500 border-t border-gray-900 pt-4 font-sans">
              <li className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Replaces dry scores with visual narratives
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Cuts audit overhead by up to 75%
              </li>
            </ul>
          </motion.div>

          {/* Card 3: Live Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-8 rounded-xl bg-gradient-to-b from-[#080816] to-[#030308] border border-white/[0.04] hover:border-pink-500/20 transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.5)] flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                  <Activity className="w-6 h-6 animate-pulse" />
                </div>
                <span className="text-[10px] font-mono text-pink-400 bg-pink-950/40 px-2 py-1 rounded border border-pink-500/10">
                  Telemetry Console
                </span>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Live Interactive Dashboard
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                A mission-control console for banking and merchant risk operations. It visualizes UPI transaction traffic flows, flags anomalies dynamically, tracks regional hot-spots across India, and triggers automatic alert streams. Excellent for cross-bank coordination.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-gray-500 border-t border-gray-900 pt-4 font-sans">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-pink-400" /> Staggered chronological timelines
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-pink-400" /> Regional density heatmapping
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
