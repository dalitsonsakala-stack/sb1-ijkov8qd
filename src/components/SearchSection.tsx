import { Search, Filter, Sliders } from 'lucide-react';
import { useState } from 'react';

export const SearchSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    'Respiration Equipment',
    'Resuscitation Kits',
    'Emergency Bags',
    'First Aid Supplies',
    'Transport Equipment',
    'Monitoring Devices',
  ];

  const priceRanges = ['Under £50', '£50-£200', '£200-£500', '£500+'];

  return (
    <section className="py-24 bg-[#0F0F0F] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl font-extralight text-white mb-8">
            Find What You <span className="font-light">Need</span>
          </h2>

          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products, equipment, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-white/10 text-white placeholder-gray-500 pl-12 pr-4 py-4 transition-all duration-300 focus:outline-none focus:border-[#D32F2F] focus:bg-[#1A1A1A]/80"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-6 py-4 border border-white/10 text-white hover:border-[#D32F2F] transition-all duration-300 flex items-center gap-2"
            >
              <Sliders className="w-5 h-5" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-[#1A1A1A] border border-white/5">
            <div>
              <h3 className="text-white font-light mb-4 tracking-wide uppercase text-sm">
                Product Category
              </h3>
              <div className="space-y-3">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-white/20 group-hover:border-[#D32F2F] transition-colors duration-300 flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm">
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-white font-light mb-4 tracking-wide uppercase text-sm">
                Price Range
              </h3>
              <div className="space-y-3">
                {priceRanges.map((range) => (
                  <label key={range} className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-white/20 group-hover:border-[#D32F2F] transition-colors duration-300 flex items-center justify-center">
                      <input
                        type="radio"
                        name="price"
                        className="w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm">
                      {range}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {searchQuery && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] border border-[#D32F2F]/30 rounded-sm">
              <span className="text-white text-sm">Search: {searchQuery}</span>
            </div>
          )}
          <button className="px-6 py-2 bg-[#D32F2F] text-white text-sm tracking-wider hover:bg-[#B22020] transition-colors duration-300 uppercase">
            Apply Filters
          </button>
        </div>
      </div>
    </section>
  );
};
