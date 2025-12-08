import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import Login from './components/Login';
import PlacesModal from './components/PlacesModal';
import EmergencyAlarm from './components/EmergencyAlarm';
import { translations, LanguageCode } from './utils/translations';
import { indianStates } from './utils/indian_states';

// Explicitly declare the tsParticles object on the window for TypeScript
declare global {
  interface Window {
    tsParticles: any;
  }
}

const SafetyTip: React.FC<{ icon: React.ReactNode, title: string, text: string }> = ({ icon, title, text }) => (
    <div className="flex items-start">
        <div className="flex-shrink-0 mr-4 text-gray-400">{icon}</div>
        <div>
            <h4 className="font-semibold text-gray-100">{title}</h4>
            <p className="text-sm text-gray-400">{text}</p>
        </div>
    </div>
);

const App: React.FC = () => {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isEmergency, setIsEmergency] = useState(false);
  const [isPlacesModalOpen, setIsPlacesModalOpen] = useState(false);
  const [selectedState, setSelectedState] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const t = translations[language];

  useEffect(() => {
    const initParticles = () => {
      // Check if the tsParticles library is loaded and available
      if (window.tsParticles) {
        window.tsParticles.load({
          id: "tsparticles",
          options: {
            background: {
              color: {
                value: "transparent",
              },
            },
            fpsLimit: 60,
            interactivity: {
              events: {
                onHover: {
                  enable: true,
                  mode: "repulse",
                },
              },
              modes: {
                repulse: {
                  distance: 100,
                  duration: 0.4,
                },
              },
            },
            particles: {
              color: {
                value: "#4A5568",
              },
              links: {
                color: "#4A5568",
                distance: 150,
                enable: true,
                opacity: 0.2,
                width: 1,
              },
              move: {
                direction: "none",
                enable: true,
                outModes: {
                  default: "bounce",
                },
                random: false,
                speed: 1,
                straight: false,
              },
              number: {
                density: {
                  enable: true,
                },
                value: 80,
              },
              opacity: {
                value: 0.2,
              },
              shape: {
                type: "circle",
              },
              size: {
                value: { min: 1, max: 5 },
              },
            },
            detectRetina: true,
          },
        });
      } else {
        // If not available, try again on the next animation frame
        requestAnimationFrame(initParticles);
      }
    };

    // Start checking for the library
    initParticles();
  }, []);

  // --- Start of Map Redirection Data ---
  const userLocation = { lat: 28.6139, lng: 77.2090 }; // India Gate (Simulated User Location)
  const policeLocation = { lat: 28.6272, lng: 77.2152 }; // Parliament Street Police Station
  const hospitalLocation = { lat: 28.6225, lng: 77.2030 }; // Ram Manohar Lohia Hospital

  const policeMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${policeLocation.lat},${policeLocation.lng}`;
  const hospitalMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${hospitalLocation.lat},${hospitalLocation.lng}`;
  // --- End of Map Redirection Data ---


  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  const handleEmergency = () => {
    setIsEmergency(true);
    setToastMessage(t.emergencyToast);
    setTimeout(() => setToastMessage(''), 5000); // Hide toast after 5 seconds
  };

  const handleSelectState = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const state = e.target.value;
    if (state) {
      setSelectedState(state);
      setIsPlacesModalOpen(true);
    }
    e.target.value = ""; // Reset dropdown after selection
  };

  const safetyTips = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
      title: t.tip1Title,
      text: t.tip1Text,
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      title: t.tip2Title,
      text: t.tip2Text,
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
      title: t.tip3Title,
      text: t.tip3Text,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTipIndex((prevIndex) => (prevIndex + 1) % safetyTips.length);
    }, 5000); // Change tip every 5 seconds
    return () => clearInterval(timer);
  }, [safetyTips.length]);
  
  const cardStyle = "bg-gray-800/70 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl shadow-lg";


  if (!isLoggedIn) {
    return (
      <div className="text-gray-200 font-sans antialiased min-h-screen flex flex-col">
          <div id="tsparticles" className="fixed top-0 left-0 w-full h-full z-[-1]" />
          <Header 
            language={language}
            setLanguage={setLanguage}
            t={t}
            isLoggedIn={false}
            onLogout={() => {}}
          />
          <main className="flex-grow flex items-center justify-center p-4">
             <Login onLogin={handleLogin} t={t} />
          </main>
          <Footer t={t} />
      </div>
    )
  }

  return (
    <div className="text-gray-200 font-sans antialiased min-h-screen flex flex-col">
       <div id="tsparticles" className="fixed top-0 left-0 w-full h-full z-[-1]" />
      <Header 
        language={language}
        setLanguage={setLanguage}
        t={t}
        isLoggedIn={true}
        onLogout={handleLogout}
      />
      <main className="flex-grow container mx-auto px-4 py-6">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-100">{t.welcomeTitle}</h1>
          <p className="text-gray-400 mt-1">{t.welcomeSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Main Cards */}
          <div className={`md:col-span-2 lg:col-span-3 ${cardStyle} flex flex-col sm:flex-row items-center justify-between gap-4`}>
              <div className="text-center sm:text-left">
                  <h2 className="text-xl font-bold text-red-500">{t.emergencyAlert}</h2>
                  <p className="text-gray-400 text-sm mt-1">{t.healthStatus}: <span className="font-semibold text-green-500">{t.healthNormal}</span></p>
              </div>
              <button 
                  onClick={handleEmergency}
                  className="bg-red-600 text-white rounded-full px-8 py-4 font-bold uppercase tracking-wider shadow-lg hover:bg-red-700 transform hover:scale-105 transition-all w-full sm:w-auto"
              >
                  {t.emergencyAlert}
              </button>
          </div>

          <div className={cardStyle}>
              <h3 className="font-bold text-lg mb-4 text-gray-100">{t.searchPlaces}</h3>
              <select 
                onChange={handleSelectState} 
                className="w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                defaultValue=""
              >
                <option value="" disabled>{t.searchPlaceholder}</option>
                {indianStates.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
          </div>

          <div className={cardStyle}>
              <h3 className="font-bold text-lg mb-4 text-gray-100">{t.healthMonitor}</h3>
              <p className="text-sm text-gray-400 mb-2">{t.healthMonitorSubtitle}</p>
              <div className="flex justify-between items-center border-t border-gray-700 pt-2 mt-2">
                  <span className="text-gray-400">{t.deviceStatus}</span>
                  <span className="font-semibold text-green-400">{t.deviceConnected}</span>
              </div>
              <div className="flex justify-between items-center border-t border-gray-700 pt-2 mt-2">
                  <span className="text-gray-400">{t.healthStatus}</span>
                  <span className="font-semibold text-green-400">{t.healthNormal}</span>
              </div>
          </div>
          
          <div className={cardStyle}>
              <h3 className="font-bold text-lg mb-4 text-gray-100">{t.shareLocation}</h3>
              <p className="text-sm text-gray-400 mb-2">{t.shareLocationSubtitle}</p>
              <div className="flex justify-between items-center border-t border-gray-700 pt-2 mt-2">
                  <span className="text-gray-400">{t.sharingStatus}</span>
                  <span className="font-semibold text-gray-500">{t.sharingInactive}</span>
              </div>
              <div className="flex justify-between items-center border-t border-gray-700 pt-2 mt-2">
                  <span className="text-gray-400">{t.contacts}</span>
                  <span className="font-semibold text-gray-200">0</span>
              </div>
          </div>

          <div className={cardStyle}>
            <h3 className="font-bold text-lg mb-4 text-gray-100">{t.findHelp}</h3>
            <p className="text-sm text-gray-400 mb-2">{t.findHelpSubtitle}</p>
            <div className="space-y-2 pt-2 mt-2 border-t border-gray-700">
              <a href={policeMapsUrl} target="_blank" rel="noopener noreferrer" className="block text-sm text-blue-400 hover:underline hover:font-semibold transition-all">
                {t.police}: 0.5km
              </a>
              <a href={hospitalMapsUrl} target="_blank" rel="noopener noreferrer" className="block text-sm text-green-400 hover:underline hover:font-semibold transition-all">
                {t.hospital}: 1.2km
              </a>
            </div>
          </div>
          
          <div className={cardStyle}>
              <h3 className="font-bold text-lg mb-4 text-gray-100">{t.safetyTips}</h3>
              <SafetyTip {...safetyTips[currentTipIndex]} />
          </div>

          <div className={`${cardStyle} flex flex-col justify-center items-center text-center`}>
              <h3 className="font-bold text-lg text-gray-100">{t.appName}</h3>
              <p className="text-sm text-gray-400">{t.poweredBy}</p>
          </div>
        </div>
      </main>
      <Footer t={t}/>
      <ChatAssistant language={language} t={t}/>
      {isPlacesModalOpen && <PlacesModal state={selectedState} onClose={() => setIsPlacesModalOpen(false)} t={t} />}
      {isEmergency && <EmergencyAlarm onStop={() => setIsEmergency(false)} t={t} />}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default App;