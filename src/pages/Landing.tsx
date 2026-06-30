import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import TargetAudience from '../components/TargetAudience';
import Footer from '../components/Footer';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#f9fafb] text-[#111827] font-sans flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <TargetAudience />
      </main>
      <Footer />
    </div>
  );
}
