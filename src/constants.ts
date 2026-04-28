import { Track } from "./types";

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 2;
export const MIN_SPEED = 60;

export const DUMMY_TRACKS: Track[] = [
  {
    id: "1",
    title: "Deep Neon Beats",
    artist: "SynthRunner",
    coverUrl: "https://picsum.photos/seed/track1/400/400",
    duration: 184,
  },
  {
    id: "2",
    title: "Cyber Synth Wave",
    artist: "GlitchMaster",
    coverUrl: "https://picsum.photos/seed/track2/400/400",
    duration: 212,
  },
  {
    id: "3",
    title: "Retro Byte Runner",
    artist: "PixelKnight",
    coverUrl: "https://picsum.photos/seed/track3/400/400",
    duration: 156,
  },
];
