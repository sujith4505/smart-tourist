import React from 'react';
import { placesData } from '../utils/places_data';

interface PlacesModalProps {
  state: string;
  onClose: () => void;
  t: any;
}

const InfoSection: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-100 border-b-2 border-blue-800 pb-2 mb-3">{title}</h3>
    <ul className="space-y-2 text-gray-300">
      {items.map((item, index) => <li key={index} className="flex items-start"><span className="mr-2 mt-1 text-blue-400">▸</span>{item}</li>)}
    </ul>
  </div>
);


const PlacesModal: React.FC<PlacesModalProps> = ({ state, onClose, t }) => {
  const data = placesData[state] || {
    touristPlaces: ['N/A'],
    hotels: ['N/A'],
    policeStations: ['N/A'],
    hospitals: ['N/A'],
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <header className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold text-gray-100">{t.placesModalTitle.replace('{state}', state)}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-200 text-2xl font-bold">&times;</button>
        </header>
        <main className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoSection title={t.touristPlaces} items={data.touristPlaces} />
          <InfoSection title={t.hotels} items={data.hotels} />
          <InfoSection title={t.policeStations} items={data.policeStations} />
          <InfoSection title={t.hospitals} items={data.hospitals} />
        </main>
        <footer className="p-4 border-t border-gray-700 text-right">
            <button
                onClick={onClose}
                className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
            >
                {t.closeButton}
            </button>
        </footer>
      </div>
    </div>
  );
};

export default PlacesModal;