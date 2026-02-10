import { create } from 'zustand';

export interface GameState {
  sidebarLocked: string[];
  ndaSigned: boolean;
  badgeActivated: boolean;
}

interface GameStore extends GameState {
  // Actions
  lockSidebar: (item: string) => void;
  unlockSidebar: (item: string) => void;
  resetSidebarLocked: () => void;
  setNdaSigned: (signed: boolean) => void;
  setBadgeActivated: (activated: boolean) => void;
}

const initialState: GameState = {
  sidebarLocked: ['email'],
  ndaSigned: false,
  badgeActivated: false,
};

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,

  lockSidebar: (item) =>
    set((state) => ({
      sidebarLocked: [...state.sidebarLocked, item],
    })),

  unlockSidebar: (item) =>
    set((state) => ({
      sidebarLocked: state.sidebarLocked.filter((locked) => locked !== item),
    })),

  resetSidebarLocked: () =>
    set({
      sidebarLocked: [],
    }),

  setNdaSigned: (signed) =>
    set({
      ndaSigned: signed,
    }),

  setBadgeActivated: (activated) =>
    set({
      badgeActivated: activated,
    }),
}));
