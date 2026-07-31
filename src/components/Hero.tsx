import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Shield, AlertTriangle, Play, Sparkles } from "lucide-react";

interface HeroProps {
  onScrollToDemo: () => void;
}

export default function Hero({ onScrollToDemo }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lossAmount, setLossAmount] = useState<number>(248000000); // 24.8 Crore in Rupees

  // Live ticking count up.
  // ₹24.8 Cr per day = ₹2,480,00,000 per 86400 seconds = ₹2870.37 per second = ₹28.70 per 10 milliseconds.
  useEffect(() => {
    // We start with some progress of the day
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const secondsElapsedToday = hours * 3600 + minutes * 60 + seconds;
    
    // ₹2870.37 per second
    const startingLoss = Math.floor(secondsElapsedToday * 2870.37);
    setLossAmount(startingLoss);

    const interval = setInterval(() => {
      setLossAmount((prev) => prev + Math.floor(Math.random() * 50) + 10);
    }, 15); // update rapidly for that high-frequency ticking effect

    return () => clearInterval(interval);
  }, []);

  // Format amount to Indian numbering system (Crore/Lakh representation or plain formatted)
  const formatIndianCurrency = (num: number) => {
    const formatter = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });
    return formatter.format(num);
  };

  // Canvas particle grid animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particles
    const particleCount = 60;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw a subtle cyber grid
      ctx.strokeStyle = "rgba(59, 130, 246, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particles & links
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.fillStyle = `rgba(168, 85, 247, ${p.alpha})`; // Purple particles
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`; // Blue links
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[#020205] text-white pt-24 overflow-hidden"
    >
      {/* Background canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Cyber gradient ambient lights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/3 w-[300px] h-[300px] rounded-full bg-pink-500/5 blur-[90px] pointer-events-none z-0" />

      {/* Glowing horizontal line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent shadow-[0_-4px_12px_rgba(59,130,246,0.5)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 backdrop-blur-md mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
          </span>
          <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase font-mono">
            College Pitch Pitchdeck &bull; Amrita School of Computing
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-sans font-extrabold tracking-tight mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent drop-shadow-sm"
        >
          CyberPulse
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-medium"
        >
          Real-Time UPI Fraud Detection with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-bold border-b border-purple-500/30 pb-0.5">
            Explainable Alerts
          </span>
        </motion.p>

        {/* Live Loss Stat Counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto max-w-xl p-8 rounded-2xl bg-gradient-to-b from-[#060613]/90 to-[#030308]/95 border border-white/[0.05] backdrop-blur-xl shadow-[0_16px_48px_rgba(0,0,0,0.7)] mb-12"
        >
          <div className="flex justify-center items-center gap-1.5 text-pink-500 font-mono text-xs font-bold uppercase tracking-widest mb-3">
            <AlertTriangle className="w-4 h-4 text-pink-500 animate-pulse" />
            Live UPI Fraud Loss Clock (India)
          </div>
          
          <div className="text-3xl md:text-5xl font-mono font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 select-all">
            {formatIndianCurrency(lossAmount)}
          </div>
          
          <p className="text-xs text-gray-500 mt-3 font-mono">
            Growing at <span className="text-red-400">₹24.8 Crore</span> lost every single day
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onScrollToDemo}
            className="group relative px-8 py-3.5 rounded-lg bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 font-bold text-sm tracking-wide shadow-[0_4px_20px_rgba(168,85,247,0.4)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
          >
            <span className="absolute inset-0 w-full h-full rounded-lg bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Play className="w-4 h-4 fill-current text-white" />
            Launch Live Demo
          </button>
          
          <a
            href="#problem"
            className="px-8 py-3.5 rounded-lg bg-[#050510] border border-white/[0.05] text-slate-300 hover:text-white font-bold text-sm tracking-wide hover:border-blue-500/30 hover:bg-blue-500/[0.03] transition-all duration-300 flex items-center gap-2"
          >
            <Shield className="w-4 h-4" />
            Pitch Presentation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
