import { useIntersectionObserver } from '../hooks/useScrollAnimation';
import { Star } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const TestimonialCard = ({ quote, author, role, company }: TestimonialProps) => {
  const [ref, isVisible] = useIntersectionObserver(0.2);

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="relative p-8 bg-[#262626] border border-white/10 hover:border-[#D32F2F]/30 transition-all duration-300">
        <div className="absolute top-0 left-0 w-1 h-12 bg-[#D32F2F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="flex gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-[#D32F2F] text-[#D32F2F]" />
          ))}
        </div>

        <p className="text-gray-300 font-light leading-relaxed mb-6 text-sm">
          "{quote}"
        </p>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-[#D32F2F] to-[#B22020] rounded-sm flex items-center justify-center">
            <span className="text-white font-light text-sm">{author[0]}</span>
          </div>
          <div>
            <p className="text-white text-sm font-light">{author}</p>
            <p className="text-gray-400 text-xs tracking-wide">{role} • {company}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Testimonials = () => {
  const testimonials: TestimonialProps[] = [
    {
      quote: 'Reliable supplier of medical equipment. Fast delivery and excellent quality. Our hospital can trust them completely.',
      author: 'Dr. James Mitchell',
      role: 'Director of Emergency',
      company: 'Central Hospital UK',
    },
    {
      quote: 'No minimum order requirement makes it perfect for our small clinic. The selection is comprehensive and prices are competitive.',
      author: 'Sarah Chen',
      role: 'Clinic Manager',
      company: 'Riverside Medical Centre',
    },
    {
      quote: 'We rely on MedicalEmergency.net for our ambulance service stock. Consistently excellent service and support.',
      author: 'David Thompson',
      role: 'Supply Officer',
      company: 'Emergency Response Services',
    },
    {
      quote: 'Professional supplier for healthcare professionals. Their product range covers everything we need for emergency preparedness.',
      author: 'Emma Rodriguez',
      role: 'Health & Safety Officer',
      company: 'WorkSafe Solutions',
    },
  ];

  return (
    <section id="testimonials" className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#D32F2F]" />
            <span className="text-xs tracking-[0.3em] text-gray-400 uppercase">
              Trusted By
            </span>
            <div className="h-px w-12 bg-[#D32F2F]" />
          </div>
          <h2 className="text-5xl md:text-6xl font-extralight text-white">
            Professional <span className="font-light">Recognition</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="group">
            <div className="text-3xl font-extralight text-white mb-2">1000+</div>
            <p className="text-gray-400 text-sm tracking-wide uppercase">Products</p>
          </div>
          <div className="group">
            <div className="text-3xl font-extralight text-white mb-2">50+</div>
            <p className="text-gray-400 text-sm tracking-wide uppercase">Brands</p>
          </div>
          <div className="group">
            <div className="text-3xl font-extralight text-white mb-2">24hrs</div>
            <p className="text-gray-400 text-sm tracking-wide uppercase">Dispatch</p>
          </div>
          <div className="group">
            <div className="text-3xl font-extralight text-white mb-2">UK+EU</div>
            <p className="text-gray-400 text-sm tracking-wide uppercase">Delivery</p>
          </div>
        </div>
      </div>
    </section>
  );
};
