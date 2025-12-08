import React from 'react';
import Map from './Map';

interface TouristAppProps {
  touristData: {
    name: string;
    safetyScore: number;
    status: string;
    location: { lat: number; lng: number };
    alerts: string[];
  };
  onPanic: () => void;
  restrictedZones: any[];
  t: any;
}

const TouristApp: React.FC<TouristAppProps> = ({ touristData, onPanic, restrictedZones, t }) => {
  const scoreColor = touristData.safetyScore > 70 ? 'text-green-400' : touristData.safetyScore > 40 ? 'text-yellow-400' : 'text-red-400';
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Panel: Status & Controls */}
      <div className="lg:col-span-1 bg-slate-800/60 p-6 rounded-xl border border-slate-700/50 flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-2">{t.welcomeMessage.replace('{name}', touristData.name)}</h2>
        <p className="text-slate-400 mb-6">{t.touristDashboardSubtitle}</p>
        
        <div className="text-center bg-slate-700/50 p-4 rounded-lg mb-6">
          <p className="text-sm text-slate-400 uppercase tracking-wider">{t.safetyScoreLabel}</p>
          <p className={`text-6xl font-bold ${scoreColor}`}>{touristData.safetyScore}</p>
        </div>

        <button 
          onClick={onPanic}
          disabled={touristData.status === 'sos'}
          className="w-full py-8 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-2xl rounded-lg transition-all duration-300 transform hover:scale-105 disabled:bg-red-800 disabled:opacity-70 disabled:scale-100 animate-pulse disabled:animate-none"
        >
          {t.panicButton}
        </button>

        <div className="mt-auto pt-6">
          <h3 className="font-semibold text-lg text-white mb-2">{t.alertsLabel}</h3>
          <div className="h-32 overflow-y-auto bg-slate-900/50 p-3 rounded-lg text-sm space-y-2">
            {touristData.alerts.length === 0 ? (
              <p className="text-slate-500">{t.noAlertsMessage}</p>
            ) : (
              touristData.alerts.map((alert, index) => <p key={index} className="text-yellow-300">🚨 {alert}</p>)
            )}
          </div>
        </div>
      </div>

      {/* Right Panel: Map */}
      <div className="lg:col-span-2 h-[400px] lg:h-auto">
        <Map
          center={touristData.location}
          touristLocation={touristData.location}
          touristStatus={touristData.status}
          zones={restrictedZones}
          zoom={15}
        />
      </div>
    </div>
  );
};

export default TouristApp;