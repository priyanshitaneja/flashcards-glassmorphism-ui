'use client';

import { useState } from 'react';
import { Card } from '@/db';
import { RotateCcw, CheckCircle, RefreshCw } from 'lucide-react';

interface CardViewerProps {
  card: Card;
  currentIndex: number;
  totalCards: number;
  onMarkKnown: () => void;
  onReviewAgain: () => void;
}

export default function CardViewer({
  card,
  currentIndex,
  totalCards,
  onMarkKnown,
  onReviewAgain
}: CardViewerProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleMarkKnown = () => {
    onMarkKnown();
    setIsFlipped(false);
  };

  const handleReviewAgain = () => {
    onReviewAgain();
    setIsFlipped(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress indicator */}
      <div className="text-center mb-12">
        <p className="text-[#2C1810] dark:text-[#D9C4B0] mb-4 text-lg font-medium">
          Card {currentIndex + 1} of {totalCards}
        </p>
        <div className="w-full progress-track h-3 overflow-hidden rounded-full">
          <div
            className="progress-glow h-3 rounded-full transition-all duration-500"
            style={{ width: `${((currentIndex + 1) / totalCards) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Flashcard */}
      <div
        className="relative w-full h-96 cursor-pointer mb-12"
        onClick={handleFlip}
      >
        <div
          className={`absolute inset-0 w-full h-full transition-transform duration-700 preserve-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front of card (Question) */}
          <div className="absolute inset-0 w-full h-full backface-hidden">
            <div className="glass-panel p-10 h-full flex flex-col justify-center items-center">
              <div className="text-center">
                <p className="text-accent-blue text-sm mb-6">
                  Question
                </p>
                <p className="text-2xl md:text-3xl text-[#ececec] font-semibold leading-relaxed">
                  {card.question}
                </p>
              </div>
              <div className="mt-12 text-[#4A3426] dark:text-gray-300">
                <RotateCcw className="w-8 h-8 mx-auto animate-pulse" />
                <p className="text-sm mt-3">Tap to flip</p>
              </div>
            </div>
          </div>

          {/* Back of card (Answer) */}
          <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
            <div className="glass-panel p-10 h-full flex flex-col justify-center items-center border border-green-400/20">
              <div className="text-center">
                <p className="text-accent-blue text-sm mb-6">
                  Answer
                </p>
                <p className="text-xl md:text-2xl text-[#ececec] font-semibold leading-relaxed">
                  {card.answer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons - only show when flipped */}
      {isFlipped && (
        <div className="flex justify-center space-x-6">
          <button
            onClick={handleReviewAgain}
            className="flex items-center space-x-3 glass-btn-yellow px-8 py-4 font-semibold text-lg"
          >
            <RefreshCw className="w-6 h-6" />
            <span>Review Again</span>
          </button>
          <button
            onClick={handleMarkKnown}
            className="flex items-center space-x-3 glass-btn-green px-8 py-4 font-semibold text-lg"
          >
            <CheckCircle className="w-6 h-6" />
            <span>Mark Known</span>
          </button>
        </div>
      )}

      {!isFlipped && (
        <div className="text-center">
          <p className="text-[#4A3426] dark:text-gray-300 text-lg font-medium">
            Tap the card to reveal the answer, then mark your progress
          </p>
        </div>
      )}
    </div>
  );
}
