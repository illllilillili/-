import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, BrainCircuit } from 'lucide-react';
import { getStudyMotivation } from '../services/geminiService';

interface FocusTimerProps {
  onSessionComplete: (minutes: number) => void;
}

const PRESET_TIMES = [5, 25, 50];

const FocusTimer: React.FC<FocusTimerProps> = ({ onSessionComplete }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [initialTime, setInitialTime] = useState(25 * 60);
  const [motivation, setMotivation] = useState<string | null>(null);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      handleComplete();
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleComplete = async () => {
    setIsActive(false);
    const minutes = Math.floor(initialTime / 60);
    onSessionComplete(minutes);
    
    // Get motivation message
    const msg = await getStudyMotivation(minutes);
    setMotivation(msg);
    
    // Play sound (optional, simple beep)
    // const audio = new Audio('/beep.mp3'); 
    // audio.play().catch(e => console.log(e));
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(initialTime);
    setMotivation(null);
  };

  const setPreset = (minutes: number) => {
    setIsActive(false);
    setInitialTime(minutes * 60);
    setTimeLeft(minutes * 60);
    setMotivation(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((initialTime - timeLeft) / initialTime) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] bg-white rounded-3xl shadow-sm border border-slate-100 p-8 animate-fade-in relative overflow-hidden">
      
      {/* Background Decorative */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-300 via-primary-500 to-primary-300" />
      
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">몰입 타이머</h2>
        <p className="text-slate-500">딱 정해진 시간만큼만 집중해봐요.</p>
      </div>

      {/* Timer Circle */}
      <div className="relative w-64 h-64 flex items-center justify-center mb-8">
        {/* SVG Circle Progress */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            className="stroke-slate-100"
            strokeWidth="8"
            fill="transparent"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            className="stroke-primary-500 transition-all duration-1000 ease-linear"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={2 * Math.PI * 120}
            strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute text-5xl font-bold text-slate-800 font-mono tracking-wider">
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-4 mb-8">
        <button
          onClick={toggleTimer}
          className={`w-16 h-16 rounded-full flex items-center justify-center text-white transition-all transform hover:scale-105 shadow-lg ${
            isActive ? 'bg-orange-500 hover:bg-orange-600 shadow-orange-500/30' : 'bg-primary-500 hover:bg-primary-600 shadow-primary-500/30'
          }`}
        >
          {isActive ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>
        <button
          onClick={resetTimer}
          className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200 transition-colors"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      {/* Presets */}
      <div className="flex space-x-2 mb-6">
        {PRESET_TIMES.map((min) => (
          <button
            key={min}
            onClick={() => setPreset(min)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              initialTime === min * 60
                ? 'bg-primary-100 text-primary-700'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
            }`}
          >
            {min}분
          </button>
        ))}
      </div>

      {/* Motivation Message Modal/Overlay */}
      {motivation && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-8 animate-fade-in text-center">
          <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-4">
            <BrainCircuit size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">집중 완료!</h3>
          <p className="text-slate-600 leading-relaxed max-w-sm mb-6">
            "{motivation}"
          </p>
          <button 
            onClick={() => setMotivation(null)}
            className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
          >
            확인
          </button>
        </div>
      )}
    </div>
  );
};

export default FocusTimer;
