import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  { id: 1, title: 'DATA_STREAM_01', artist: 'UNKNOWN_ENTITY', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'VOID_NOISE_02', artist: 'UNKNOWN_ENTITY', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'CORRUPT_SECTOR', artist: 'UNKNOWN_ENTITY', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full font-mono text-cyan-400 bg-black border-4 border-fuchsia-600 p-6 relative">
      <div className="absolute top-0 left-0 w-full h-full border-2 border-cyan-500 mix-blend-screen pointer-events-none transform -translate-x-2 -translate-y-2" />
      
      <audio ref={audioRef} src={currentTrack.url} onEnded={playNext} />
      
      <div className="border-b-4 border-fuchsia-600 pb-2 mb-6">
        <h2 className="text-3xl uppercase glitch-text" data-text="AUDIO_SUBSYSTEM">AUDIO_SUBSYSTEM</h2>
      </div>
      
      <div className="mb-8 space-y-2">
        <div className="text-fuchsia-500 text-2xl bg-fuchsia-900/30 p-2 border-l-4 border-fuchsia-500">
          FILE: {currentTrack.title}.wav
        </div>
        <div className="text-cyan-600 text-xl pl-2">
          SRC: {currentTrack.artist}
        </div>
        <div className="text-cyan-800 text-lg pl-2 animate-pulse">
          STATUS: {isPlaying ? 'STREAMING...' : 'IDLE'}
        </div>
      </div>
      
      <div className="flex gap-4 mb-8 justify-center">
        <button onClick={playPrev} className="border-2 border-cyan-400 px-4 py-2 text-xl hover:bg-cyan-400 hover:text-black transition-none uppercase">
          [ &lt;&lt; ]
        </button>
        <button onClick={togglePlay} className="border-2 border-fuchsia-600 px-8 py-2 text-2xl hover:bg-fuchsia-600 hover:text-black transition-none uppercase text-fuchsia-500 hover:text-black">
          {isPlaying ? '[ || ]' : '[ &gt; ]'}
        </button>
        <button onClick={playNext} className="border-2 border-cyan-400 px-4 py-2 text-xl hover:bg-cyan-400 hover:text-black transition-none uppercase">
          [ &gt;&gt; ]
        </button>
      </div>
      
      <div className="flex justify-between items-center border-t-4 border-cyan-900 pt-4">
        <button onClick={() => setIsMuted(!isMuted)} className="text-fuchsia-500 hover:bg-fuchsia-900 px-3 py-1 text-lg uppercase border border-fuchsia-900">
          {isMuted ? 'AUDIO: MUTED' : 'AUDIO: LIVE'}
        </button>
        <div className="text-cyan-600 text-xl">
          IDX: 0{currentTrackIndex + 1}
        </div>
      </div>
    </div>
  );
}
