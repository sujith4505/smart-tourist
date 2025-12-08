import React, { useEffect, useRef } from 'react';

interface EmergencyAlarmProps {
  onStop: () => void;
  t: any;
}

const EmergencyAlarm: React.FC<EmergencyAlarmProps> = ({ onStop, t }) => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);

  useEffect(() => {
    // Web Audio API for alarm sound
    audioCtxRef.current = new (window.AudioContext)();
    oscillatorRef.current = audioCtxRef.current.createOscillator();
    const gainNode = audioCtxRef.current.createGain();

    oscillatorRef.current.connect(gainNode);
    gainNode.connect(audioCtxRef.current.destination);

    oscillatorRef.current.type = 'square';
    oscillatorRef.current.frequency.setValueAtTime(800, audioCtxRef.current.currentTime);
    gainNode.gain.setValueAtTime(0.1, audioCtxRef.current.currentTime);
    
    oscillatorRef.current.start();

    // Cleanup on unmount
    return () => {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-red-600/90 z-50 flex flex-col items-center justify-center animate-pulse-bg">
      <style>{`
        @keyframes pulse-bg {
          0% { background-color: rgba(220, 38, 38, 0.9); }
          50% { background-color: rgba(153, 27, 27, 0.9); }
          100% { background-color: rgba(220, 38, 38, 0.9); }
        }
        .animate-pulse-bg {
          animation: pulse-bg 1s infinite;
        }
      `}</style>
      <div className="text-white text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-widest">{t.alarmTitle}</h1>
        <p className="mt-4 text-lg md:text-xl">{t.alarmSubtitle}</p>
      </div>
      <button
        onClick={onStop}
        className="mt-12 bg-white text-red-600 font-bold py-4 px-8 rounded-full shadow-2xl text-lg uppercase tracking-wider transform hover:scale-105 transition-transform"
      >
        {t.stopAlarmButton}
      </button>
    </div>
  );
};

export default EmergencyAlarm;
