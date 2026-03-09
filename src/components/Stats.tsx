import { useIntersectionObserver } from '../hooks/useScrollAnimation';
import { useState, useEffect } from 'react';

interface StatItemProps {
  value: string;
  label: string;
  delay: number;
}

const StatItem = ({ value, label, delay }: StatItemProps) => {
  const [ref, isVisible] = useIntersectionObserver(0.3);
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value);

  useEffect(() => {
    if (!isVisible || isNaN(numericValue)) return;

    let start = 0;
    const duration = 2000;
    const increment = numericValue / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, numericValue]);

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-5xl md:text-6xl font-extralight text-white mb-4">
        {isNaN(numericValue) ? value : count}
        {!isNaN(numericValue) && value.includes('+') && '+'}
      </div>
      <div className="h-px w-12 bg-[#D32F2F] mx-auto mb-4" />
      <div className="text-sm tracking-[0.2em] text-gray-400 uppercase">
        {label}
      </div>
    </div>
  );
};

export const Stats = () => {
  return (
    <section className="py-32 bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <StatItem value="24" label="Hours Available" delay={0} />
          <StatItem value="500+" label="Lives Saved" delay={100} />
          <StatItem value="50+" label="Medical Units" delay={200} />
          <StatItem value="<3" label="Response Time (min)" delay={300} />
        </div>
      </div>
    </section>
  );
};
