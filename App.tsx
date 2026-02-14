import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SubHero from './components/SubHero';
import Onboarding from './components/Onboarding';
import FeaturesGrid from './components/FeaturesGrid';
import FeatureShowcase from './components/FeatureShowcase';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import CTAStrip from './components/CTAStrip';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-saasi-offwhite overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <SubHero />
        <Onboarding />
        <FeaturesGrid />
        <FeatureShowcase />
        <Testimonials />
        <Blog />
        <div className="bg-saasi-offwhite pb-20 pt-10 px-6">
          <CTAStrip />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;