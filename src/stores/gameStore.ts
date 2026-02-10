import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface GameState {
  sidebarLocked: string[];
  ndaSigned: boolean;
  badgeActivated: boolean;
  controlSolved: boolean;
  showGameStart: boolean;
  loggedIn: boolean;
  gameFinished: boolean;
}

interface GameStore extends GameState {
  // Actions
  lockSidebar: (item: string) => void;
  unlockSidebar: (item: string) => void;
  resetSidebarLocked: () => void;
  setNdaSigned: (signed: boolean) => void;
  setBadgeActivated: (activated: boolean) => void;
  setControlSolved: (solved: boolean) => void;
  setShowGameStart: (show: boolean) => void;
  setLoggedIn: (loggedIn: boolean) => void;
  setGameFinished: (finished: boolean) => void;
  resetToInitialState: () => void;
}

const initialState: GameState = {
  sidebarLocked: ['email'],
  ndaSigned: false,
  badgeActivated: false,
  controlSolved: false,
  showGameStart: true,
  loggedIn: false,
  gameFinished: false,
};

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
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

  setControlSolved: (solved) =>
    set({
      controlSolved: solved,
    }),

  setShowGameStart: (show) =>
    set({
      showGameStart: show,
    }),

  setLoggedIn: (loggedIn) =>
    set({
      loggedIn,
    }),

  setGameFinished: (finished) =>
    set({
      gameFinished: finished,
    }),

  resetToInitialState: () =>
    set(initialState),
    }),
    {
      name: 'game-store',
    },
  ),
);
