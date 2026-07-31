/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import ProblemChallenges from "./components/ProblemChallenges";
import Solution from "./components/Solution";
import Dashboard from "./components/Dashboard";
import ModelSection from "./components/ModelSection";
import ArchitectureThreats from "./components/ArchitectureThreats";
import StackRoadmap from "./components/StackRoadmap";
import ImpactFutureFooter from "./components/ImpactFutureFooter";

export default function App() {
  const scrollToDemo = () => {
    const element = document.getElementById("dashboard");
    if (element) {
      const offset = 80; // fixed header height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white selection:bg-purple-500/30 selection:text-white overflow-x-hidden antialiased">
      {/* Translucent navigation menu */}
      <Header />

      {/* Main pitch deck sections */}
      <main>
        <Hero onScrollToDemo={scrollToDemo} />
        <ProblemChallenges />
        <Solution />
        
        {/* The Live Interactive Dashboard centerpiece */}
        <Dashboard />
        
        {/* AI Model Architecture & Training Rigor Section */}
        <ModelSection />
        
        <ArchitectureThreats />
        <StackRoadmap />
        <ImpactFutureFooter onScrollToDemo={scrollToDemo} />
      </main>
    </div>
  );
}

