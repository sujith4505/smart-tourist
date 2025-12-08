import React from 'react';
import { LanguageCode, languages } from '../utils/translations';

interface HeaderProps {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  t: any;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Logo = () => (
  <svg className="w-12 h-12 text-orange-400" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Emblem of India">
    <path d="M15.043 12.396l-1.436.83-2.115-1.222-2.115 1.222-1.436-.83-.861-3.235 3.551-2.051 1.436-.83 1.436.83 3.551 2.051-.861 3.235zm-5.265 0l1.222.707 1.222-.707.518 1.94-1.74-1.005-1.74 1.005.518-1.94zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-6.05-4.396l.861 3.235L12 16.79l5.188 3.051.861-3.235-3.551-2.051-1.436-.83-1.436.83-3.551 2.051z" />
  </svg>
);


const Header: React.FC<HeaderProps> = ({ language, setLanguage, t, isLoggedIn, onLogout }) => {
  return (
    <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-700">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <h1 className="text-lg font-bold text-gray-100">{t.appName}</h1>
            <p className="text-xs text-gray-400">{t.govtOfIndia}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-gray-700 border border-gray-600 text-gray-200 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 appearance-none"
              aria-label="Select language"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
          {isLoggedIn && (
            <button
              onClick={onLogout}
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-2 px-4 rounded-lg transition-colors"
            >
              {t.logoutButton}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;