import React, { useRef, useEffect, useState } from 'react';
import { LineAnimationArt } from '../../ui/LineAnimationArt';
import { LauraGenerativeArt } from '../../ui/StripeArtAnimation';
import { FlowerAnimationArt } from '../../ui/FlowerAnimationArt';
import { useGameStore } from '../../../stores/gameStore';

export function Control(): React.ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const { badgeActivated, ndaSigned } = useGameStore();
  const [dimensions, setDimensions] = useState({ width: 1280, height: 720 });
  const [params, setParams] = useState({
    scale: 0.75,
    count: 60,
    twist: 4,
    twirl: 0.15,
    noise: 0,
    frequency: 1,
    velocity: 0.5,
    ampX: 1,
    ampY: 1,
    lump: 0.3,
    aspectRatio: 1.8,
  });

  const randomize = () => {
    setParams((prev) => ({
      ...prev,
      scale: Math.random() * 1 + 0.5,
      twirl: Math.random() * 0.5,
      noise: 0,
      frequency: Math.random() * 2 + 0.5,
      ampY: Math.random() * 1.5 + 0.3,
      lump: Math.random() * 0.8,
      aspectRatio: Math.random() * 1.5 + 1.2,
    }));
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const updateDimensions = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        setDimensions({
          width: rect.width,
          height: rect.height,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    // eslint-disable-next-line
    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  // Auto-randomize every 10 seconds
  useEffect(() => {
    const interval = setInterval(randomize, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full relative bg-white">
      {/* Animation Container - Background */}
      <div ref={containerRef} className="absolute inset-0 overflow-hidden">
        <LineAnimationArt width={dimensions.width} height={dimensions.height} />
        <div className="absolute inset-0 z-1">
          <LauraGenerativeArt params={params} />
        </div>
      </div>

      {/* Header - Foreground */}
      <div className="relative z-10 p-6">
        <h1 className="w-fit text-sm font-medium text-gray-900 backdrop-blur-sm">
          Laura Monitor Center v1.0b
        </h1>
      </div>
      {/* Control Panel - Bottom Left */}
      {badgeActivated && (
        <div className="absolute bottom-0 left-0 z-20 border-r border-t border-black/60 p-6 font-mono text-md bg-white/50 pointer-events-auto">
          <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-2">
              <span className="text-black/60">♥</span>
              <span className="text-right">{Math.round(params.count)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-black/60">♣</span>
              <span className="text-right">{params.twist}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-black/60">♠</span>
              <span className="text-right">{params.velocity}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-black/60">♦</span>
              <span className="text-right">{params.ampX}</span>
            </div>
            {ndaSigned && (
              <div className="flex-grow">
                <input
                  type="text"
                  placeholder="enter T here"
                  className="w-full bg-white/70 border px-2 border-black text-black placeholder-black/40"
                />
              </div>
            )}
          </div>
        </div>
      )}
      {!badgeActivated && (
        <div className="text-xs absolute bottom-0 left-0 p-4 text-red-800/50">
          Access denied
        </div>
      )}
    </div>
  );
}
