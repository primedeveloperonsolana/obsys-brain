'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/hero/HeroSection';
import MemoryTimeline from '@/components/sections/MemoryTimeline';
import UniverseEngine from '@/components/sections/UniverseEngine';
import ExistenceAudit from '@/components/sections/ExistenceAudit';
import StabilityDashboard from '@/components/sections/StabilityDashboard';
import NeuralReconstruction from '@/components/sections/NeuralReconstruction';
import ObserverArchive from '@/components/sections/ObserverArchive';
import StatisticalVerdict from '@/components/sections/StatisticalVerdict';

export default function Home() {
  return (
    <div className="relative">
      <Header />

      <main>
        <HeroSection />
        <NeuralReconstruction />
        <MemoryTimeline />
        <UniverseEngine />
        <ExistenceAudit />
        <StabilityDashboard />
        <ObserverArchive />
        <StatisticalVerdict />
      </main>

      <Footer />
    </div>
  );
}
