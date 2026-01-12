export interface Peer {
  id: string;
  name: string;
  status: "online" | "offline";
  lastSeen: Date;
}

export type SyncStatus = "idle" | "syncing" | "error";
