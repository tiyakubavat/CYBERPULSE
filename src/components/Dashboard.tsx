import { useState, useEffect, useRef, Fragment } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ReferenceLine 
} from "recharts";
import { 
  Play, 
  Pause, 
  Flame, 
  TrendingUp, 
  AlertOctagon, 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Zap,
  RotateCcw,
  RefreshCw,
  Clock,
  Activity
} from "lucide-react";
import { Transaction, Alert, CityStats, SummaryStats, SHAPFactor, TransactionInput, ModelScoreResult } from "../types";
import { scoreTransaction, MODEL_INFO } from "../cyberpulse_model.js";

// Static reference data for simulation
const CITIES = [
  { id: "city-1", name: "Mumbai Hub", baseFraud: 42, baseTx: 1420 },
  { id: "city-2", name: "Delhi NCR", baseFraud: 38, baseTx: 1250 },
  { id: "city-3", name: "Bengaluru Tech", baseFraud: 19, baseTx: 1890 },
  { id: "city-4", name: "Hyderabad Central", baseFraud: 24, baseTx: 1120 },
  { id: "city-5", name: "Chennai Port", baseFraud: 12, baseTx: 940 },
  { id: "city-6", name: "Pune Cluster", baseFraud: 15, baseTx: 820 },
  { id: "city-7", name: "Kolkata East", baseFraud: 28, baseTx: 740 },
  { id: "city-8", name: "Ahmedabad Zone", baseFraud: 18, baseTx: 680 }
];

const SENDER_VPAS = [
  "rahul99@okhdfc", "priya_sharma@okaxis", "amit_patel@oksbi", 
  "sneha_k@okpaytm", "vikram.singh@okicici", "neha_reddy@okhdfc", 
  "sanjay_grover@okaxis", "ananya_das@okpaytm", "deepak_m@okaxis",
  "pooja_r@okhdfc", "rohit_sharma@oksbi", "m_verma@okicici"
];

const RECEIVER_VPAS = [
  "grocery_mart@oksbi", "quick_bites@okpaytm", "fast_cabs@okaxis",
  "electro_store@okicici", "crypto_escrow@okforeign", "unknown_mule_102@okpaytm",
  "shadow_gaming_hub@okpaytm", "rent_payee@okhdfc", "charity_box@oksbi",
  "local_kirana@okaxis", "luxury_jewellers@okicici", "vpn_provider@okforeign"
];

const DEVICES = [
  "OnePlus 11 (Android 13)", "iPhone 15 Pro (iOS 17)", "Samsung S23 Ultra",
  "Redmi Note 12", "Google Pixel 8", "Realme GT", "Unknown Emulator (rooted)",
  "Virtual Sandbox VM", "Insecure Device Link (API)"
];

const SHAP_RISK_FACTORS = [
  { name: "New Device Sign-in", base: 40 },
  { name: "Odd-Hour Attempt (2 AM)", base: 35 },
  { name: "Amount Velocity Spike", base: 30 },
  { name: "High-Risk Mule Receiver", base: 45 },
  { name: "Suspicious IP / Location Hop", base: 25 },
  { name: "Biometric Failure Bypass", base: 50 }
];

const SHAP_SAFETY_FACTORS = [
  { name: "Device Trusted Fingerprint", base: -25 },
  { name: "Historical Location Match", base: -20 },
  { name: "Regular Merchant Frequency", base: -15 },
  { name: "Two-Factor Authentication Done", base: -10 }
];

// Recharts Custom Tooltip for Risk Score Sparkline
const SparklineTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#04040d]/95 border border-white/10 p-2.5 rounded-lg shadow-2xl backdrop-blur-md text-xs font-mono">
        <div className="text-gray-400 text-[10px] mb-1">{data.timestamp} &bull; {data.id}</div>
        <div className="flex items-center gap-2">
          <span className="text-gray-300">Risk Score:</span>
          <span className={`font-bold ${data.riskScore >= 70 ? "text-pink-400" : data.riskScore >= 40 ? "text-amber-400" : "text-cyan-400"}`}>
            {data.riskScore}% {data.isFlagged ? "⚠️ FLAGGED" : "✓ NORMAL"}
          </span>
        </div>
        <div className="text-[10px] text-gray-400 mt-1">Amount: ₹{data.amount?.toLocaleString()}</div>
      </div>
    );
  }
  return null;
};

// Recharts Custom Dot for Risk Score Sparkline
const CustomSparklineDot = (props: any) => {
  const { cx, cy, payload } = props;
  if (typeof cx !== "number" || typeof cy !== "number" || Number.isNaN(cx) || Number.isNaN(cy)) return null;
  const isHigh = payload?.riskScore >= 70;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={isHigh ? 4 : 2.5}
      fill={isHigh ? "#f43f5e" : "#38bdf8"}
      stroke={isHigh ? "#fda4af" : "#0284c7"}
      strokeWidth={1.5}
    />
  );
};

const DYNAMIC_REASONS = [
  "New device detected",
  "Unusual hour (2AM)",
  "Mule account pattern",
  "Velocity spike — 8 tx in 3 mins",
  "Location mismatch — registered Mumbai, transacting Jamtara",
  "crypto merchant high risk",
  "VPN detected"
];

let globalReasonCounter = 0;

function getAlertReason(tx: Transaction): string {
  const recv = (tx.receiver || "").toLowerCase();
  const loc = (tx.location || "").toLowerCase();
  const dev = (tx.device || "").toLowerCase();
  const hour = tx.rawInput?.hour;
  const count = tx.rawInput?.txn_count_1h;

  if (recv.includes("vpn") || tx.rawInput?.mcc === "VPN_PROVIDER") {
    return "VPN detected";
  }
  if (recv.includes("crypto") || recv.includes("escrow") || tx.rawInput?.mcc === "CRYPTO_OTC") {
    return "crypto merchant high risk";
  }
  if (recv.includes("mule") || recv.includes("unknown")) {
    return "Mule account pattern";
  }
  if (loc.includes("jamtara") || loc.includes("nuh") || loc.includes("mewat") || loc.includes("bharatpur")) {
    return "Location mismatch — registered Mumbai, transacting Jamtara";
  }
  if (count && count >= 5) {
    return `Velocity spike — ${count} tx in 3 mins`;
  }
  if (dev.includes("emulator") || dev.includes("vm") || dev.includes("insecure") || tx.rawInput?.device_change_7d === 1) {
    return "New device detected";
  }
  if (hour !== undefined && (hour <= 4 || hour >= 23)) {
    return "Unusual hour (2AM)";
  }

  if (tx.scoreResult?.reasons?.length) {
    const r0 = tx.scoreResult.reasons[0];
    if (r0 && !r0.toLowerCase().includes("high risk")) {
      return r0;
    }
  }

  const reason = DYNAMIC_REASONS[globalReasonCounter % DYNAMIC_REASONS.length];
  globalReasonCounter++;
  return reason;
}

export default function Dashboard() {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [filterFlagged, setFilterFlagged] = useState<boolean>(false);
  const [mode, setMode] = useState<'high_recall' | 'balanced' | 'high_precision'>('balanced');
  
  // Stats
  const [stats, setStats] = useState<SummaryStats>({
    tps: 49.2,
    alertsToday: 1342,
    avgDetectionTime: "78ms",
    falsePositiveRate: 1.22
  });

  // Dynamic States
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [cityStats, setCityStats] = useState<CityStats[]>([]);
  const [expandedTxId, setExpandedTxId] = useState<string | null>(null);

  // Re-score visible/existing transactions whenever operating mode changes
  useEffect(() => {
    setTransactions((prev) =>
      prev.map((tx) => {
        if (!tx.rawInput) return tx;
        const res = scoreTransaction(tx.rawInput, { mode });
        return {
          ...tx,
          riskScore: Math.round(res.risk * 100),
          isFlagged: res.flagged,
          scoreResult: res
        };
      })
    );
  }, [mode]);

  // Initialize data
  useEffect(() => {
    // Generate initial historical transactions
    const initialTxs: Transaction[] = [];
    const initialAlerts: Alert[] = [];
    
    // Seed city stats
    const initialCities = CITIES.map(c => ({
      id: c.id,
      name: c.name,
      fraudCount: c.baseFraud,
      totalTransactions: c.baseTx,
      intensity: c.baseFraud / (c.baseTx * 0.05) // ratio
    }));
    setCityStats(initialCities);

    // Backfill 8 transactions
    for (let i = 7; i >= 0; i--) {
      const isFlagged = i === 3 || i === 7; // make exactly 2 flagged
      const tx = generateMockTransaction(isFlagged, i + 1);
      initialTxs.push(tx);
      
      if (tx.isFlagged) {
        initialAlerts.push({
          id: `alert-${tx.id}`,
          timestamp: tx.timestamp,
          amount: tx.amount,
          sender: tx.sender,
          receiver: tx.receiver,
          riskScore: tx.riskScore,
          primaryReason: getAlertReason(tx)
        });
      }
    }
    
    setTransactions(initialTxs);
    setAlerts(initialAlerts);
  }, []);

  // Periodic simulated transaction loop
  useEffect(() => {
    if (!isPlaying) return;

    // Trigger transaction addition every 1.6 seconds
    const interval = setInterval(() => {
      // 1 in 8 transactions is flagged
      const isFlagged = Math.random() < 0.125;
      const newTx = generateMockTransaction(isFlagged, 0);

      // Add to list
      setTransactions((prev) => [newTx, ...prev.slice(0, 24)]);

      // Update KPIs
      setStats((prev) => {
        const nextTps = +(45 + Math.random() * 8).toFixed(1);
        const nextAlerts = newTx.isFlagged ? prev.alertsToday + 1 : prev.alertsToday;
        const nextFpr = +(1.15 + Math.random() * 0.15).toFixed(2);
        const detectionMs = Math.floor(65 + Math.random() * 25);
        return {
          tps: nextTps,
          alertsToday: nextAlerts,
          avgDetectionTime: `${detectionMs}ms`,
          falsePositiveRate: nextFpr
        };
      });

      // Update City metrics
      setCityStats((prev) =>
        prev.map((c) => {
          if (c.name.split(" ")[0] === newTx.location.split(" ")[0]) {
            const nextTotal = c.totalTransactions + 1;
            const nextFraud = newTx.isFlagged ? c.fraudCount + 1 : c.fraudCount;
            return {
              ...c,
              totalTransactions: nextTotal,
              fraudCount: nextFraud,
              intensity: Math.min(1, nextFraud / (nextTotal * 0.04))
            };
          }
          return c;
        })
      );

      // If flagged, append to alerts log
      if (newTx.isFlagged) {
        setAlerts((prev) => [
          {
            id: `alert-${newTx.id}`,
            timestamp: newTx.timestamp,
            amount: newTx.amount,
            sender: newTx.sender,
            receiver: newTx.receiver,
            riskScore: newTx.riskScore,
            primaryReason: getAlertReason(newTx)
          },
          ...prev.slice(0, 14)
        ]);

        // Auto expand newly flagged transaction for high visibility
        setExpandedTxId(newTx.id);
      }
    }, 1600);

    return () => clearInterval(interval);
  }, [isPlaying, mode]);

  // Helper to generate realistic random transactions scored with CyberPulse model
  function generateMockTransaction(forceFlagged: boolean, secondsOffset: number = 0): Transaction {
    const randomId = "TXN" + Math.floor(100000 + Math.random() * 900000);
    
    // Timestamp calculation
    const d = new Date();
    if (secondsOffset > 0) {
      d.setSeconds(d.getSeconds() - secondsOffset * 10);
    }
    const timestamp = d.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });

    // Tier selection for natural distribution:
    // Low risk (ALLOW): ~70%
    // Medium risk (REVIEW): ~18%
    // High / Very High risk (BLOCK): ~12% (or 100% if forceFlagged)
    let tier: 'low' | 'medium' | 'high' = 'low';
    if (forceFlagged) {
      tier = 'high';
    } else {
      const r = Math.random();
      if (r < 0.70) tier = 'low';
      else if (r < 0.88) tier = 'medium';
      else tier = 'high';
    }

    let receiver = "";
    let amount = 0;
    let locationObj = CITIES[0];
    let hour = d.getHours();
    let channel = "UPI_P2P";
    let mcc = "MERCHANT_RETAIL";
    let device = "";

    const lowReceivers = ["grocery_mart@oksbi", "quick_bites@okpaytm", "fast_cabs@okaxis", "rent_payee@okhdfc", "charity_box@oksbi", "local_kirana@okaxis"];
    const mediumReceivers = ["electro_store@okicici", "shadow_gaming_hub@okpaytm"];
    const highReceivers = ["vpn_provider@okforeign", "crypto_escrow@okforeign", "luxury_jewellers@okicici", "unknown_mule_102@okpaytm"];

    const safeCities = CITIES.filter(c => !["Delhi NCR"].some(n => c.name.includes(n)));

    if (tier === 'low') {
      receiver = lowReceivers[Math.floor(Math.random() * lowReceivers.length)];
      amount = Math.floor(200 + Math.random() * 4500);
      locationObj = safeCities[Math.floor(Math.random() * safeCities.length)];
      hour = Math.floor(8 + Math.random() * 12); // Daytime (8 AM - 8 PM)
      channel = Math.random() < 0.7 ? "UPI_P2M" : "UPI_P2P";
      mcc = receiver.includes("grocery") || receiver.includes("kirana") ? "MERCHANT_RETAIL" : "BILLPAY";
      device = DEVICES[Math.floor(Math.random() * 5)]; // Standard mobile devices
    } else if (tier === 'medium') {
      receiver = mediumReceivers[Math.floor(Math.random() * mediumReceivers.length)];
      amount = Math.floor(12000 + Math.random() * 26000);
      locationObj = CITIES[Math.floor(Math.random() * CITIES.length)];
      hour = Math.random() < 0.5 ? Math.floor(22 + Math.random() * 4) % 24 : Math.floor(10 + Math.random() * 10);
      channel = "CARD_NOT_PRESENT";
      mcc = "ECOM";
      device = DEVICES[Math.floor(Math.random() * 6)];
    } else { // 'high'
      // Select high-risk receiver with high probability for vpn, crypto, or luxury
      const roll = Math.random();
      if (roll < 0.35) receiver = "vpn_provider@okforeign";
      else if (roll < 0.70) receiver = "crypto_escrow@okforeign";
      else receiver = "luxury_jewellers@okicici";

      amount = receiver.includes("crypto") ? Math.floor(55000 + Math.random() * 40000)
             : receiver.includes("vpn") ? Math.floor(12000 + Math.random() * 18000)
             : Math.floor(65000 + Math.random() * 45000);
      
      locationObj = CITIES[Math.floor(Math.random() * CITIES.length)];
      hour = (Math.floor(23 + Math.random() * 5)) % 24; // Late night / early morning
      channel = receiver.includes("vpn") ? "CARD_NOT_PRESENT" : "AEPS";
      mcc = receiver.includes("vpn") ? "VPN_PROVIDER" : receiver.includes("crypto") ? "CRYPTO_OTC" : "GOLD_JEWEL";
      device = DEVICES[6 + Math.floor(Math.random() * 3)]; // Emulator / Sandbox VM
    }

    const sender = SENDER_VPAS[Math.floor(Math.random() * SENDER_VPAS.length)];
    const location = locationObj.name.replace(" Hub", "").replace(" Tech", "").replace(" Central", "").replace(" Port", "").replace(" Cluster", "").replace(" East", "").replace(" Zone", "");

    const rawInput: TransactionInput = {
      tx_id: randomId,
      amount,
      city: location,
      channel,
      mcc,
      sender,
      receiver,
      beneficiary_new: tier === 'low' ? 0 : 1,
      benef_age_days: tier === 'low' ? Math.floor(400 + Math.random() * 500) : tier === 'medium' ? Math.floor(60 + Math.random() * 120) : Math.floor(1 + Math.random() * 5),
      acct_age_days: tier === 'low' ? Math.floor(500 + Math.random() * 500) : tier === 'medium' ? Math.floor(100 + Math.random() * 200) : Math.floor(5 + Math.random() * 25),
      txn_count_1h: tier === 'low' ? 1 : tier === 'medium' ? Math.floor(2 + Math.random() * 2) : Math.floor(5 + Math.random() * 5),
      txn_count_24h: tier === 'low' ? Math.floor(1 + Math.random() * 4) : tier === 'medium' ? Math.floor(6 + Math.random() * 6) : Math.floor(18 + Math.random() * 15),
      amt_to_avg_ratio: tier === 'low' ? +(0.7 + Math.random() * 0.4).toFixed(2) : tier === 'medium' ? +(2.2 + Math.random() * 1.2).toFixed(2) : +(6.5 + Math.random() * 4.0).toFixed(2),
      device_age_days: tier === 'low' ? Math.floor(200 + Math.random() * 600) : tier === 'medium' ? Math.floor(30 + Math.random() * 90) : Math.floor(1 + Math.random() * 7),
      device_change_7d: tier === 'high' ? 1 : 0,
      sim_swap_72h: tier === 'high' && Math.random() < 0.6 ? 1 : 0,
      geo_jump_kmph: tier === 'low' ? Math.floor(Math.random() * 15) : tier === 'medium' ? Math.floor(25 + Math.random() * 35) : Math.floor(180 + Math.random() * 200),
      kyc_level: tier === 'low' ? 2 : tier === 'medium' ? 1 : 0,
      ip_asn_risk: tier === 'low' ? +(0.05 + Math.random() * 0.1).toFixed(2) : tier === 'medium' ? +(0.35 + Math.random() * 0.2).toFixed(2) : +(0.82 + Math.random() * 0.15).toFixed(2),
      inbound_outbound_ratio: tier === 'low' ? 0.95 : tier === 'medium' ? 0.45 : 0.02,
      pin_retries: tier === 'high' ? Math.floor(1 + Math.random() * 2) : 0,
      complaint_hist_benef: tier === 'high' ? 1 : 0,
      cross_border_hop: receiver.includes("vpn") || receiver.includes("foreign") ? 1 : 0,
      hour
    };

    const scoreResult = scoreTransaction(rawInput, { mode });

    return {
      id: randomId,
      timestamp,
      amount,
      sender,
      receiver,
      device,
      location,
      riskScore: Math.round(scoreResult.risk * 100),
      isFlagged: scoreResult.flagged,
      rawInput,
      scoreResult
    };
  }

  // Action button: Manually force a velocity attack simulation
  const triggerManualAttack = () => {
    // Generate 3 flagged transactions instantly!
    const attackTxs: Transaction[] = [];
    const attackAlerts: Alert[] = [];
    
    for (let i = 0; i < 3; i++) {
      const tx = generateMockTransaction(true, 0);
      tx.sender = "velocity_target_91@oksbi";
      tx.receiver = "mule_sweep_wallet@okforeign";
      if (tx.rawInput) {
        tx.rawInput.txn_count_1h = 15;
        tx.rawInput.txn_count_24h = 45;
        tx.rawInput.amt_to_avg_ratio = 12.0;
        tx.rawInput.geo_jump_kmph = 250;
        tx.scoreResult = scoreTransaction(tx.rawInput, { mode });
        tx.riskScore = Math.round(tx.scoreResult.risk * 100);
        tx.isFlagged = tx.scoreResult.flagged;
      }
      attackTxs.push(tx);

      attackAlerts.push({
        id: `alert-${tx.id}`,
        timestamp: tx.timestamp,
        amount: tx.amount,
        sender: tx.sender,
        receiver: tx.receiver,
        riskScore: tx.riskScore,
        primaryReason: getAlertReason(tx)
      });
    }

    setTransactions((prev) => [...attackTxs, ...prev.slice(0, 20)]);
    setAlerts((prev) => [...attackAlerts, ...prev.slice(0, 12)]);
    setStats((prev) => ({
      ...prev,
      alertsToday: prev.alertsToday + 3,
      tps: 68.4 // Spikes TPS
    }));

    // Auto expand the first attack transaction
    setExpandedTxId(attackTxs[0].id);
  };

  const clearTransactions = () => {
    setTransactions([]);
    setAlerts([]);
    setStats(prev => ({ ...prev, alertsToday: 0 }));
    // Seed 1 fresh normal one
    const tx = generateMockTransaction(false);
    setTransactions([tx]);
  };

  const filteredTransactions = filterFlagged
    ? transactions.filter((t) => t.isFlagged)
    : transactions;

  // Prepare last 10 transactions in chronological order (oldest to newest) for Recharts sparkline
  const last10Txs = transactions.slice(0, 10).reverse();
  const sparklineData = last10Txs.map((tx, idx) => ({
    indexLabel: `#${idx + 1}`,
    id: tx.id,
    timestamp: tx.timestamp,
    riskScore: tx.riskScore,
    amount: tx.amount,
    isFlagged: tx.isFlagged
  }));

  const last10AvgRisk = last10Txs.length 
    ? Math.round(last10Txs.reduce((acc, t) => acc + t.riskScore, 0) / last10Txs.length) 
    : 0;

  const last10MaxRisk = last10Txs.length 
    ? Math.max(...last10Txs.map(t => t.riskScore)) 
    : 0;

  return (
    <section id="dashboard" className="relative py-24 bg-[#020205] overflow-hidden">
      {/* Decorative cyber grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c24_1px,transparent_1px),linear-gradient(to_bottom,#0c0c24_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none" />

      {/* Cyber lights */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-blue-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full bg-pink-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Titles */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase mb-2">
              SECTION 05 &bull; LIVE PITCH DEMO
            </h2>
            <h3 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white mb-2">
              Interactive Fraud Intelligence Console
            </h3>
            <p className="text-gray-400 max-w-xl text-xs md:text-sm">
              Watch real-time transaction processing. High-risk transactions trigger instantaneous SHAP explainable breakdowns and localized telemetry warnings.
            </p>
          </div>

          {/* Interactive controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-bold tracking-wider cursor-pointer flex items-center gap-2 border transition-all duration-300 ${
                isPlaying 
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20" 
                  : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              {isPlaying ? "PAUSE STREAM" : "RESUME STREAM"}
            </button>

            <button
              onClick={triggerManualAttack}
              className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 font-mono text-xs font-bold tracking-wider cursor-pointer flex items-center gap-2 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.1)] hover:shadow-[0_0_25px_rgba(239,68,68,0.3)] transition-all"
            >
              <Flame className="w-4 h-4" />
              SIMULATE ATTACK
            </button>

            <button
              onClick={clearTransactions}
              title="Clear Console"
              className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SECTION 5.5: SUMMARY STATS BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          
          <div className="p-4 rounded-xl bg-[#080816]/90 border border-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-4">
            <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">SYSTEM LOAD</div>
              <div className="text-xl md:text-2xl font-mono font-extrabold text-blue-400 flex items-baseline gap-1">
                {stats.tps} <span className="text-[10px] text-gray-400 font-medium">Tx/s</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080816]/90 border border-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-4">
            <div className="p-3 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
              <AlertOctagon className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">ALERTS BLOCK TODAY</div>
              <div className="text-xl md:text-2xl font-mono font-extrabold text-pink-400">
                {stats.alertsToday.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080816]/90 border border-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-4">
            <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">DETECTION SPEED</div>
              <div className="text-xl md:text-2xl font-mono font-extrabold text-purple-400">
                {stats.avgDetectionTime}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080816]/90 border border-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center gap-4">
            <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">FALSE POSITIVE RATE</div>
              <div className="text-xl md:text-2xl font-mono font-extrabold text-cyan-400">
                {stats.falsePositiveRate}%
              </div>
            </div>
          </div>

        </div>

        {/* SECTION 5.6: RECHARTS SPARKLINE - REAL-TIME FRAUD RISK SCORE TREND */}
        <div className="mb-8 p-5 rounded-2xl bg-[#080816]/90 border border-white/[0.05] shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden backdrop-blur-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                <Activity className="w-5 h-5 animate-pulse text-purple-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    REAL-TIME FRAUD RISK SCORE TREND
                  </h4>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-purple-500/15 border border-purple-500/30 text-purple-300">
                    LAST 10 TX &bull; RECHARTS
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 font-sans mt-0.5">
                  Live trajectory of risk scores across incoming transactions. Threat line indicates anomaly threshold (&ge;70%).
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <div className="px-3 py-1.5 rounded-lg bg-[#030308] border border-white/[0.04] flex items-center gap-2.5">
                <span className="text-gray-400 text-[10px] uppercase font-bold">10-TX AVG RISK</span>
                <span className={`font-extrabold ${last10AvgRisk >= 50 ? "text-pink-400" : "text-cyan-400"}`}>
                  {last10AvgRisk}%
                </span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-[#030308] border border-white/[0.04] flex items-center gap-2.5">
                <span className="text-gray-400 text-[10px] uppercase font-bold">PEAK RISK</span>
                <span className="font-extrabold text-pink-500">
                  {last10MaxRisk}%
                </span>
              </div>
            </div>
          </div>

          {/* Recharts Area Chart Sparkline */}
          <div className="h-28 w-full pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparklineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={last10AvgRisk >= 50 ? "#ec4899" : "#06b6d4"} stopOpacity={0.45} />
                    <stop offset="100%" stopColor={last10AvgRisk >= 50 ? "#ec4899" : "#06b6d4"} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="indexLabel" 
                  tick={{ fill: "#9ca3af", fontSize: 10, fontFamily: "monospace" }} 
                  axisLine={{ stroke: "#1f2937", strokeWidth: 1 }} 
                  tickLine={false} 
                />
                <YAxis 
                  domain={[0, 100]} 
                  ticks={[0, 25, 50, 75, 100]}
                  tick={{ fill: "#6b7280", fontSize: 9, fontFamily: "monospace" }} 
                  axisLine={false} 
                  tickLine={false} 
                />
                <Tooltip content={<SparklineTooltip />} />
                <ReferenceLine 
                  y={70} 
                  stroke="#f43f5e" 
                  strokeDasharray="3 3" 
                  strokeWidth={1.5} 
                  label={{ value: "THREAT THRESHOLD (70%)", fill: "#f43f5e", fontSize: 9, position: "top", fontFamily: "monospace" }} 
                />
                <Area
                  type="monotone"
                  dataKey="riskScore"
                  stroke={last10AvgRisk >= 50 ? "#ec4899" : "#38bdf8"}
                  strokeWidth={2.5}
                  fill="url(#riskGrad)"
                  dot={<CustomSparklineDot />}
                  activeDot={{ r: 6, stroke: "#ffffff", strokeWidth: 2, fill: "#ec4899" }}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* MAIN PANEL CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT 8 COLS: TRANSACTION STREAM & SHAP DETAILS */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Table wrapper */}
            <div className="rounded-xl border border-white/[0.05] bg-[#060613]/90 backdrop-blur-md overflow-hidden shadow-2xl">
              
              {/* Table header menu */}
              <div className="p-4 bg-gray-900/40 border-b border-gray-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    LIVE TRANSACTION SWIPE INTERCEPTOR
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Model Mode Selector */}
                  <div className="flex items-center gap-1 p-0.5 bg-[#030308]/90 rounded-lg border border-white/[0.08]">
                    <span className="text-[10px] font-mono text-gray-400 font-bold px-1.5 hidden sm:inline uppercase">
                      MODE:
                    </span>
                    {(['high_recall', 'balanced', 'high_precision'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer transition-all ${
                          mode === m
                            ? "bg-purple-500/25 text-purple-300 border border-purple-500/40 shadow-[0_0_8px_rgba(168,85,247,0.25)]"
                            : "text-gray-500 hover:text-gray-300"
                        }`}
                      >
                        {m === 'high_recall' ? 'HIGH RECALL' : m === 'balanced' ? 'BALANCED' : 'HIGH PRECISION'}
                      </button>
                    ))}
                  </div>

                  {/* Filter tabs */}
                  <div className="flex items-center gap-1.5 p-0.5 bg-[#030308]/90 rounded-lg border border-white/[0.05]">
                    <button
                      onClick={() => setFilterFlagged(false)}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold cursor-pointer transition-colors ${
                        !filterFlagged 
                          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" 
                          : "text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      ALL
                    </button>
                    <button
                      onClick={() => setFilterFlagged(true)}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold cursor-pointer transition-colors flex items-center gap-1 ${
                        filterFlagged 
                          ? "bg-pink-500/10 text-pink-400 border border-pink-500/20" 
                          : "text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-500 inline-block" />
                      FLAGGED
                    </button>
                  </div>
                </div>
              </div>

              {/* Transactions stream */}
              <div className="overflow-x-auto max-h-[460px] overflow-y-auto">
                <table className="w-full text-left border-collapse font-sans text-xs">
                  <thead>
                    <tr className="border-b border-white/[0.04] bg-[#030308]/60 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      <th className="py-3 px-4">TX ID / TIME</th>
                      <th className="py-3 px-4">SENDER &rarr; RECEIVER</th>
                      <th className="py-3 px-4 text-right">AMOUNT</th>
                      <th className="py-3 px-4 text-center">RISK / BAND / DECISION</th>
                      <th className="py-3 px-4 text-center">EXPLAIN</th>
                    </tr>
                  </thead>
                  
                  <tbody>
                    <AnimatePresence initial={false}>
                      {filteredTransactions.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-12 text-center text-gray-600 font-mono">
                            No matching active transactions. Waiting for stream...
                          </td>
                        </tr>
                      ) : (
                        filteredTransactions.map((tx) => {
                          const sr = tx.scoreResult;
                          const band = sr?.band || (tx.isFlagged ? 'CRITICAL' : 'LOW');
                          const decision = sr?.decision || (tx.isFlagged ? 'BLOCK' : 'ALLOW');
                          const riskScore = sr ? Math.round(sr.risk * 100) : tx.riskScore;

                          return (
                            <Fragment key={tx.id}>
                              {/* Primary Row */}
                              <motion.tr
                                key={tx.id}
                                initial={{ opacity: 0, x: -10, backgroundColor: tx.isFlagged ? "rgba(239, 68, 68, 0.1)" : "rgba(0,0,0,0)" }}
                                animate={{ opacity: 1, x: 0, backgroundColor: expandedTxId === tx.id ? (tx.isFlagged ? "rgba(239, 68, 68, 0.08)" : "rgba(59, 130, 246, 0.05)") : "transparent" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className={`border-b border-gray-800/50 hover:bg-gray-900/30 transition-colors group cursor-pointer ${
                                  tx.isFlagged ? "border-l-2 border-l-red-500" : ""
                                }`}
                                onClick={() => setExpandedTxId(expandedTxId === tx.id ? null : tx.id)}
                              >
                                {/* ID & Time */}
                                <td className="py-3.5 px-4">
                                  <div className="font-mono font-bold text-white group-hover:text-blue-400 transition-colors">
                                    {tx.id}
                                  </div>
                                  <div className="text-[10px] text-gray-500 font-mono mt-0.5">
                                    {tx.timestamp}
                                  </div>
                                </td>

                                {/* Sender & Receiver */}
                                <td className="py-3.5 px-4 max-w-[200px] truncate">
                                  <div className="flex items-center gap-1">
                                    <span className="font-mono text-gray-300 truncate" title={tx.sender}>
                                      {tx.sender}
                                    </span>
                                    <ArrowRight className="w-3 h-3 text-gray-600 shrink-0" />
                                    <span className="font-mono text-gray-400 truncate" title={tx.receiver}>
                                      {tx.receiver}
                                    </span>
                                  </div>
                                  <div className="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
                                    <MapPin className="w-3 h-3" /> {tx.location} &bull; {tx.device.split(" (")[0]}
                                  </div>
                                </td>

                                {/* Amount */}
                                <td className="py-3.5 px-4 text-right font-mono font-bold text-white text-sm">
                                  ₹{tx.amount.toLocaleString()}
                                </td>

                                {/* Risk, Band, and Decision Badge */}
                                <td className="py-3.5 px-4 text-center">
                                  <div className="flex flex-col items-center gap-1">
                                    <div className="flex items-center gap-1">
                                      {/* Decision Badge */}
                                      <span className={`px-2 py-0.5 rounded font-mono font-extrabold text-[10px] border ${
                                        decision === 'BLOCK'
                                          ? "bg-red-500/15 text-red-400 border-red-500/30 animate-pulse"
                                          : decision === 'REVIEW'
                                          ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                                          : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                                      }`}>
                                        {decision}
                                      </span>
                                      
                                      {/* Band Badge */}
                                      <span className={`px-1.5 py-0.5 rounded font-mono font-bold text-[9px] border ${
                                        band === 'CRITICAL'
                                          ? "bg-red-500/20 text-red-400 border-red-500/30"
                                          : band === 'HIGH'
                                          ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                                          : band === 'MEDIUM'
                                          ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                                          : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                                      }`}>
                                        {band}
                                      </span>
                                    </div>
                                    <span className="text-[10px] font-mono font-bold text-gray-300">
                                      {riskScore}% RISK
                                    </span>
                                  </div>
                                </td>

                                {/* Action expand arrow */}
                                <td className="py-3.5 px-4 text-center text-gray-500 group-hover:text-gray-300">
                                  {expandedTxId === tx.id ? <ChevronUp className="w-4 h-4 mx-auto" /> : <ChevronDown className="w-4 h-4 mx-auto" />}
                                </td>
                              </motion.tr>

                              {/* Expandable SHAP & Model explanation breakdown panel */}
                              {expandedTxId === tx.id && (
                                <tr key={`detail-${tx.id}`} className="bg-[#030308]/90">
                                  <td colSpan={5} className="py-4 px-6 border-b border-gray-800">
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      transition={{ duration: 0.25 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                                        
                                        {/* Technical Details & Model Diagnostics */}
                                        <div className="space-y-3 text-xs">
                                          <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                                            <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
                                              MODEL DIAGNOSTICS & METADATA
                                            </div>
                                            {sr && (
                                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                                                Data Completeness: {Math.round(sr.data_completeness * 100)}%
                                              </span>
                                            )}
                                          </div>

                                          <div className="grid grid-cols-3 gap-2 py-1 border-b border-gray-900 font-mono text-[10px]">
                                            <span className="text-gray-500">Transaction ID:</span>
                                            <span className="col-span-2 text-gray-300">{tx.id}</span>
                                          </div>
                                          <div className="grid grid-cols-3 gap-2 py-1 border-b border-gray-900 font-mono text-[10px]">
                                            <span className="text-gray-500">Device & Location:</span>
                                            <span className="col-span-2 text-gray-300">{tx.device} &bull; {tx.location}</span>
                                          </div>
                                          <div className="grid grid-cols-3 gap-2 py-1 border-b border-gray-900 font-mono text-[10px]">
                                            <span className="text-gray-500">Scoring Mode:</span>
                                            <span className="col-span-2 text-purple-300 uppercase font-bold">{sr?.mode || mode}</span>
                                          </div>
                                          <div className="grid grid-cols-3 gap-2 py-1 border-b border-gray-900 font-mono text-[10px]">
                                            <span className="text-gray-500">Inference Latency:</span>
                                            <span className="col-span-2 text-emerald-400 font-bold">{sr?.latency_ms ?? 12} ms (Offline XGBoost)</span>
                                          </div>

                                          {/* Model Reasons Bulleted List */}
                                          {sr?.reasons && sr.reasons.length > 0 && (
                                            <div className="mt-3 p-3 rounded-lg bg-[#020205] border border-white/[0.05]">
                                              <div className="text-[10px] font-mono font-bold text-amber-400 uppercase mb-1.5 flex items-center gap-1">
                                                <Zap className="w-3 h-3" /> MODEL RISK REASONS
                                              </div>
                                              <ul className="list-disc list-inside space-y-1 text-[11px] text-gray-300 font-sans">
                                                {sr.reasons.map((r, i) => (
                                                  <li key={i} className="leading-snug">
                                                    {r}
                                                  </li>
                                                ))}
                                              </ul>
                                            </div>
                                          )}
                                        </div>

                                        {/* Horizontal Bar Chart for SHAP Values */}
                                        <div>
                                          <div className="flex justify-between items-center text-[10px] font-mono mb-2">
                                            <span className="font-bold text-pink-400 uppercase tracking-widest">
                                              SHAP FEATURE IMPACT CHART
                                            </span>
                                            <span className="text-gray-400 font-bold">
                                              {tx.isFlagged ? "RISK FACTORS (+)" : "SAFETY FACTORS (-)"}
                                            </span>
                                          </div>

                                          <div className="space-y-2.5 bg-[#020205] p-4 rounded-lg border border-white/[0.04]">
                                            {sr?.shap && sr.shap.length > 0 ? (
                                              (() => {
                                                const maxAbsShap = Math.max(...sr.shap.map(s => Math.abs(s.shap)), 0.1);
                                                return sr.shap.map((f, index) => {
                                                  const isRisk = f.direction === 'increases_risk' || f.shap > 0;
                                                  const barWidthPercent = Math.min(100, Math.round((Math.abs(f.shap) / maxAbsShap) * 100));

                                                  return (
                                                    <div key={index} className="space-y-1">
                                                      <div className="flex justify-between items-center text-[10px] font-mono">
                                                        <span className="text-gray-300 font-medium truncate max-w-[70%]" title={f.label}>
                                                          {f.label}
                                                          {f.imputed && (
                                                            <span className="ml-1 text-[9px] text-amber-400/80 italic font-normal">
                                                              (estimated — field not supplied by the feed)
                                                            </span>
                                                          )}
                                                        </span>
                                                        <span className={`font-bold ${isRisk ? "text-pink-400" : "text-emerald-400"}`}>
                                                          {isRisk ? `+${f.shap.toFixed(2)}` : f.shap.toFixed(2)}
                                                        </span>
                                                      </div>

                                                      {/* Horizontal bar chart */}
                                                      <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden relative flex items-center">
                                                        <motion.div
                                                          initial={{ width: 0 }}
                                                          animate={{ width: `${barWidthPercent}%` }}
                                                          transition={{ duration: 0.4, delay: index * 0.08 }}
                                                          className={`h-full rounded-full ${
                                                            isRisk
                                                              ? "bg-gradient-to-r from-purple-500 to-pink-500"
                                                              : "bg-emerald-500"
                                                          }`}
                                                        />
                                                      </div>
                                                    </div>
                                                  );
                                                });
                                              })()
                                            ) : (
                                              <div className="text-[10px] text-gray-500 font-mono">
                                                No SHAP values returned for this row.
                                              </div>
                                            )}
                                            
                                            <p className="text-[9px] text-gray-500 font-sans mt-3 italic leading-tight border-t border-gray-900 pt-2">
                                              SHAP bars display feature force vectors on the log-odds scale. Positive values push risk higher; negative values anchor stability.
                                            </p>
                                          </div>
                                        </div>

                                      </div>
                                    </motion.div>
                                  </td>
                                </tr>
                              )}
                            </Fragment>
                          );
                        })
                      )}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

            </div>

            {/* HEATMAP / CITY STATS GRID */}
            <div className="rounded-xl border border-white/[0.05] bg-[#060613]/90 backdrop-blur-md p-6">
              
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400 animate-bounce" />
                  <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    SIMULATED INDIA REGIONAL TELEMETRY NODES
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-gray-500">
                  REAL-TIME CO-ORDINATION
                </span>
              </div>

              {/* Grid of regional cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {cityStats.map((city) => (
                  <div
                    key={city.id}
                    className={`p-4 rounded-xl border bg-[#030308]/80 transition-all duration-300 relative overflow-hidden ${
                      city.intensity > 0.4 
                        ? "border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.06)]" 
                        : "border-white/[0.04]"
                    }`}
                  >
                    {/* Glowing corner if high risk */}
                    {city.intensity > 0.4 && (
                      <span className="absolute top-2 right-2 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      </span>
                    )}

                    <div className="text-xs font-bold text-gray-200 truncate">
                      {city.name}
                    </div>

                    <div className="flex justify-between items-end mt-4">
                      <div>
                        <div className="text-[9px] font-mono text-gray-500 uppercase">VOL</div>
                        <div className="text-sm font-mono font-bold text-gray-300">
                          {city.totalTransactions}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-[9px] font-mono text-gray-500 uppercase">FRAUDS</div>
                        <div className={`text-sm font-mono font-bold ${
                          city.fraudCount > city.totalTransactions * 0.02 ? "text-red-400" : "text-gray-400"
                        }`}>
                          {city.fraudCount}
                        </div>
                      </div>
                    </div>

                    {/* Simple indicator bar */}
                    <div className="mt-2.5 h-1 w-full bg-gray-900 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          city.intensity > 0.4 ? "bg-red-500" : "bg-cyan-500"
                        }`}
                        style={{ width: `${Math.min(100, city.intensity * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

          {/* RIGHT 4 COLS: RECENT ALERTS TIMELINE */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            <div className="rounded-xl border border-white/[0.05] bg-[#060613]/90 backdrop-blur-md p-5 flex flex-col h-full justify-between shadow-2xl">
              
              <div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-800 mb-4">
                  <div className="flex items-center gap-2">
                    <AlertOctagon className="w-4 h-4 text-pink-500" />
                    <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      LIVE ALERTS ACTIVITY FEED
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-pink-500/10 text-pink-400 border border-pink-500/20">
                    REALTIME
                  </span>
                </div>

                {/* Alerts list */}
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                  <AnimatePresence initial={false}>
                    {alerts.length === 0 ? (
                      <div className="text-center py-12 text-gray-600 text-xs font-mono">
                        No flagged incidents yet. Set "Simulate Attack" or wait for generators.
                      </div>
                    ) : (
                      alerts.map((alert) => (
                        <motion.div
                          key={alert.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="p-3.5 rounded-lg bg-red-950/20 border border-red-500/20 hover:border-red-500/40 hover:bg-red-950/30 transition-all cursor-pointer flex gap-3"
                          onClick={() => {
                            // Find matching transaction, clear filters if needed, and expand it
                            setFilterFlagged(false);
                            const originalId = alert.id.replace("alert-", "");
                            setExpandedTxId(originalId);
                          }}
                        >
                          {/* Alert Badge Indicator */}
                          <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-red-500/15 text-red-400 border border-red-500/25">
                            <Zap className="w-4 h-4 text-red-400 animate-pulse" />
                          </div>

                          <div className="space-y-1 overflow-hidden">
                            <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
                              <span>{alert.timestamp}</span>
                              <span className="text-red-400 font-black">{alert.riskScore}% RISK</span>
                            </div>

                            <div className="text-xs font-bold text-gray-200 truncate">
                              UPI Threat Flagged: ₹{alert.amount.toLocaleString()}
                            </div>

                            <div className="text-[10px] text-gray-400 truncate">
                              Sender: {alert.sender}
                            </div>

                            <div className="text-[10px] font-mono text-red-300 font-medium truncate mt-1">
                              Why: {alert.primaryReason}
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Quick tip */}
              <div className="p-3.5 rounded-lg bg-[#080614] border border-purple-500/15 text-[10px] text-gray-500 leading-relaxed font-sans mt-4">
                <span className="text-purple-400 font-bold uppercase block mb-1">💡 Pitch Deck Presentation Tip:</span>
                Click any alert on this feed to automatically jump to the transaction details, displaying SHAP model weights immediately.
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
