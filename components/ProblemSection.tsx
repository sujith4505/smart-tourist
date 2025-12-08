
import React from 'react';

const problems = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Significant Tourist Risks',
    description: 'Tourists frequently face risks such as getting lost, accidentally entering unsafe or restricted zones, and experiencing delayed assistance in emergencies.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Inefficient Manual Systems',
    description: 'Current safety measures relying on manual tracking and paper-based identification are outdated, inefficient, and prone to errors and delays.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V7.618a1 1 0 01.553-.894L9 4m0 16v-16m0 16l5.447-2.724A1 1 0 0015 16.382V7.618a1 1 0 00-.553-.894L9 4m-6 9.382l6.553 3.276A1 1 0 0010 16.382V7.618a1 1 0 00-.447-.894L3 9.382" />
      </svg>
    ),
    title: 'Need for Modern Solutions',
    description: 'Especially in remote and northeastern regions, there is a critical need for smart, real-time safety solutions to enhance tourist protection and response times.',
  },
];

const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">The Challenge</h2>
          <p className="mt-4 text-lg text-slate-400">Identifying the core issues in tourist safety.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div key={index} className="bg-slate-800/60 p-8 rounded-xl border border-slate-700/50 transform hover:-translate-y-2 transition-transform duration-300 shadow-lg">
              <div className="flex justify-center mb-6">{problem.icon}</div>
              <h3 className="text-xl font-semibold text-cyan-400 text-center mb-4">{problem.title}</h3>
              <p className="text-slate-300 text-center">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
