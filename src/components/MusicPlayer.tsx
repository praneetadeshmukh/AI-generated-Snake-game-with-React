import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { DUMMY_TRACKS } from '../constants';
import { Play, Zap, StepBack, StepForward, Activity, Hexagon } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= currentTrack.duration) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }
    return () => { if (progressIntervalRef.current) clearInterval(progressIntervalRef.current); };
  }, [isPlaying, currentTrack]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md bg-black border-2 border-magenta-glow/30 p-6 relative overflow-hidden">
      {/* BACKGROUND SCANNERS */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-cyan-glow animate-[scanline_2s_linear_infinite]" />
      </div>

      <div className="flex flex-col gap-6 relative z-10">
        <div className="flex gap-6 items-start">
          <div className="relative group">
            <motion.div
              animate={isPlaying ? { 
                boxShadow: ["0 0 20px #ff00ff", "0 0 40px #00ffff", "0 0 20px #ff00ff"],
                scale: [1, 1.05, 1]
              } : {}}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-24 h-24 border-2 border-magenta-glow overflow-hidden relative"
            >
              <img 
                src={currentTrack.coverUrl} 
                alt={currentTrack.title}
                className={`w-full h-full object-cover grayscale brightness-125 contrast-150 transition-all duration-300 ${isPlaying ? 'scale-110 saturate-200' : 'scale-100 opacity-50'}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-magenta-glow/20 mix-blend-overlay" />
            </motion.div>
            <div className="absolute -bottom-2 -right-2 bg-magenta-glow text-black text-[10px] px-1 font-bold">LIVE</div>
          </div>

          <div className="flex flex-col justify-start overflow-hidden flex-1">
            <div className="text-[10px] text-cyan-glow opacity-50 mb-1 tracking-widest uppercase">AUDIO_PATH::0x{currentTrack.id.padStart(2, '0')}</div>
            <motion.h3 
              key={currentTrack.title}
              animate={{ x: isPlaying ? [0, -2, 2, 0] : 0 }}
              transition={{ repeat: Infinity, duration: 0.1 }}
              className="text-2xl font-black text-white italic tracking-tighter truncate uppercase"
            >
              {currentTrack.title}
            </motion.h3>
            <p className="text-magenta-glow font-bold text-xs uppercase tracking-[0.3em] mt-1 italic animate-pulse">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <div className="relative h-2 w-full bg-cyan-glow/10 border border-cyan-glow/30 overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-cyan-glow shadow-[0_0_15px_#00ffff]"
              style={{ width: `${(progress / currentTrack.duration) * 100}%` }}
            />
            {/* GLITCH BAR OVERLAY */}
            <motion.div
              animate={{ left: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute top-0 h-full w-20 bg-white/30 blur-sm"
            />
          </div>
          <div className="flex justify-between text-[10px] font-bold text-cyan-glow/50 uppercase tracking-widest">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(currentTrack.duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-magenta-glow/20 pt-4">
          <button className="text-cyan-glow/40 hover:text-cyan-glow transition-all glitch-hover">
            <Activity size={18} />
          </button>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="text-white hover:text-magenta-glow transition-all active:translate-x-[-2px] glitch-hover"
            >
              <StepBack size={20} fill="currentColor" />
            </button>
            
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 bg-white text-black border-4 border-black hover:bg-magenta-glow hover:scale-105 active:scale-95 transition-all flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              {isPlaying ? <Zap size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
            </button>

            <button 
              onClick={handleNext}
              className="text-white hover:text-magenta-glow transition-all active:translate-x-[2px] glitch-hover"
            >
              <StepForward size={20} fill="currentColor" />
            </button>
          </div>

          <button className="text-cyan-glow/40 hover:text-cyan-glow transition-all glitch-hover">
            <Hexagon size={18} />
          </button>
        </div>

        {/* Visualizer bars: Jagged/Aggressive */}
        <div className="flex items-end justify-center gap-[2px] h-12 opacity-80 border-b border-cyan-glow/20 pb-1">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isPlaying ? [4, Math.random() * 40 + 4, 4] : 4,
                backgroundColor: isPlaying ? ["#00ffff", "#ff00ff", "#00ffff"] : "#00ffff"
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 0.1 + Math.random() * 0.3,
                ease: "linear"
              }}
              className="w-full h-1"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
