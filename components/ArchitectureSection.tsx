
import React from 'react';

const ArrowIcon = () => (
  <svg className="w-8 h-8 md:w-12 md:h-12 text-slate-500 mx-auto my-4 md:my-0 md:mx-4 transform md:-rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
);

const ArchitectureSection: React.FC = () => {
  return (
    <section id="architecture" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">System Architecture</h2>
          <p className="mt-4 text-lg text-slate-400">A clear, streamlined flow from tourist to authorities.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center md:items-start text-center">
          
          {/* Step 1 */}
          <div className="flex flex-col items-center w-full md:w-1/5 mb-8 md:mb-0">
            <div className="p-4 bg-slate-800 rounded-full border-2 border-cyan-500 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <h3 className="font-bold text-lg text-white">Tourist Registers</h3>
            <p className="text-slate-400 text-sm">Gets Blockchain ID</p>
          </div>

          <ArrowIcon />

          {/* Step 2 */}
          <div className="flex flex-col items-center w-full md:w-1/5 mb-8 md:mb-0">
            <div className="p-4 bg-slate-800 rounded-full border-2 border-cyan-500 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="font-bold text-lg text-white">Mobile App</h3>
            <p className="text-slate-400 text-sm">Location + Geo-fence + SOS</p>
          </div>

          <ArrowIcon />
          
          {/* Step 3 */}
          <div className="flex flex-col items-center w-full md:w-1/5 mb-8 md:mb-0">
             <div className="p-4 bg-slate-800 rounded-full border-2 border-cyan-500 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
            </div>
            <h3 className="font-bold text-lg text-white">AI Flags Anomalies</h3>
            <p className="text-slate-400 text-sm">Sends data to Backend</p>
          </div>

          <ArrowIcon />

          {/* Step 4 */}
          <div className="flex flex-col items-center w-full md:w-1/5">
            <div className="p-4 bg-slate-800 rounded-full border-2 border-cyan-500 mb-2">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="font-bold text-lg text-white">Dashboard</h3>
            <p className="text-slate-400 text-sm">Alerts + Heatmap for Police</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
