import './App.css';
import { Layout } from '../components/app/layout';
import { Start } from '../components/app/scene/Start';
import { useGameStore } from '../stores/gameStore';

export default function App() {
  const showGameStart = useGameStore((state) => state.showGameStart);

  return showGameStart ? <Start /> : <Layout />;
}
