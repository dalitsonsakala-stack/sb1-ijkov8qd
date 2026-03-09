import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Activity } from 'lucide-react';

export const Header = () => {
  const scrollY = useScrollAnimation();
  const isScrolled = scrollY > 50;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#1A1A1A]/95 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity className={`transition-all duration-500 ${isScrolled ? 'w-6 h-6' : 'w-8 h-8'} text-[#D32F2F]`} />
          <span className={`font-light tracking-wider transition-all duration-500 ${isScrolled ? 'text-lg' : 'text-xl'} text-white`}>
            MEDICAL<span className="font-normal">EMERGENCY</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['Categories', 'Testimonials', 'Resources', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm tracking-widest text-gray-300 hover:text-white transition-colors duration-300 uppercase"
            >
              {item}
            </a>
          ))}
        </nav>

        <button className="group relative overflow-hidden px-6 py-2 border border-[#D32F2F] text-white text-sm tracking-wider transition-all duration-300 hover:border-white">
          <span className="relative z-10 uppercase">Shop Now</span>
          <div className="absolute inset-0 bg-[#D32F2F] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
        </button>
      </div>
    </header>
  );
};
