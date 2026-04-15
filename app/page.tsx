import HeroSection from "@/components/HeroSection";
import ComingSoonSection from "@/components/ComingSoonSection";
import WaitlistSection from "@/components/WaitlistSection";
import SocialLinks from "@/components/SocialLinks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col">
      {/* ── Hero ── */}
      <HeroSection />

      {/* ── Coming Soon ── */}
      <ComingSoonSection />

      {/* ── Waitlist ── */}
      <WaitlistSection />

      {/* ── Social Links ── */}
      <SocialLinks />

      {/* ── Spacer ── */}
      <div className="flex-1" />

      {/* ── Footer ── */}
      <Footer />
    </main>
  );
}
