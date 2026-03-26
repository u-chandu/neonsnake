import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono overflow-hidden relative selection:bg-fuchsia-600 selection:text-black">
      <div className="static-bg" />
      <div className="scanline" />

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 border-b-4 border-fuchsia-600 pb-6 gap-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold uppercase glitch-text tracking-widest" data-text="SYS.SNAKE_PROTOCOL">
              SYS.SNAKE_PROTOCOL
            </h1>
            <p className="text-fuchsia-500 mt-2 text-2xl uppercase">Status: Online // Override: Active</p>
          </div>
          <div className="border-4 border-cyan-400 p-3 bg-black text-cyan-400 animate-pulse">
            <span className="uppercase text-2xl font-bold">AUDIO_NODE.ENGAGED</span>
          </div>
        </header>

        <main className="flex-1 flex flex-col lg:flex-row items-start justify-center gap-12 lg:gap-16">
          <section className="flex-1 flex justify-center w-full">
            <SnakeGame />
          </section>

          <section className="w-full max-w-md shrink-0">
            <MusicPlayer />
          </section>
        </main>

        <footer className="mt-12 text-center text-fuchsia-600 text-2xl uppercase border-t-4 border-cyan-500 pt-6">
          END_OF_LINE // TERMINAL_ID: 9X-ALPHA
        </footer>
      </div>
    </div>
  );
}
