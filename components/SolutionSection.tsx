
import React from 'react';

const solutions = [
  {
    title: 'Blockchain Digital ID',
    description: 'A secure, tamper-proof digital identity for each tourist, valid for their trip duration, ensuring trusted and verifiable information.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
    )
  },
  {
    title: 'Mobile App Companion',
    description: 'Features geo-fencing alerts for restricted zones, an instant Panic/SOS button, and optional live location sharing for family members.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
    )
  },
  {
    title: 'AI Anomaly Detection',
    description: 'An intelligent system that monitors movement patterns to detect unusual activity, prolonged inactivity, or deviations from planned routes, flagging potential distress.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
    )
  },
  {
    title: 'Unified Command Dashboard',
    description: 'A real-time dashboard for authorities displaying a heatmap of tourist density, instant alerts, and capabilities for automated e-FIR generation.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
    )
  },
];

const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Smart Safety Ecosystem</h2>
          <p className="mt-4 text-lg text-slate-400">An integrated approach to tourist protection.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => (
            <div key={index} className="bg-slate-800 p-6 rounded-lg border border-slate-700/50">
              <div className="flex items-center mb-4">
                <div className="bg-slate-700 p-3 rounded-full mr-4">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{solution.title}</h3>
              </div>
              <p className="text-slate-300">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
