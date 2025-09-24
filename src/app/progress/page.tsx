'use client';

import { useState, useEffect } from 'react';
import { BarChart3, BookOpen, TrendingUp } from 'lucide-react';
import { getAllProgress, Deck, Progress } from '@/db';
import ProgressBar from '@/components/ProgressBar';

interface DeckProgressData {
  deck: Deck;
  known: number;
  learning: number;
  new: number;
  total: number;
}

export default function ProgressPage() {
  const [deckProgress, setDeckProgress] = useState<DeckProgressData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProgressData = async () => {
      try {
        // Load all decks
        const deckFiles = ['react', 'javascript', 'system-design'];
        const decks: Deck[] = [];

        for (const deckId of deckFiles) {
          try {
            const response = await fetch(`/decks/${deckId}.json`);
            if (response.ok) {
              const deck = await response.json();
              decks.push(deck);
            }
          } catch (error) {
            console.error(`Failed to load deck ${deckId}:`, error);
          }
        }

        // Get all progress data
        const allProgress = await getAllProgress();
        
        // Calculate progress for each deck
        const progressData: DeckProgressData[] = decks.map(deck => {
          const deckProgressItems = allProgress.filter(p => p.deckId === deck.id);
          
          const known = deckProgressItems.filter(p => p.status === 'known').length;
          const learning = deckProgressItems.filter(p => p.status === 'learning').length;
          const total = deck.cards.length;
          const newCards = total - known - learning;

          return {
            deck,
            known,
            learning,
            new: newCards,
            total
          };
        });

        setDeckProgress(progressData);
      } catch (error) {
        console.error('Failed to load progress data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProgressData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  const totalCards = deckProgress.reduce((sum, deck) => sum + deck.total, 0);
  const totalKnown = deckProgress.reduce((sum, deck) => sum + deck.known, 0);
  const totalLearning = deckProgress.reduce((sum, deck) => sum + deck.learning, 0);
  const totalNew = deckProgress.reduce((sum, deck) => sum + deck.new, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
            <h1 className="text-5xl font-semibold text-primary mb-6 flex items-center justify-center">
              <BarChart3 className="w-12 h-12 mr-4 text-accent-primary" />
              Your Progress
            </h1>
            <p className="text-xl text-secondary">
              Track your learning journey across all flashcard decks
            </p>
      </div>

      {/* Overall Stats */}
      <div className="glass-panel rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-3 text-accent-primary" />
              Overall Statistics
            </h2>
        
        <div className="grid md:grid-cols-4 gap-6 mb-6">
               <div className="text-center">
                 <div className="text-3xl font-semibold text-accent-primary mb-2">{totalCards}</div>
                 <div className="text-secondary">Total Cards</div>
               </div>
               <div className="text-center">
                 <div className="text-3xl font-semibold text-green-400 mb-2">{totalKnown}</div>
                 <div className="text-secondary">Known</div>
               </div>
               <div className="text-center">
                 <div className="text-3xl font-semibold text-pink-400 mb-2">{totalLearning}</div>
                 <div className="text-secondary">Learning</div>
               </div>
               <div className="text-center">
                 <div className="text-3xl font-semibold text-gray-400 mb-2">{totalNew}</div>
                 <div className="text-secondary">New</div>
               </div>
        </div>

        {totalCards > 0 && (
          <div className="w-full glass rounded-full h-3 overflow-hidden mb-2">
            <div className="h-full flex">
              <div
                className="progress-glow-cyan h-3 transition-all duration-500"
                style={{ width: `${(totalKnown / totalCards) * 100}%` }}
              ></div>
              <div
                className="bg-pink-400 h-3 transition-all duration-500"
                style={{ width: `${(totalLearning / totalCards) * 100}%` }}
              ></div>
              <div
                className="bg-gray-500 h-3 transition-all duration-500"
                style={{ width: `${(totalNew / totalCards) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
             <div className="flex justify-between text-sm text-secondary mt-2">
               <span>{Math.round((totalKnown / totalCards) * 100)}% mastered</span>
             </div>
      </div>

      {/* Individual Deck Progress */}
      <div className="space-y-6">
        {deckProgress.map((deckData) => (
          <div
            key={deckData.deck.id}
            className="glass-panel rounded-2xl p-6 hover:glass-card transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                   <div className="bg-accent-primary p-3 rounded-xl mr-4 shadow-lg">
                     <BookOpen className="w-6 h-6 text-white" />
                   </div>
                <div>
                     <h3 className="text-xl font-semibold text-primary">
                       {deckData.deck.title}
                     </h3>
                     <p className="text-secondary">{deckData.deck.description}</p>
                </div>
              </div>
              
                   <div className="text-right">
                     <div className="text-2xl font-semibold text-accent-primary">
                       {deckData.total > 0 ? Math.round((deckData.known / deckData.total) * 100) : 0}%
                     </div>
                     <div className="text-sm text-secondary">Mastered</div>
                   </div>
            </div>

                 <div className="grid md:grid-cols-4 gap-4 mb-4">
                   <div className="text-center">
                     <div className="text-lg font-semibold text-primary">{deckData.total}</div>
                     <div className="text-sm text-secondary">Total Cards</div>
                   </div>
                   <div className="text-center">
                     <div className="text-lg font-semibold text-green-400">{deckData.known}</div>
                     <div className="text-sm text-secondary">Known</div>
                   </div>
                   <div className="text-center">
                     <div className="text-lg font-semibold text-pink-400">{deckData.learning}</div>
                     <div className="text-sm text-secondary">Learning</div>
                   </div>
                   <div className="text-center">
                     <div className="text-lg font-semibold text-gray-400">{deckData.new}</div>
                     <div className="text-sm text-secondary">New</div>
                   </div>
                 </div>

            <div className="w-full glass rounded-full h-3 overflow-hidden mb-2">
              <div className="h-full flex">
                <div
                  className="progress-glow-cyan h-3 transition-all duration-500"
                  style={{ width: `${deckData.total > 0 ? (deckData.known / deckData.total) * 100 : 0}%` }}
                ></div>
                <div
                  className="bg-pink-400 h-3 transition-all duration-500"
                  style={{ width: `${deckData.total > 0 ? (deckData.learning / deckData.total) * 100 : 0}%` }}
                ></div>
                <div
                  className="bg-gray-500 h-3 transition-all duration-500"
                  style={{ width: `${deckData.total > 0 ? (deckData.new / deckData.total) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
                 <div className="flex justify-between text-sm text-secondary">
                   <div className="flex items-center space-x-4">
                     <div className="flex items-center">
                       <div className="w-3 h-3 bg-accent-primary rounded-full mr-1"></div>
                       <span>Known: {deckData.known}</span>
                     </div>
                     <div className="flex items-center">
                       <div className="w-3 h-3 bg-pink-400 rounded-full mr-1"></div>
                       <span>Learning: {deckData.learning}</span>
                     </div>
                     <div className="flex items-center">
                       <div className="w-3 h-3 bg-gray-500 rounded-full mr-1"></div>
                       <span>New: {deckData.new}</span>
                     </div>
                   </div>
                 </div>
          </div>
        ))}
      </div>

      {deckProgress.length === 0 && (
        <div className="text-center py-20">
          <div className="glass-panel rounded-2xl p-12 max-w-md mx-auto">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-6" />
             <h3 className="text-2xl font-semibold text-primary mb-4">
               No progress data yet
             </h3>
             <p className="text-secondary mb-6">
               Start studying some flashcard decks to see your progress here
             </p>
            <a
              href="/"
              className="glass-pill-cyan text-white px-6 py-3 rounded-full font-medium"
            >
              Start Studying
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
