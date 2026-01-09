
import React from 'react';
import { Category, CategoryColors, Player } from '../types';

interface BoardProps {
  players: Player[];
  currentPlayerIndex: number;
}

const BOARD_SIZE = 24;
const categoriesList = Object.values(Category);

export const Board: React.FC<BoardProps> = ({ players, currentPlayerIndex }) => {
  // Generate circular coordinates for the board tiles
  const getTileStyles = (index: number) => {
    const angle = (index / BOARD_SIZE) * 2 * Math.PI - Math.PI / 2;
    const radius = 40; // percentage
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);
    
    const category = categoriesList[index % categoriesList.length];
    const color = CategoryColors[category];

    return {
      left: `${x}%`,
      top: `${y}%`,
      backgroundColor: color,
      category
    };
  };

  return (
    <div className="relative w-full max-w-[600px] aspect-square mx-auto mb-8 bg-slate-800/50 rounded-full border-4 border-slate-700 shadow-2xl">
      {/* Center UI */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10">
        <div className="font-bungee text-2xl text-slate-400">TRIVIAL</div>
        <div className="text-slate-500 text-sm">AI MASTER</div>
      </div>

      {/* Tiles */}
      {Array.from({ length: BOARD_SIZE }).map((_, i) => {
        const styles = getTileStyles(i);
        return (
          <div
            key={i}
            className="absolute w-10 h-10 md:w-14 md:h-14 -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg flex items-center justify-center border-2 border-white/20"
            style={{ 
              left: styles.left, 
              top: styles.top, 
              backgroundColor: styles.backgroundColor 
            }}
          >
            <span className="text-[8px] md:text-[10px] text-white font-bold text-center leading-tight drop-shadow-md">
              {styles.category.split(' ')[0]}
            </span>
          </div>
        );
      })}

      {/* Player Tokens */}
      {players.map((player, idx) => {
        const styles = getTileStyles(player.position);
        const isActive = idx === currentPlayerIndex;
        
        // Offset multiple players on same tile
        const offset = (idx - (players.length - 1) / 2) * 12;

        return (
          <div
            key={player.id}
            className={`absolute w-8 h-8 md:w-10 md:h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 shadow-xl transition-all duration-500 z-20 flex items-center justify-center font-bold text-white
              ${isActive ? 'scale-125 ring-4 ring-white ring-offset-2 ring-offset-slate-900 animate-bounce' : 'scale-90 opacity-80'}`}
            style={{ 
              left: `calc(${styles.left} + ${offset}px)`, 
              top: styles.top, 
              backgroundColor: player.color,
              borderColor: 'white'
            }}
          >
            {player.name[0].toUpperCase()}
          </div>
        );
      })}
    </div>
  );
};
