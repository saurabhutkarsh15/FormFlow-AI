import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HowItWorksSection from '../components/HowItWorksSection';
import BenefitsSection from '../components/BenefitsSection';
import Footer from '../components/Footer';

/**
 * FormFlow AI landing page composed of reusable layout and marketing sections.
 */
export default function HomePage({ onGetStarted }) {
  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted();
      return;
    }

    const target = document.getElementById('how-it-works');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        activeView="home"
        onGetStarted={handleGetStarted}
        onNavigateWorkspace={handleGetStarted}
      />

      <main className="flex-1">
        <HeroSection onGetStarted={handleGetStarted} />
        <HowItWorksSection />
        <BenefitsSection />
      </main>

      <Footer />
    </div>
  );
}
