import { useState } from 'react';
import { CoverageSection } from './components/CoverageSection.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { HowItWorks } from './components/HowItWorks.tsx';
import { MobileFloatingBar } from './components/MobileFloatingBar.tsx';
import { MovingCalculator } from './components/MovingCalculator.tsx';
import { QuickOrderForm } from './components/QuickOrderForm.tsx';
import { WhyChooseUs } from './components/WhyChooseUs.tsx';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string | undefined>(undefined);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <WhyChooseUs />
        <CoverageSection onSelectCityForOrder={(city) => setSelectedCity(city)} />
        <MovingCalculator />
        <QuickOrderForm prefilledFromCity={selectedCity} />
      </main>
      <Footer />
      <MobileFloatingBar />
    </>
  );
}
