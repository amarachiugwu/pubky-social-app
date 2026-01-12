import { Peer, SyncStatus } from "@/types/peers.type";
import { Post } from "@/types/posts.type";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppStore {
  username: string;
  publicKeyId: string;
  posts: Post[];
  peers: Peer[];
  isOnline: boolean;
  syncStatus: SyncStatus;
  setUsername: (username: string) => void;
  setPublicKeyId: (id: string) => void;
  addPost: (post: Post) => void;
  setPosts: (posts: Post[]) => void;
  addPeer: (peer: Peer) => void;
  setOnlineStatus: (status: boolean) => void;
  setSyncStatus: (status: SyncStatus) => void;
}

const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      username: "",
      publicKeyId: "",
      posts: [],
      peers: [],
      isOnline: navigator.onLine,
      syncStatus: "idle",

      // Actions
      setUsername: (username) => set({ username }),
      setPublicKeyId: (id) => set({ publicKeyId: id }),

      addPost: (post) =>
        set((state) => ({
          // Keep only first 100 posts (memory management)
          posts: [post, ...state.posts].slice(0, 100),
        })),

      // Function to replace all posts, useful when loading from database
      setPosts: (posts) => set({ posts }),

      // Function to add or update a peer
      addPeer: (peer) =>
        set((state) => ({
          // Filter out peer with same ID (if exists)
          // Then add the new/updated peer
          peers: [...state.peers.filter((p) => p.id !== peer.id), peer],
        })),

      setOnlineStatus: (status) => set({ isOnline: status }),
      setSyncStatus: (status) => set({ syncStatus: status }),
    }),
    {
      name: "pubky-store",
      partialize: (state) => ({
        username: state.username,
        publicKeyId: state.publicKeyId,
      }),
    }
  )
);

export default useAppStore;
