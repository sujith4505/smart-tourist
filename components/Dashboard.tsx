import React from 'react';
import Map from './Map';

interface DashboardProps {
  touristData: {
    id: string;
    name: string;
    emergencyContact: string;
    safetyScore: number;
    status: string;
    location: { lat: number; lng: number };
    alerts: string[];
  };
  restrictedZones: any[];
  t: any;
}

const Dashboard: React.FC<DashboardProps> = ({ touristData, restrictedZones, t }) => {
  
  const statusInfo = {
    safe: { text: t.statusSafe, color: 'bg-green-500' },
    alert: { text: t.statusAlert, color: 'bg-yellow-500' },
    sos: { text: t.statusSos, color: 'bg-red-500' },
  };

  const currentStatus = statusInfo[touristData.status];
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Panel: Live Data */}
      <div className="lg:col-span-1 bg-slate-800/60 p-6 rounded-xl border border-slate-700/50 flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-6">{t.dashboardTitle}</h2>
        
        <div className="space-y-4 text-slate-300">
            <div className="flex justify-between items-center">
                <span className="font-semibold text-white">{t.currentStatusLabel}:</span>
                <span className={`px-3 py-1 text-sm font-bold rounded-full ${currentStatus.color} text-white`}>
                    {currentStatus.text}
                </span>
            </div>
             <div className="flex justify-between items-center">
                <span className="font-semibold text-white">{t.touristNameLabel}:</span>
                <span>{touristData.name}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="font-semibold text-white">{t.digitalIdLabelDashboard}:</span>
                <span className="font-mono text-xs">{touristData.id}</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="font-semibold text-white">{t.emergencyContactLabelDashboard}:</span>
                <span>{touristData.emergencyContact}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="font-semibold text-white">{t.locationLabel}:</span>
                <span className="font-mono text-sm">{touristData.location.lat.toFixed(4)}, {touristData.location.lng.toFixed(4)}</span>
            </div>
        </div>

        <div className="mt-auto pt-6">
          <h3 className="font-semibold text-lg text-white mb-2">{t.eventLogLabel}</h3>
          <div className="h-48 overflow-y-auto bg-slate-900/50 p-3 rounded-lg text-sm space-y-2">
            {touristData.alerts.length === 0 ? (
              <p className="text-slate-500">{t.noEventsMessage}</p>
            ) : (
              touristData.alerts.map((alert, index) => (
                <p key={index} className={`${alert.includes('PANIC') || alert.includes(t.panicAlert) ? 'text-red-400 font-bold' : 'text-yellow-300'}`}>
                  {new Date().toLocaleTimeString()}: {alert}
                </p>
              ))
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

export default Dashboard;