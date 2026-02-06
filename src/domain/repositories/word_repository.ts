// src/domain/repositories/word_repository.ts
import { Word, LearningStatus } from '../entities/word';

export interface WordRepository {
    // Adds a new word to the database
    addWord(term: string, definition: string): Promise<boolean>;
    // Retrieves all words sorted by creation date
    getWords(): Promise<Word[]>;
    // Deletes a word by its ID
    deleteWord(id: number): Promise<boolean>;
    // Updates the learning status (e.g., for Spaced Repetition Logic)
    updateStatus(id: number, newStatus: LearningStatus): Promise<boolean>;
    // Updates the content of the word (Correction by user)
    updateWordContent(id: number, newTerm: string, newDefinition: string): Promise<boolean>;
}