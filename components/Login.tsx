import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
  t: any;
}

const Logo = () => (
  <svg className="w-12 h-12 text-orange-400" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Emblem of India">
    <path d="M15.043 12.396l-1.436.83-2.115-1.222-2.115 1.222-1.436-.83-.861-3.235 3.551-2.051 1.436-.83 1.436.83 3.551 2.051-.861 3.235zm-5.265 0l1.222.707 1.222-.707.518 1.94-1.74-1.005-1.74 1.005.518-1.94zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-6.05-4.396l.861 3.235L12 16.79l5.188 3.051.861-3.235-3.551-2.051-1.436-.83-1.436.83-3.551 2.051z" />
  </svg>
);

const Login: React.FC<LoginProps> = ({ onLogin, t }) => {
  const [activeTab, setActiveTab] = useState('aadhaar');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="w-full max-w-md bg-gray-800/70 backdrop-blur-sm border border-gray-700 p-8 rounded-2xl shadow-lg">
      <div className="flex justify-center items-center gap-3 mb-4">
        <Logo />
        <div>
          <h1 className="text-xl font-bold text-gray-100">{t.appName}</h1>
          <p className="text-sm text-gray-400">{t.govtOfIndia}</p>
        </div>
      </div>
      <h2 className="text-2xl font-bold text-gray-100 mb-2 text-center">{t.loginTitle}</h2>
      <p className="text-gray-400 mb-6 text-center">{t.loginSubtitle}</p>

      <div className="mb-6">
        <div className="flex border-b border-gray-700">
          <button 
            onClick={() => setActiveTab('aadhaar')}
            className={`flex-1 py-2 font-semibold transition-colors ${activeTab === 'aadhaar' ? 'border-b-2 border-orange-500 text-orange-400' : 'text-gray-500 hover:text-gray-300'}`}
          >
            {t.tabAadhaar}
          </button>
          <button 
            onClick={() => setActiveTab('digitalId')}
            className={`flex-1 py-2 font-semibold transition-colors ${activeTab === 'digitalId' ? 'border-b-2 border-blue-500 text-blue-400' : 'text-gray-500 hover:text-gray-300'}`}
          >
            {t.tabDigitalId}
          </button>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        {activeTab === 'aadhaar' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="aadhaar" className="block text-sm font-medium text-gray-300">{t.aadhaarNumberLabel}</label>
              <input type="text" id="aadhaar" required pattern="\d{12}" placeholder="xxxx xxxx xxxx" className="mt-1 w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-300">{t.otpLabel}</label>
              <div className="flex gap-2">
                <input type="text" id="otp" required pattern="\d{6}" placeholder="xxxxxx" className="mt-1 w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-orange-500" />
                <button type="button" className="mt-1 bg-gray-600 text-gray-200 rounded-lg px-4 py-2 text-sm font-semibold hover:bg-gray-500">{t.sendOtpButton}</button>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'digitalId' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="digitalId" className="block text-sm font-medium text-gray-300">{t.digitalIdLabel}</label>
              <input type="text" id="digitalId" required placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" className="mt-1 w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full mt-6 bg-green-600 text-white rounded-lg px-6 py-3 font-bold uppercase tracking-wider shadow-md hover:bg-green-700 transform hover:scale-105 transition-all"
        >
          {t.loginButton}
        </button>
      </form>
    </div>
  );
};

export default Login;