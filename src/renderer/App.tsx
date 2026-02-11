import { useEffect } from 'react';
import './App.css';
import { Layout } from '../components/app/layout';
import { Start } from '../components/app/scene/Start';
import { useGameStore } from '../stores/gameStore';
import { playBackgroundMusic } from '../utils/soundService';

export default function App() {
  const showGameStart = useGameStore((state) => state.showGameStart);

  useEffect(() => {
    playBackgroundMusic();
  }, []);

  return showGameStart ? <Start /> : <Layout />;
}
