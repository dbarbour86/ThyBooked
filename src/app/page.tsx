import { BookingModalProvider } from "@/context/BookingModalContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustChain from "@/components/TrustChain";
import Manifesto from "@/components/Manifesto";
import Flywheel from "@/components/Flywheel";
import StuckSection from "@/components/StuckSection";
import Philosophy from "@/components/Philosophy";
import FinalCTA from "@/components/FinalCTA";
import BookingScoreModal from "@/components/BookingScoreModal";
import Footer from "@/components/Footer";
import ParticlesBg from "@/components/ParticlesBg";

export default function Home() {
  return (
    <BookingModalProvider>
      <div className="relative min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-blue-600/30 selection:text-blue-200 overflow-x-hidden">
        
        {/* GPU Accelerated Connected-Systems Canvas Background */}
        <ParticlesBg />

        {/* Global Navigation */}
        <Navbar />

        {/* Cinematic Scroll Storytelling Content */}
        <main className="relative z-10 bg-transparent">
          {/* Chapter 1: Hero */}
          <HeroSection />

          {/* Chapter 2 & 3: Brand Manifesto */}
          <Manifesto />

          {/* Chapter 4: Trust Creates Bookings Flow */}
          <TrustChain />

          {/* Chapter 5: 3x Enlarged Flywheel Centerpiece */}
          <Flywheel />

          {/* Chapter 6: Stuck Cards Selector */}
          <StuckSection />

          {/* Chapter 7: Brand Philosophy */}
          <Philosophy />

          {/* Chapter 8: Final Leak CTA */}
          <FinalCTA />
        </main>

        {/* Global Footer (incorporates READY emotional block) */}
        <Footer />

        {/* Global Modal Questionnaire Assessment */}
        <BookingScoreModal />
      </div>
    </BookingModalProvider>
  );
}
