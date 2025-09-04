import RootLayout from '@/components/layout/RootLayout';
import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CTASection from '@/components/sections/CTASection';
import ReactCheck from '@/components/ReactCheck';
import TestReact from '@/components/TestReact';

export default function Home() {
  return (
    <RootLayout>
      <div className="min-h-screen p-4">
        {/* Componente de verificación de React (visible siempre para diagnóstico) */}
        <ReactCheck />
        <TestReact />
        
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <CTASection />
      </div>
    </RootLayout>
  );
}