export type TrackSource = "file" | "youtube" | "http";

export interface Track {
   id: string;
   title: string;
   author?: string;
   duration: number; // ms
   source: TrackSource;
   uri: string;
   extra?: Record<string, any>;
}

export interface PlayerState {
   id: string;
   sessionId: string;
   channelId: string;
   position: number; // ms
   playing: boolean;
   volume: number;
   currentTrack: Track | null;
   queue: Track[];
}

export interface Stats {
   uptime: number; // ms
   memoryUsage: number; // bytes
   cpuUsage: number; // %
   players: number;
}