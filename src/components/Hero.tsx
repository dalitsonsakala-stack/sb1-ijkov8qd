import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight, ShoppingCart, Package } from 'lucide-react';

export const Hero = () => {
  const scrollY = useScrollAnimation();
  const parallaxOffset = scrollY * 0.5;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          transform: `translateY(${parallaxOffset}px)`,
          backgroundImage: 'url(https://images.pexels.com/photos/4086876/pexels-photo-4086876.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/50 via-[#1A1A1A]/70 to-[#1A1A1A]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="mb-6 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-[#D32F2F]" />
          <span className="text-xs tracking-[0.3em] text-gray-400 uppercase">
            Medical Supply Marketplace
          </span>
          <div className="h-px w-12 bg-[#D32F2F]" />
        </div>

        <h1 className="text-6xl md:text-8xl font-extralight text-white mb-8 leading-tight">
          Essential
          <br />
          <span className="font-light">Equipment</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Complete online marketplace for emergency medical and rescue supplies.
          <br />
          Sourced for healthcare professionals and organisations.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="group relative overflow-hidden px-8 py-4 bg-[#D32F2F] text-white text-sm tracking-wider transition-all duration-300 hover:shadow-2xl hover:shadow-[#D32F2F]/50">
            <span className="relative z-10 flex items-center gap-2 uppercase">
              <ShoppingCart className="w-4 h-4" />
              Browse Catalog
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button className="group px-8 py-4 border border-white/30 text-white text-sm tracking-wider transition-all duration-300 hover:border-white hover:bg-white/5">
            <span className="uppercase">Wholesale Pricing</span>
          </button>
        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
          <div className="w-px h-16 bg-gradient-to-b from-[#D32F2F] to-transparent animate-pulse" />
        </div>
      </div>

      <div className="absolute top-24 right-12 text-right hidden xl:block">
        <div className="text-xs tracking-[0.3em] text-gray-500 uppercase mb-2">
          01 / Marketplace
        </div>
        <div className="w-px h-24 bg-white/10 ml-auto" />
      </div>
    </section>
  );
};
