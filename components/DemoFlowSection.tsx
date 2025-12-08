
import React from 'react';

const steps = [
  {
    step: 1,
    title: 'Registration & ID Generation',
    description: 'A tourist registers through the app, and a unique, secure Blockchain QR ID is instantly generated and assigned for the trip.',
  },
  {
    step: 2,
    title: 'Real-time Tracking & Alerts',
    description: 'The app actively tracks the tourist\'s location and sends an immediate alert if they approach or enter a pre-defined restricted zone.',
  },
  {
    step: 3,
    title: 'Emergency SOS Activation',
    description: 'When the tourist presses the panic button, an SOS is broadcasted with their live location to authorities and emergency contacts.',
  },
  {
    step: 4,
    title: 'Dashboard Incident Report',
    description: 'The incident instantly appears on the authorities\' dashboard, showing the tourist\'s ID, last known location, and the nature of the alert.',
  },
];

const DemoFlowSection: React.FC = () => {
  return (
    <section id="demo" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Demonstration Flow</h2>
          <p className="mt-4 text-lg text-slate-400">From registration to resolution in four simple steps.</p>
        </div>

        <div className="relative max-w-2xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-slate-700 hidden sm:block"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative pl-12 mb-10">
              {/* Timeline Circle */}
              <div className="absolute left-6 top-1 w-5 h-5 bg-slate-900 border-2 border-cyan-500 rounded-full transform -translate-x-1/2"></div>
              
              <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                <p className="text-sm font-semibold text-cyan-400 mb-1">STEP {step.step}</p>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-300">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DemoFlowSection;
