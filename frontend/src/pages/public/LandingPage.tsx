// src/pages/public/LandingPage.tsx
import { MainNav } from '@/components/landing/MainNav';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesBento } from '@/components/landing/FeaturesBento';
import { CTASection } from '@/components/landing/CTASection';
import { Footer } from '@/components/landing/Footer';

const LandingPage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <MainNav />
      <main className="flex-1">
        <HeroSection />
        <FeaturesBento />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;