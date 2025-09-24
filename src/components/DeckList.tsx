'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Play } from 'lucide-react';
import { Deck } from '@/db';

export default function DeckList() {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDecks = async () => {
      try {
        // Load all deck files from public/decks/
        const deckFiles = ['react', 'javascript', 'system-design'];
        const loadedDecks: Deck[] = [];

        for (const deckId of deckFiles) {
          try {
            const response = await fetch(`/decks/${deckId}.json`);
            if (response.ok) {
              const deck = await response.json();
              loadedDecks.push(deck);
            }
          } catch (error) {
            console.error(`Failed to load deck ${deckId}:`, error);
          }
        }

        setDecks(loadedDecks);
      } catch (error) {
        console.error('Failed to load decks:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDecks();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-semibold mb-6 text-white">
          Choose Your Study Deck
        </h1>
        <p className="text-xl max-w-2xl mx-auto text-gray-300">
          Select a flashcard deck to start your learning journey with our immersive study experience
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {decks.map((deck) => (
          <div
            key={deck.id}
            className="glass-panel p-8 animate-fade-in"
          >
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r  p-2 rounded-lg mr-4 group-hover:scale-105 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2 text-white">
                  {deck.title}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm glass-btn">
                    {deck.cards.length} cards
                  </span>
                </div>
              </div>
            </div>

            <p className="mb-8 leading-relaxed text-gray-300">
              {deck.description}
            </p>

            <Link
              href={`/deck/${deck.id}`}
              className="w-full glass-btn py-3 px-6 rounded-full font-medium transition-all duration-300 flex items-center justify-center space-x-3 group"
            >
              <Play className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              <span>Start Deck</span>
            </Link>
          </div>
        ))}
      </div>

      {decks.length === 0 && (
        <div className="text-center py-20">
          <div className="glass-panel rounded-2xl p-12 max-w-md mx-auto">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-primary mb-4">
              No decks found
            </h3>
            <p className="text-secondary">
              Add some deck JSON files to the /public/decks/ directory
            </p>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
