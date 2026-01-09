
import React, { useState } from 'react';
import { Question, CategoryColors } from '../types';

interface QuestionModalProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  playerName: string;
}

export const QuestionModal: React.FC<QuestionModalProps> = ({ question, onAnswer, playerName }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (option: string) => {
    if (showResult) return;
    setSelectedOption(option);
    setShowResult(true);
    
    // Auto-advance after delay
    setTimeout(() => {
      onAnswer(option === question.correctAnswer);
    }, 2500);
  };

  const getOptionStyle = (option: string) => {
    if (!showResult) {
      return "bg-slate-700 hover:bg-slate-600 border-slate-600";
    }
    if (option === question.correctAnswer) {
      return "bg-green-600 border-green-400 scale-105";
    }
    if (option === selectedOption && option !== question.correctAnswer) {
      return "bg-red-600 border-red-400 opacity-70";
    }
    return "bg-slate-800 border-slate-700 opacity-50";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-slate-900 border-4 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300" 
           style={{ borderColor: CategoryColors[question.category] }}>
        
        <div className="p-4 flex justify-between items-center" style={{ backgroundColor: CategoryColors[question.category] }}>
          <span className="font-bungee text-white">{question.category}</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold text-white">Turno de: {playerName}</span>
        </div>

        <div className="p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white leading-tight">
            {question.text}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleSelect(option)}
                disabled={showResult}
                className={`p-4 text-left rounded-xl border-2 transition-all duration-300 font-semibold text-white text-lg
                  ${getOptionStyle(option)}`}
              >
                <span className="inline-block w-8 h-8 rounded-full bg-white/10 text-center mr-3">
                  {String.fromCharCode(65 + i)}
                </span>
                {option}
              </button>
            ))}
          </div>

          {showResult && (
            <div className="mt-8 p-4 bg-slate-800 rounded-xl border border-slate-700 animate-in slide-in-from-bottom-4 duration-500">
              <p className="text-slate-300 italic">
                {selectedOption === question.correctAnswer 
                  ? "¡Correcto! " 
                  : `Incorrecto. La respuesta era: ${question.correctAnswer}. `}
                {question.explanation}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
