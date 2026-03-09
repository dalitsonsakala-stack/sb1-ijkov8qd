import { useIntersectionObserver } from '../hooks/useScrollAnimation';
import { Package, Truck, TrendingUp, Users, BarChart3, Zap } from 'lucide-react';
import { useState } from 'react';

interface ProductCategoryProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  size: 'large' | 'medium' | 'small';
  imageUrl: string;
  label: string;
  productCount: number;
}

const ProductCard = ({ title, description, icon, size, imageUrl, label, productCount }: ProductCategoryProps) => {
  const [ref, isVisible] = useIntersectionObserver(0.2);
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    large: 'md:col-span-2 md:row-span-2',
    medium: 'md:col-span-2 md:row-span-1',
    small: 'md:col-span-1 md:row-span-1',
  };

  return (
    <div
      ref={ref}
      className={`${sizeClasses[size]} group relative overflow-hidden bg-[#F5F5F7] cursor-pointer transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="absolute inset-0 opacity-30 transition-transform duration-700"
        style={{
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: isHovered ? 'scale(1.1)' : 'scale(1)',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A]/80 to-[#1A1A1A]/60 backdrop-blur-sm" />

      <div className="relative h-full p-8 flex flex-col justify-between">
        <div>
          <div className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-4">
            {label}
          </div>
          <div className="text-[#D32F2F] mb-6 transition-transform duration-300 group-hover:scale-110">
            {icon}
          </div>
          <h3 className={`font-light text-white mb-4 ${size === 'large' ? 'text-4xl' : 'text-2xl'}`}>
            {title}
          </h3>
          <p className="text-gray-300 leading-relaxed text-sm">
            {description}
          </p>
          <div className="mt-6 text-[#D32F2F] text-sm font-light">
            {productCount} products
          </div>
        </div>

        <div
          className={`flex items-center gap-2 text-white text-sm transition-all duration-300 ${
            isHovered ? 'translate-x-2 opacity-100' : 'translate-x-0 opacity-0'
          }`}
        >
          <span className="tracking-wider uppercase">Shop Category</span>
          <div className="w-12 h-px bg-[#D32F2F]" />
        </div>
      </div>

      <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-[#D32F2F] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
};

export const BentoGrid = () => {
  const categories: ProductCategoryProps[] = [
    {
      title: 'Respiration Equipment',
      description: 'Complete artificial respiration and intubation systems. Professional-grade equipment for airway management.',
      icon: <Zap className="w-12 h-12" />,
      size: 'large',
      imageUrl: 'https://images.pexels.com/photos/4127873/pexels-photo-4127873.jpeg?auto=compress&cs=tinysrgb&w=800',
      label: '01 / Respiratory',
      productCount: 150,
    },
    {
      title: 'Resuscitation Kits',
      description: 'Advanced resuscitation and reanimation tools. CPR equipment and life support systems.',
      icon: <Package className="w-10 h-10" />,
      size: 'medium',
      imageUrl: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=800',
      label: '02 / Resuscitation',
      productCount: 120,
    },
    {
      title: 'Emergency Bags',
      description: 'Pre-packed emergency medical kits and modular bag systems.',
      icon: <Truck className="w-8 h-8" />,
      size: 'small',
      imageUrl: 'https://images.pexels.com/photos/4009399/pexels-photo-4009399.jpeg?auto=compress&cs=tinysrgb&w=800',
      label: '03 / Kits',
      productCount: 85,
    },
    {
      title: 'First Aid Supplies',
      description: 'Comprehensive first aid consumables and bandaging materials.',
      icon: <TrendingUp className="w-8 h-8" />,
      size: 'small',
      imageUrl: 'https://images.pexels.com/photos/6904607/pexels-photo-6904607.jpeg?auto=compress&cs=tinysrgb&w=800',
      label: '04 / First Aid',
      productCount: 200,
    },
    {
      title: 'Transport Equipment',
      description: 'Patient transport solutions including stretchers and mobility devices. Trusted by paramedics.',
      icon: <Users className="w-10 h-10" />,
      size: 'medium',
      imageUrl: 'https://images.pexels.com/photos/5704720/pexels-photo-5704720.jpeg?auto=compress&cs=tinysrgb&w=800',
      label: '05 / Transport',
      productCount: 95,
    },
    {
      title: 'Monitoring Devices',
      description: 'Professional monitoring equipment including pulse oximeters and vital sign sensors.',
      icon: <BarChart3 className="w-8 h-8" />,
      size: 'small',
      imageUrl: 'https://images.pexels.com/photos/4226573/pexels-photo-4226573.jpeg?auto=compress&cs=tinysrgb&w=800',
      label: '06 / Monitoring',
      productCount: 110,
    },
  ];

  return (
    <section id="categories" className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#D32F2F]" />
            <span className="text-xs tracking-[0.3em] text-gray-400 uppercase">
              Product Categories
            </span>
            <div className="h-px w-12 bg-[#D32F2F]" />
          </div>
          <h2 className="text-5xl md:text-6xl font-extralight text-white">
            Featured <span className="font-light">Products</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[280px]">
          {categories.map((category, index) => (
            <ProductCard key={index} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
};
