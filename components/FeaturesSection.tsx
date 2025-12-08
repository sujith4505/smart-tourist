
import React from 'react';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-slate-800/60 p-6 rounded-lg transform hover:scale-105 transition-transform duration-300 border border-slate-700/50">
    <div className="flex items-start">
      <div className="flex-shrink-0 mr-4 mt-1">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold text-cyan-400 mb-2">{title}</h3>
        <p className="text-slate-300">{description}</p>
      </div>
    </div>
  </div>
);

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>,
      title: 'Panic Button',
      description: 'Instantly sends an SOS alert with precise location data to the nearest police station and pre-registered family contacts.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      title: 'Geo-fencing Alerts',
      description: 'Automatically warns tourists via push notifications if they are about to enter a restricted, dangerous, or culturally sensitive zone.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      title: 'AI Safety Score',
      description: 'Continuously analyzes location data to generate a dynamic safety score, automatically detecting potential distress or missing person cases.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10-5-10M11 21V3" /></svg>,
      title: 'Multilingual Support',
      description: 'Supports over 10 Indian languages for both text and voice-based SOS messages, ensuring accessibility for all tourists.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
      title: 'Data Security',
      description: 'Leverages blockchain for identity and end-to-end encryption for all data transmission, guaranteeing tourist privacy and data integrity.',
    },
  ];

  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Key Features</h2>
          <p className="mt-4 text-lg text-slate-400">Powerful tools for comprehensive safety.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
