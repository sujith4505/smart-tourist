
import React from 'react';

const impacts = [
  {
    target: 'For Tourists',
    benefit: 'Enables safer travel and provides complete peace of mind, knowing a digital guardian is always active.',
  },
  {
    target: 'For Families',
    benefit: 'Offers optional live tracking features, allowing loved ones to stay connected and informed.',
  },
  {
    target: 'For Authorities',
    benefit: 'Provides real-time alerts and actionable data for faster, more effective rescue and response operations.',
  },
  {
    target: 'For India',
    benefit: 'Boosts the national tourism industry by promoting India as a technologically advanced, smart, and safe destination.',
  },
];

const ImpactSection: React.FC = () => {
  return (
    <section id="impact" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Impact & Benefits</h2>
          <p className="mt-4 text-lg text-slate-400">Creating a safer ecosystem for everyone.</p>
        </div>
        <div className="max-w-4xl mx-auto">
          {impacts.map((impact, index) => (
            <div key={index} className="flex flex-col sm:flex-row items-start mb-6 bg-slate-800/40 p-5 rounded-lg border-l-4 border-cyan-500">
              <h3 className="text-lg font-bold text-cyan-400 w-full sm:w-1/4 mb-2 sm:mb-0 shrink-0">{impact.target}</h3>
              <p className="text-slate-300 w-full sm:w-3/4">{impact.benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
