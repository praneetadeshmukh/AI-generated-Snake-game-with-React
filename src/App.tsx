import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-glow flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden relative font-mono">
      {/* CRT EFFECT OVERLAYS */}
      <div className="crt-overlay" />
      <div className="scanline" />
      
      {/* GLITCH BACKGROUND NOISE */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-screen overflow-hidden">
        <div className="w-[200%] h-[200%] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] animate-[noise_0.2s_infinite]" />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="z-10 flex flex-col items-center gap-12 max-w-7xl w-full"
      >
        <header className="text-center relative">
          <motion.div
            animate={{ x: [-1, 1, -1, 0], y: [1, -1, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2, repeatType: "mirror" }}
          >
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase relative">
              <span className="absolute top-0 left-0 text-magenta-glow opacity-70 animate-[glitch_0.1s_infinite_alt]">NEURAL_COLOSSUS</span>
              <span className="relative">NEURAL_COLOSSUS</span>
              <span className="absolute top-0 right-0 text-white opacity-40 animate-[glitch_0.15s_infinite]">NEURAL_COLOSSUS</span>
            </h1>
          </motion.div>
          <div className="mt-2 text-magenta-glow flex items-center justify-center gap-4 text-xs tracking-[0.5em] uppercase">
            <span>[ SYSTEM_STATUS: UNSTABLE ]</span>
            <span className="w-2 h-2 bg-magenta-glow animate-pulse rounded-full" />
            <span>[ KERNEL_LOAD: 98% ]</span>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-[300px,1fr,300px] gap-8 items-start w-full">
          {/* Left Panel: Metrics */}
          <div className="hidden lg:flex flex-col gap-4 border-l border-cyan-glow/30 p-4 bg-cyan-glow/5 backdrop-blur-sm">
            <h4 className="text-xs text-magenta-glow border-b border-magenta-glow/50 pb-1 mb-2 font-bold uppercase tracking-widest">DIAGNOSTICS_READOUT</h4>
            <div className="space-y-4">
              {[
                { label: "SYNC_FREQ", val: "44.1kHz" },
                { label: "LATENCY", val: "0.003ms" },
                { label: "BUFFER_FLOW", val: "OVERFLOW_IDLE" },
                { label: "ENCRYPTION", val: "RSA_SHA256_ACTIVE" }
              ].map(item => (
                <div key={item.label} className="group">
                  <div className="text-[10px] opacity-50 group-hover:opacity-100 transition-opacity">{item.label}</div>
                  <div className="text-sm font-bold text-white group-hover:text-cyan-glow">{item.val}</div>
                  <div className="h-1 w-full bg-cyan-glow/10 mt-1 overflow-hidden">
                    <motion.div animate={{ x: ["-100%", "100%"] }} transition={{ repeat: Infinity, duration: 2 }} className="h-full w-1/3 bg-cyan-glow" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="relative group p-1 bg-gradient-to-tr from-cyan-glow via-magenta-glow to-cyan-glow animate-pulse">
              <div className="bg-black">
                <SnakeGame />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-start gap-8">
            <MusicPlayer />
            
            {/* Control Tips - Machine Style */}
            <div className="bg-magenta-glow/5 border border-magenta-glow/30 p-4 w-full backdrop-blur-md">
              <h4 className="text-xs font-bold text-magenta-glow uppercase tracking-widest mb-3 border-b border-magenta-glow/30 pb-2 flex items-center justify-between">
                OP_PROTOCOL
                <span className="animate-ping bg-magenta-glow w-1 h-1 rounded-full" />
              </h4>
              <ul className="space-y-2 text-[11px] uppercase">
                <li className="flex justify-between">
                  <span className="opacity-50">MANIPULATE_VECTOR</span>
                  <span className="text-white cursor-pointer hover:text-magenta-glow">[ARROWS]</span>
                </li>
                <li className="flex justify-between">
                  <span className="opacity-50">INTERRUPT_PROC</span>
                  <span className="text-white cursor-pointer hover:text-magenta-glow">[CLICK_PAUSE]</span>
                </li>
                <li className="flex justify-between">
                  <span className="opacity-50">SIGNAL_STREAM</span>
                  <span className="text-cyan-glow">ACTIVE_INBOUND</span>
                </li>
              </ul>
            </div>
          </div>
        </main>

        <footer className="mt-8 text-white/30 text-[10px] uppercase tracking-[1em] flex flex-col items-center gap-4">
          <div className="flex gap-8 border-y border-white/10 py-2 px-8">
            <span className="hover:text-cyan-glow cursor-help transition-all hover:scale-105">HOST_AIS_01</span>
            <span className="text-magenta-glow">||</span>
            <span className="hover:text-magenta-glow cursor-help transition-all hover:scale-105">BIT_RATIO_LOSSLESS</span>
            <span className="text-magenta-glow">||</span>
            <span className="hover:text-cyan-glow cursor-help transition-all hover:scale-105">VOXEL_RENDERER_v4</span>
          </div>
          <p className="opacity-40 animate-pulse">TERMINAL ACCESS: GRANTED_ALL_X64</p>
        </footer>
      </motion.div>
    </div>
  );
}
