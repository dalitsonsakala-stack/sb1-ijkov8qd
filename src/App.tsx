import { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BentoGrid } from './components/BentoGrid';
import { SearchSection } from './components/SearchSection';
import { Testimonials } from './components/Testimonials';
import { Stats } from './components/Stats';
import { Footer } from './components/Footer';

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      <Header />
      <Hero />
      <SearchSection />
      <BentoGrid />
      <Testimonials />
      <Stats />
      <Footer />
    </div>
  );
}

export default App;
