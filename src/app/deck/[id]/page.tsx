'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, BarChart3 } from 'lucide-react';
import { Deck, Card, markCardKnown, markCardLearning, getDeckProgress } from '@/db';
import CardViewer from '@/components/CardViewer';

interface SessionStats {
  knownCount: number;
  reviewAgainCount: number; // Unique cards marked for review
  totalReviewed: number;
}

interface CardReviewCount {
  [cardId: string]: number;
}

export default function StudyDeck() {
  const params = useParams();
  const router = useRouter();
  const deckId = params.id as string;

  const [deck, setDeck] = useState<Deck | null>(null);
  const [sessionQueue, setSessionQueue] = useState<Card[]>([]);
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionStats, setSessionStats] = useState<SessionStats>({
    knownCount: 0,
    reviewAgainCount: 0,
    totalReviewed: 0
  });
  const [cardReviewCounts, setCardReviewCounts] = useState<CardReviewCount>({});
  const [reviewedCardIds, setReviewedCardIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const loadDeck = async () => {
      try {
        const response = await fetch(`/decks/${deckId}.json`);
        if (response.ok) {
          const deckData = await response.json();
          setDeck(deckData);
          
          // Initialize session queue with all cards
          const initialQueue = [...deckData.cards];
          setSessionQueue(initialQueue);
          setCurrentCard(initialQueue[0] || null);
        } else {
          console.error('Deck not found');
          router.push('/');
        }
      } catch (error) {
        console.error('Failed to load deck:', error);
        router.push('/');
      } finally {
        setLoading(false);
      }
    };

    if (deckId) {
      loadDeck();
    }
  }, [deckId, router]);

  const handleMarkKnown = async () => {
    if (!currentCard || !deck) return;
    
    // Update progress in Dexie
    await markCardKnown(currentCard.id, deck.id);
    
    // Update session stats
    setSessionStats(prev => ({
      ...prev,
      knownCount: prev.knownCount + 1,
      totalReviewed: prev.totalReviewed + 1
    }));
    
    // Remove current card from queue and move to next
    proceedToNextCard();
  };

  const handleReviewAgain = async () => {
    if (!currentCard || !deck) return;
    
    console.log('Review Again - Current queue length:', sessionQueue.length);
    console.log('Review Again - Current card:', currentCard.id);
    
    // Update progress in Dexie
    await markCardLearning(currentCard.id, deck.id);
    
    // Track how many times this card has been reviewed
    setCardReviewCounts(prev => ({
      ...prev,
      [currentCard.id]: (prev[currentCard.id] || 0) + 1
    }));
    
    // Check if this is the first time marking this card for review
    const isFirstTimeReview = !reviewedCardIds.has(currentCard.id);
    if (isFirstTimeReview) {
      setReviewedCardIds(prev => new Set([...prev, currentCard.id]));
    }
    
    // Update session stats - only increment reviewAgainCount for unique cards
    setSessionStats(prev => ({
      ...prev,
      reviewAgainCount: isFirstTimeReview ? prev.reviewAgainCount + 1 : prev.reviewAgainCount,
      totalReviewed: prev.totalReviewed + 1
    }));
    
    // Remove current card from front and add to end of queue
    const remainingQueue = sessionQueue.slice(1);
    const newQueue = [...remainingQueue, currentCard];
    
    console.log('Review Again - New queue length:', newQueue.length);
    console.log('Review Again - Next card:', newQueue[0]?.id || 'None');
    console.log('Review Again - Card review count:', (cardReviewCounts[currentCard.id] || 0) + 1);
    console.log('Review Again - First time review:', isFirstTimeReview);
    
    setSessionQueue(newQueue);
    setCurrentCard(newQueue[0] || null);
    
    // Check if session is complete (this should only happen if it was the last card)
    if (newQueue.length === 0) {
      setSessionComplete(true);
    }
  };

  const proceedToNextCard = () => {
    // Remove current card from queue
    const newQueue = sessionQueue.slice(1);
    setSessionQueue(newQueue);
    setCurrentCard(newQueue[0] || null);
    
    // Check if session is complete
    if (newQueue.length === 0) {
      setSessionComplete(true);
    }
  };

  const restartSession = () => {
    if (!deck) return;
    
    // Reset session
    const initialQueue = [...deck.cards];
    setSessionQueue(initialQueue);
    setCurrentCard(initialQueue[0] || null);
    setSessionComplete(false);
    setSessionStats({
      knownCount: 0,
      reviewAgainCount: 0,
      totalReviewed: 0
    });
    setCardReviewCounts({});
    setReviewedCardIds(new Set());
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
      </div>
    );
  }

  if (!deck) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="glass rounded-2xl p-8 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Deck not found</h1>
          <Link href="/" className="text-blue-400 hover:text-blue-300 transition-colors">
            ← Back to Decks
          </Link>
        </div>
      </div>
    );
  }

  if (sessionComplete) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="glass-panel rounded-3xl p-12">
          <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-8 animate-pulse" />
               <h1 className="text-4xl font-semibold text-primary mb-6">
                 Session Complete! 🎉
               </h1>
               <p className="text-xl text-secondary mb-10">
                 You've completed your study session for <strong className="text-accent-primary">{deck?.title}</strong>
               </p>

          {/* Session Summary Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-center mb-4">
                <BarChart3 className="w-8 h-8 text-gray-300" />
              </div>
                   <div className="text-3xl font-semibold text-primary mb-2">{sessionStats.totalReviewed}</div>
                   <div className="text-secondary">Cards Reviewed</div>
            </div>
            
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
                   <div className="text-3xl font-semibold text-green-400 mb-2">{sessionStats.knownCount}</div>
                   <div className="text-secondary">Marked Known</div>
            </div>
            
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-8 h-8 rounded-full bg-yellow-400/30 flex items-center justify-center">
                  <span className="text-yellow-400 font-bold">🔄</span>
                </div>
              </div>
                   <div className="text-3xl font-semibold text-yellow-400 mb-2">{sessionStats.reviewAgainCount}</div>
                   <div className="text-secondary">Review Again</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={restartSession}
              className="glass-pill-cyan text-white px-8 py-4 rounded-full font-semibold text-lg"
            >
              Study Again
            </button>
            <Link
              href="/"
              className="glass-pill-cyan text-white px-8 py-4 rounded-full font-semibold text-lg"
            >
              Choose Another Deck
            </Link>
            <Link
              href="/progress"
              className="glass-pill-green text-white px-8 py-4 rounded-full font-semibold text-lg"
            >
              View Progress
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <Link
          href="/"
          className="flex items-center space-x-3 glass-pill-cyan px-6 py-3 rounded-full text-white"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Decks</span>
        </Link>
        
             <div className="text-center">
               <h1 className="text-3xl font-semibold text-primary mb-2">{deck.title}</h1>
               <p className="text-secondary text-lg">{deck.description}</p>
             </div>
        
        <div className="w-32"></div> {/* Spacer for alignment */}
      </div>

      {/* Card Viewer */}
      {currentCard && (
        <div>
          {/* Show review count if card has been reviewed multiple times */}
          {cardReviewCounts[currentCard.id] > 0 && (
            <div className="text-center mb-6">
              <div className="glass-pill-yellow px-4 py-2 inline-flex items-center space-x-2">
                <span className="text-yellow-400 text-sm">🔄</span>
                <span className="text-white text-sm">
                  Reviewed {cardReviewCounts[currentCard.id]} time{cardReviewCounts[currentCard.id] > 1 ? 's' : ''} this session
                </span>
              </div>
            </div>
          )}
          
          <CardViewer
            card={currentCard}
            currentIndex={deck.cards.length - sessionQueue.length}
            totalCards={deck.cards.length}
            onMarkKnown={handleMarkKnown}
            onReviewAgain={handleReviewAgain}
          />
        </div>
      )}

      {/* Session Progress Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel rounded-2xl p-4">
                 <div className="flex items-center justify-between text-primary">
                   <div className="flex items-center space-x-4">
                     <span className="text-sm font-semibold">Session Progress</span>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-sm">{sessionStats.knownCount}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-4 h-4 rounded-full bg-yellow-400/30 flex items-center justify-center">
                      <span className="text-yellow-400 text-xs">🔄</span>
                    </div>
                    <span className="text-sm">{sessionStats.reviewAgainCount}</span>
                  </div>
                </div>
              </div>
              <div className="text-sm font-semibold">
                {sessionStats.knownCount + reviewedCardIds.size} / {deck.cards.length} reviewed
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full glass rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ 
                    width: `${Math.min(((sessionStats.knownCount + reviewedCardIds.size) / deck.cards.length) * 100, 100)}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
