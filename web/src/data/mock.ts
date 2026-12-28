// Pretend data for the dashboard. Later the Groove API will send the real thing.

export type Track = {
  id: string;
  title: string;
  artist: string;
  art: string; // a CSS background, e.g. a gradient, until we have real cover images
  duration: string;
};

export type Playlist = { name: string; songs: number; art: string };
export type Stat = { label: string; value: string; change: string };

export const recentlyPlayed: Track[] = [
  { id: "1", title: "Midnight Boulevard", artist: "Neon Harbor", art: "conic-gradient(from 200deg, #ff6b4a, #f7b267, #8b5cf6, #ff6b4a)", duration: "3:41" },
  { id: "2", title: "Ocean Static", artist: "Pale Lights", art: "linear-gradient(160deg, #0ea5e9, #1e1b4b)", duration: "3:18" },
  { id: "3", title: "Golden Hour", artist: "Mira Sol", art: "radial-gradient(circle at 30% 30%, #fde68a, #f97316 50%, #7c2d12)", duration: "4:05" },
  { id: "4", title: "Forest Echoes", artist: "Kalle Nord", art: "linear-gradient(135deg, #10b981, #064e3b)", duration: "3:52" },
  { id: "5", title: "Velvet Skies", artist: "The Lanterns", art: "linear-gradient(200deg, #ec4899, #4c1d95)", duration: "4:20" },
];

export const playlists: Playlist[] = [
  { name: "Late Night Drive", songs: 24, art: "linear-gradient(135deg, #ff6b4a, #f7b267)" },
  { name: "Focus Flow", songs: 41, art: "linear-gradient(135deg, #8b5cf6, #3b82f6)" },
  { name: "Gym Mode", songs: 32, art: "linear-gradient(135deg, #10b981, #3b82f6)" },
  { name: "Sunday Chill", songs: 18, art: "linear-gradient(135deg, #ec4899, #8b5cf6)" },
];

export const stats: Stat[] = [
  { label: "Listening time", value: "14h 32m", change: "▲ 18% vs last week" },
  { label: "Songs played", value: "286", change: "▲ 42 more" },
  { label: "Liked songs", value: "127", change: "▲ 9 new" },
  { label: "Top genre", value: "Indie pop", change: "34% of plays" },
];

export const minutesPerDay = [
  { day: "Mon", minutes: 95 },
  { day: "Tue", minutes: 140 },
  { day: "Wed", minutes: 80 },
  { day: "Thu", minutes: 170 },
  { day: "Fri", minutes: 120 },
  { day: "Sat", minutes: 210 },
  { day: "Sun", minutes: 160 },
];
