import { useState } from 'react';
import { motion } from 'framer-motion';
import lauraDesk from '../../../assets/laura-office-desk.png';
import { useGameStore } from '../../../stores/gameStore';
import { useDragStore } from '../../../stores/dragStore';
import { useChatStore } from '../../../stores/chatStore';
import { useEmailStore } from '../../../stores/emailStore';
import { useFileStore } from '../../../stores/fileStore';

export function Start() {
  const [showConfirm, setShowConfirm] = useState(false);
  const setShowGameStart = useGameStore((state) => state.setShowGameStart);
  const gameFinished = useGameStore((state) => state.gameFinished);
  const setGameFinished = useGameStore((state) => state.setGameFinished);
  const resetGameStore = useGameStore((state) => state.resetToInitialState);
  const resetDragStore = useDragStore((state) => state.resetToInitialState);
  const resetChatStore = useChatStore((state) => state.resetToInitialState);
  const resetEmailStore = useEmailStore((state) => state.resetToInitialState);
  const resetFileStore = useFileStore((state) => state.resetToInitialState);

  const handlePlay = () => {
    setShowGameStart(false);
    setGameFinished(false);
  };

  const handleRestart = () => {
    if (gameFinished) {
      setShowConfirm(true);
    } else {
      handlePlay();
    }
  };

  const handleConfirmRestart = () => {
    setShowConfirm(false);
    resetGameStore();
    resetDragStore();
    resetChatStore();
    resetEmailStore();
    resetFileStore();
    handlePlay();
  };

  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden">
      {gameFinished && (
        <motion.div
          className="fixed bg-white flex items-center justify-center z-50 w-screen h-screen pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 2, delay: 3, ease: 'easeInOut' }}
        >
          <p className="text-2xl font-semibold text-black">to be continued</p>
        </motion.div>
      )}

      {showConfirm && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white border border-gray-300 rounded-lg shadow-lg w-96">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-base font-semibold text-gray-900">Restart</h2>
            </div>

            <div className="p-4">
              <p className="text-sm text-gray-700">
                Are you sure you want to restart? All progress will be cleared.
              </p>
            </div>

            <div className="flex justify-end gap-2 p-4 border-t border-gray-200">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRestart}
                className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded hover:bg-gray-800 transition-colors"
              >
                Restart
              </button>
            </div>
          </div>
        </div>
      )}

      <img
        src={lauraDesk}
        alt="Laura's Office Desk"
        className="w-full h-full object-cover absolute inset-0"
      />

      <div className="absolute top-8 right-8 z-10 text-right">
        <h1 className="text-4xl font-bold text-black mb-2">laura.ai</h1>
        <p className="text-lg text-gray-700 mb-6">a digital mystery</p>
        <button
          onClick={handleRestart}
          className="px-6 py-2 bg-white text-black border border-black hover:bg-black hover:text-white transition-colors"
        >
          {gameFinished ? 'Restart' : 'Start'}
        </button>
      </div>
    </div>
  );
}
