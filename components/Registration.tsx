import React, { useState, useEffect, useRef } from 'react';

// This is to satisfy TypeScript since QRCode is from a script tag
declare var QRCode: any;

interface RegistrationProps {
  onRegister?: (name: string, emergencyContact: string) => void;
  onProceed?: () => void;
  touristData?: { id: string; name: string };
  t: any;
}

type AuthTab = 'register' | 'aadhaar' | 'digitalId';

const Registration: React.FC<RegistrationProps> = ({ onRegister, onProceed, touristData, t }) => {
  const [name, setName] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [otp, setOtp] = useState('');
  const [digitalId, setDigitalId] = useState('');
  const [activeTab, setActiveTab] = useState<AuthTab>('register');
  const qrCodeRef = useRef(null);

  useEffect(() => {
    if (touristData && qrCodeRef.current) {
      qrCodeRef.current.innerHTML = ''; // Clear previous QR code
      new QRCode(qrCodeRef.current, {
        text: JSON.stringify({ id: touristData.id, name: touristData.name }),
        width: 128,
        height: 128,
        colorDark : "#e2e8f0",
        colorLight : "#1e293b",
      });
    }
  }, [touristData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onRegister) {
      if (activeTab === 'register') {
        onRegister(name, emergencyContact);
      } else if (activeTab === 'aadhaar') {
        onRegister('Aadhaar User', '9999999999'); // Simulate login
      } else if (activeTab === 'digitalId') {
        onRegister('Returning Tourist', '8888888888'); // Simulate login
      }
    }
  };
  
  const TabButton: React.FC<{tab: AuthTab, label: string}> = ({ tab, label }) => (
    <button
      type="button"
      onClick={() => setActiveTab(tab)}
      className={`w-full py-2.5 text-sm font-medium leading-5 rounded-lg
        focus:outline-none focus:ring-2 ring-offset-2 ring-offset-slate-900 ring-white ring-opacity-60
        ${activeTab === tab ? 'bg-cyan-500 shadow text-white' : 'text-slate-300 hover:bg-white/[0.12] hover:text-white'}`}
    >
      {label}
    </button>
  );

  if (touristData) {
    return (
      <div className="max-w-md mx-auto text-center bg-slate-800/60 p-8 rounded-xl border border-slate-700/50 shadow-lg">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4">{t.regSuccessTitle}</h2>
        <p className="text-slate-300 mb-6">{t.regSuccessMessage.replace('{name}', touristData.name)}</p>
        <div className="flex justify-center mb-6 p-4 bg-slate-700 rounded-lg" ref={qrCodeRef}></div>
        <p className="text-xs text-slate-400 mb-6">{t.regSuccessQrSubtitle}</p>
        <button
          onClick={onProceed}
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20"
        >
          {t.launchAppButton}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-slate-800/60 p-8 rounded-xl border border-slate-700/50 shadow-lg">
        <div className="text-center mb-6">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-500">
                {t.registerTitle}
            </h1>
            <p className="mt-2 text-slate-400">{t.registerSubtitle}</p>
        </div>
        
        <div className="w-full max-w-md px-2 py-2 sm:px-0">
          <div className="flex space-x-1 rounded-xl bg-slate-700/50 p-1 mb-6">
            <TabButton tab="register" label={t.tabRegister} />
            <TabButton tab="aadhaar" label={t.tabAadhaar} />
            <TabButton tab="digitalId" label={t.tabDigitalId} />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {activeTab === 'register' && (
            <>
              <div className="mb-4">
                <label htmlFor="name" className="block text-slate-300 text-sm font-bold mb-2">{t.fullNameLabel}</label>
                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-slate-700 border border-slate-600 rounded py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>
              <div className="mb-6">
                <label htmlFor="emergencyContact" className="block text-slate-300 text-sm font-bold mb-2">{t.emergencyContactLabel}</label>
                <input type="tel" id="emergencyContact" value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} required className="w-full bg-slate-700 border border-slate-600 rounded py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>
            </>
          )}

          {activeTab === 'aadhaar' && (
            <>
              <div className="mb-4">
                <label htmlFor="aadhaar" className="block text-slate-300 text-sm font-bold mb-2">{t.aadhaarNumberLabel}</label>
                <input type="text" id="aadhaar" value={aadhaar} onChange={(e) => setAadhaar(e.target.value)} required pattern="\d{12}" placeholder="xxxx xxxx xxxx" className="w-full bg-slate-700 border border-slate-600 rounded py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>
              <div className="mb-6">
                <label htmlFor="otp" className="block text-slate-300 text-sm font-bold mb-2">{t.otpLabel}</label>
                <input type="text" id="otp" value={otp} onChange={(e) => setOtp(e.target.value)} required pattern="\d{6}" placeholder="xxxxxx" className="w-full bg-slate-700 border border-slate-600 rounded py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>
            </>
          )}

          {activeTab === 'digitalId' && (
            <div className="mb-6">
                <label htmlFor="digitalId" className="block text-slate-300 text-sm font-bold mb-2">{t.digitalIdLabel}</label>
                <input type="text" id="digitalId" value={digitalId} onChange={(e) => setDigitalId(e.target.value)} required placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" className="w-full bg-slate-700 border border-slate-600 rounded py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
          )}
          
          <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-full transition duration-300 transform hover:scale-105">
            {activeTab === 'register' ? t.generateIdButton : t.loginButton}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registration;