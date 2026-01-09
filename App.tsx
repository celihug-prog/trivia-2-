
import React, { useState, useEffect, useCallback } from 'react';
import { Board } from './components/Board';
import { QuestionModal } from './components/QuestionModal';
import { Category, Player, GameState, Question, CategoryColors } from './types';
import { generateQuestion } from './services/geminiService';

const PLAYER_COLORS = ['#3b82f6', '#ec4899', '#eab308', '#22c55e', '#f97316', '#a855f7'];
const categoriesList = Object.values(Category);

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('setup');
  const [numPlayers, setNumPlayers] = useState(2);
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);

  const setupGame = () => {
    const initialPlayers: Player[] = Array.from({ length: numPlayers }).map((_, i) => ({
      id: i,
      name: `Jugador ${i + 1}`,
      color: PLAYER_COLORS[i % PLAYER_COLORS.length],
      position: 0,
      score: 0,
      collectedCategories: []
    }));
    setPlayers(initialPlayers);
    setGameState('playing');
  };

  const handleDiceRoll = () => {
    if (isRolling || currentQuestion || isLoadingQuestion) return;
    
    setIsRolling(true);
    let rolls = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      if (rolls > 10) {
        clearInterval(interval);
        const finalDice = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalDice);
        setIsRolling(false);
        movePlayer(finalDice);
      }
    }, 80);
  };

  const movePlayer = async (steps: number) => {
    const newPlayers = [...players];
    const player = { ...newPlayers[currentPlayerIndex] };
    const newPos = (player.position + steps) % 24;
    player.position = newPos;
    newPlayers[currentPlayerIndex] = player;
    setPlayers(newPlayers);

    // Trigger question generation based on new position
    const category = categoriesList[newPos % categoriesList.length];
    setIsLoadingQuestion(true);
    try {
      const question = await generateQuestion(category);
      setCurrentQuestion(question);
    } catch (error) {
      alert("Error al cargar la pregunta de la IA. Reintentando...");
    } finally {
      setIsLoadingQuestion(false);
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect && currentQuestion) {
      const newPlayers = [...players];
      const player = { ...newPlayers[currentPlayerIndex] };
      
      // Update score and categories
      player.score += 10;
      if (!player.collectedCategories.includes(currentQuestion.category)) {
        player.collectedCategories.push(currentQuestion.category);
      }
      
      newPlayers[currentPlayerIndex] = player;
      setPlayers(newPlayers);

      // Check win condition (all categories collected)
      if (player.collectedCategories.length === categoriesList.length) {
        setWinner(player);
        setGameState('winner');
      }
    }

    setCurrentQuestion(null);
    setCurrentPlayerIndex((prev) => (prev + 1) % players.length);
    setDiceValue(null);
  };

  if (gameState === 'setup') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-slate-800 p-8 rounded-3xl shadow-2xl border-4 border-slate-700 w-full max-w-md text-center">
          <h1 className="text-4xl font-bungee text-blue-400 mb-8">TRIVIAL AI</h1>
          <p className="text-slate-400 mb-6">Selecciona el número de jugadores</p>
          
          <div className="flex justify-center gap-4 mb-8">
            {[2, 3, 4, 5, 6].map(n => (
              <button
                key={n}
                onClick={() => setNumPlayers(n)}
                className={`w-12 h-12 rounded-xl font-bold transition-all duration-200 ${numPlayers === n ? 'bg-blue-500 scale-110 shadow-lg shadow-blue-500/50' : 'bg-slate-700 hover:bg-slate-600'}`}
              >
                {n}
              </button>
            ))}
          </div>

          <button 
            onClick={setupGame}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bungee py-4 rounded-2xl text-xl transition-all active:scale-95"
          >
            EMPEZAR JUEGO
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'winner' && winner) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950">
        <div className="text-center animate-bounce-in">
          <div className="text-8xl mb-4">🏆</div>
          <h1 className="text-6xl font-bungee text-yellow-400 mb-4">{winner.name} GANA!</h1>
          <p className="text-slate-400 text-xl mb-8">Has completado todas las categorías.</p>
          <button 
            onClick={() => setGameState('setup')}
            className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-blue-400 transition-colors"
          >
            Jugar de nuevo
          </button>
        </div>
      </div>
    );
  }

  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto flex flex-col items-center">
      {/* Header Info */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full animate-pulse" style={{ backgroundColor: currentPlayer.color }}></div>
          <h2 className="text-2xl font-bungee">Turno de: <span style={{ color: currentPlayer.color }}>{currentPlayer.name}</span></h2>
        </div>
        
        <div className="flex gap-2 flex-wrap justify-center">
          {players.map((p, idx) => (
            <div key={p.id} className={`p-2 rounded-xl border-2 transition-all ${idx === currentPlayerIndex ? 'bg-slate-800 border-white/40' : 'bg-slate-900/50 border-transparent opacity-60'}`}>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }}></div>
                <span className="text-sm font-bold">{p.name}</span>
                <span className="text-xs bg-slate-700 px-2 rounded-full">{p.score} pts</span>
              </div>
              <div className="flex gap-1 mt-1">
                {categoriesList.map(cat => (
                  <div key={cat} className={`w-2 h-2 rounded-full ${p.collectedCategories.includes(cat) ? '' : 'bg-slate-700'}`} 
                       style={{ backgroundColor: p.collectedCategories.includes(cat) ? CategoryColors[cat] : undefined }}></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Board */}
      <Board players={players} currentPlayerIndex={currentPlayerIndex} />

      {/* Controls */}
      <div className="mt-auto w-full max-w-md bg-slate-800/80 backdrop-blur border-t-4 border-slate-700 p-6 rounded-t-3xl fixed bottom-0 left-1/2 -translate-x-1/2 shadow-2xl z-40">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Categoría actual</span>
            <span className="text-lg font-bold" style={{ color: CategoryColors[categoriesList[currentPlayer.position % categoriesList.length]] }}>
              {categoriesList[currentPlayer.position % categoriesList.length]}
            </span>
          </div>

          <button
            onClick={handleDiceRoll}
            disabled={isRolling || !!currentQuestion || isLoadingQuestion}
            className={`relative w-24 h-24 rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-xl
              ${isRolling || !!currentQuestion || isLoadingQuestion ? 'bg-slate-700 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'}`}
          >
            {isLoadingQuestion ? (
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                <span className="text-[10px] mt-2 font-bold uppercase">Pensando...</span>
              </div>
            ) : (
              <div className="text-4xl font-bungee">
                {diceValue || '🎲'}
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Question Modal */}
      {currentQuestion && (
        <QuestionModal 
          question={currentQuestion} 
          playerName={currentPlayer.name} 
          onAnswer={handleAnswer} 
        />
      )}
    </div>
  );
};

export default App;
