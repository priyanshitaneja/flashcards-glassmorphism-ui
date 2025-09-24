import Dexie, { Table } from 'dexie';

export interface Progress {
  id: string;        // cardId
  deckId: string;
  status: "new" | "learning" | "known";
  lastReviewed: number;
  interval: number;
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  cards: Card[];
}

export interface Card {
  id: string;
  question: string;
  answer: string;
}

export class FlashPrepDB extends Dexie {
  progress!: Table<Progress>;

  constructor() {
    super('FlashPrepDB');
    this.version(1).stores({
      progress: 'id, deckId, status, lastReviewed, interval'
    });
  }
}

export const db = new FlashPrepDB();

// Helper functions
export const getCardProgress = async (cardId: string): Promise<Progress | undefined> => {
  return await db.progress.get(cardId);
};

export const updateCardProgress = async (progress: Progress): Promise<void> => {
  await db.progress.put(progress);
};

export const getDeckProgress = async (deckId: string): Promise<Progress[]> => {
  return await db.progress.where('deckId').equals(deckId).toArray();
};

export const markCardKnown = async (cardId: string, deckId: string): Promise<void> => {
  await db.progress.put({
    id: cardId,
    deckId,
    status: 'known',
    lastReviewed: Date.now(),
    interval: 1
  });
};

export const markCardLearning = async (cardId: string, deckId: string): Promise<void> => {
  await db.progress.put({
    id: cardId,
    deckId,
    status: 'learning',
    lastReviewed: Date.now(),
    interval: 1
  });
};

export const getAllProgress = async (): Promise<Progress[]> => {
  return await db.progress.toArray();
};
