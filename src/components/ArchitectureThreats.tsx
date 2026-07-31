import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  GitMerge, 
  UserCheck, 
  BarChart4, 
  ArrowRight, 
  Laptop, 
  ShieldAlert, 
  Moon, 
  Zap, 
  Network, 
  Key,
  Layers,
  Database
} from "lucide-react";

export default function ArchitectureThreats() {
  const [activeStep, setActiveStep] = useState<number>(0);

  // Auto loop through the step-by-step execution pipeline
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const architectureLayers = [
    {
      id: "layer-1",
      title: "1. Isolation Forest",
      subtitle: "Statistical Outliers",
      desc: "Fast, unsupervised anomaly detection that isolates multidimensional transaction spikes based on distance and paths.",
      color: "border-cyan-500/30 text-cyan-400 bg-cyan-950/10",
      glow: "shadow-[0_0_20px_rgba(6,182,212,0.15)]",
    },
    {
      id: "layer-2",
      title: "2. Behavioral Baseline",
      subtitle: "Personalized Profiling",
      desc: "Learns device fingerprints, location constraints, and transaction frequency specific to each individual's routine.",
      color: "border-purple-500/30 text-purple-400 bg-purple-950/10",
      glow: "shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    },
    {
      id: "layer-3",
      title: "3. SHAP Engine",
      subtitle: "Explainable Attribution",
      desc: "Computes Shapley values to identify exact mathematical feature contributions behind the final anomaly scoring.",
      color: "border-pink-500/30 text-pink-400 bg-pink-950/10",
      glow: "shadow-[0_0_20px_rgba(236,72,153,0.15)]",
    },
  ];

  const pipelineSteps = [
    {
      title: "Entry Point",
      action: "Entry at 2:00 AM on new device",
      desc: "UPI request intercepted from a rooted Android emulator with zero trusted signature matching Mumbai.",
    },
    {
      title: "Outlier Check",
      action: "Isolation Forest Score: 0.87",
      desc: "Instant assessment isolates path anomalies, flagging the high amount limit and abnormal hours.",
    },
    {
      title: "Baseline Audit",
      action: "Behavioral Deviation Detected",
      desc: "System compares current vector with historical profile. Normal transactions occur at 4 PM in Pune.",
    },
    {
      title: "Context Output",
      action: "Alert Generated with SHAP Weights",
      desc: "SHAP outputs exact weights (45% odd hour, 35% emulator, 20% amount spike), notifying the bank gateway.",
    },
  ];

  const threatModel = [
    {
      title: "Account Takeover (ATO)",
      icon: <Laptop className="w-6 h-6 text-cyan-400" />,
      desc: "Sudden modifications in device model, root credentials, or login locations, combined with immediate high-value fund sweeps.",
    },
    {
      title: "Money Mule Networks",
      icon: <Network className="w-6 h-6 text-purple-400" />,
      desc: "Cyclical or rapid-hop UPI sweeps designed to route stolen proceeds through multiple dummy proxy accounts in minutes.",
    },
    {
      title: "Temporal Anomalies",
      icon: <Moon className="w-6 h-6 text-pink-400" />,
      desc: "Unprecedented large transaction attempts initiated between midnight and 4:00 AM, contradicting historic sleep windows.",
    },
    {
      title: "Velocity Attacks",
      icon: <Zap className="w-6 h-6 text-amber-400 animate-pulse" />,
      desc: "High-frequency, low-value automated UPI credentials testing ('carding') occurring within microsecond intervals.",
    },
  ];

  return (
    <div>
      {/* SECTION 6 — Technical Architecture */}
      <section id="architecture" className="relative py-24 bg-[#020205] overflow-hidden">
        {/* Horizontal grid divider */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-blue-500/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2">
              SECTION 06 &bull; MODEL ARCHITECTURE
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
              Visualizing the Three-Layer ML pipeline
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-xs md:text-sm">
              Our unique pipeline doesn't rely on simple threshold rules. It combines unsupervised distance profiling with local behavior maps and game-theory explainability.
            </p>
          </div>

          {/* Connected Flow Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative items-center mb-16">
            {architectureLayers.map((layer, index) => (
              <div key={layer.id} className="relative flex items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`w-full p-8 rounded-xl border ${layer.color} ${layer.glow} relative z-10 hover:scale-[1.02] transition-transform`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-gray-900 border border-gray-800">
                      {index === 0 && <GitMerge className="w-5 h-5 text-cyan-400" />}
                      {index === 1 && <UserCheck className="w-5 h-5 text-purple-400" />}
                      {index === 2 && <BarChart4 className="w-5 h-5 text-pink-400" />}
                    </div>
                    <div>
                      <h4 className="text-md font-bold text-white font-sans">{layer.title}</h4>
                      <div className="text-[10px] font-mono text-gray-400">{layer.subtitle}</div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    {layer.desc}
                  </p>
                </motion.div>

                {/* Arrow connector between cards (Desktop only) */}
                {index < 2 && (
                  <div className="hidden lg:flex absolute left-full top-1/2 -translate-y-1/2 w-8 justify-center z-20">
                    <ArrowRight className="w-5 h-5 text-purple-500/40 animate-pulse" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Animated flow execution timeline */}
          <div className="p-8 rounded-2xl bg-[#080816]/90 border border-white/[0.05] backdrop-blur-md max-w-4xl mx-auto shadow-xl">
            <div className="flex items-center gap-2 mb-8">
              <Layers className="w-4 h-4 text-purple-400" />
              <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                LIVE INTERACTIVE PIPELINE EXECUTION FLOW
              </h4>
            </div>

            {/* Stepper Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              {pipelineSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="relative cursor-pointer"
                  onClick={() => setActiveStep(idx)}
                >
                  <div className={`p-4 rounded-xl border transition-all duration-300 ${
                    activeStep === idx 
                      ? "bg-[#0b0a20] border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.15)]" 
                      : "bg-[#030308] border-white/[0.04]"
                  }`}>
                    {/* Circle badge */}
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-[10px] mb-3 ${
                      activeStep === idx ? "bg-purple-500 text-white" : "bg-gray-900 text-gray-500"
                    }`}>
                      0{idx + 1}
                    </div>

                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">
                      {step.title}
                    </div>

                    <div className={`text-xs font-bold font-mono mb-2 leading-snug ${
                      activeStep === idx ? "text-cyan-400" : "text-gray-300"
                    }`}>
                      {step.action}
                    </div>

                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Extra Architecture details */}
            <div className="mt-8 pt-6 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-gray-600" />
                <span>React-based operational frontend with encrypted local telemetry</span>
              </div>
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-gray-600" />
                <span>Tamper-proof encrypted logs & role-based authentication layers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — Threat Model */}
      <section id="threats" className="relative py-24 bg-[#020205] overflow-hidden">
        {/* Horizontal grid divider */}
        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-pink-500/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-pink-500 uppercase mb-2">
              SECTION 07 &bull; VECTOR THREAT MODEL
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-4">
              UPI Threat Landscape & Attack Targets
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-xs md:text-sm">
              Our machine learning layer was trained on active real-world UPI attack scenarios designed to bypass standard KYC limit locks.
            </p>
          </div>

          {/* Threat Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {threatModel.map((threat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-xl bg-gradient-to-b from-[#080816]/90 to-[#03030a]/95 border border-white/[0.05] hover:border-pink-500/20 transition-all duration-300 relative group"
              >
                {/* Visual hover neon background block */}
                <div className="absolute -inset-[1px] bg-gradient-to-b from-transparent via-transparent to-pink-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="p-3 rounded-lg bg-gray-950 border border-gray-900 w-fit mb-5 group-hover:border-pink-500/20 transition-colors">
                  {threat.icon}
                </div>

                <h4 className="text-md font-bold text-gray-200 mb-2 group-hover:text-pink-400 transition-colors">
                  {threat.title}
                </h4>

                <p className="text-xs text-gray-500 leading-relaxed">
                  {threat.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
