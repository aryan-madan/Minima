
import React from 'react';

const StatCard = ({ value, label, ...props }: { value: React.ReactNode, label: string, [key: string]: any }) => (
  <div {...props} className="flex-1 bg-white/60 backdrop-blur-md p-6 lg:p-8 rounded-3xl border border-gray-200/50 shadow-sm text-center lg:text-left">
    <div className="flex flex-col lg:flex-row items-center lg:items-baseline gap-x-3">
      <span className="text-4xl md:text-5xl font-extrabold text-[#1C1C1C] tracking-tighter">{value}</span>
      <p className="text-gray-600 font-medium whitespace-nowrap mt-2 lg:mt-0">{label}</p>
    </div>
  </div>
);

const Stats: React.FC = () => {
  const statsData = [
    {
      value: <>36.8B<span className="text-gray-400 font-extrabold">t</span></>,
      label: 'CO₂ Emitted (2023)',
    },
    {
      value: <>1.6<span className="text-gray-400 font-extrabold">×</span></>,
      label: 'Planet Overshoot',
    },
    {
      value: <>9.8B<span className="text-gray-400 font-extrabold">t</span></>,
      label: 'Annual Waste',
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
      {statsData.map((stat, index) => (
        <StatCard
          key={index}
          value={stat.value}
          label={stat.label}
          data-animate="fade-in-up"
          style={{ transitionDelay: `${index * 150}ms` }}
        />
      ))}
    </div>
  );
};

export default Stats;