import Navbar from "@/components/Navbar";
import BackgroundMesh from "@/components/BackgroundMesh";
import Hero from "@/components/Hero";
import Companies from "@/components/Companies";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import LiveDemo from "@/components/LiveDemo";
import Statistics from "@/components/Statistics";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Dynamic Background Effects */}
      <BackgroundMesh />

      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        {/* Full-screen Hero Section */}
        <Hero />

        {/* Company Logo Showcase */}
        <Companies />

        {/* Core Product Capabilities */}
        <Features />

        {/* Animated Process Timeline */}
        <HowItWorks />

        {/* Interactive Mock Interview Sandbox */}
        <LiveDemo />

        {/* Key User Performance Metrics */}
        <Statistics />

        {/* Real User Testimonials */}
        <Testimonials />

        {/* Pricing Tables */}
        <Pricing />

        {/* Frequently Asked Questions */}
        <FAQ />

        {/* Ultimate Conversion CTA Section */}
        <FinalCTA />
      </main>

      {/* Footer Navigation & Legal Links */}
      <Footer />
    </>
  );
}
