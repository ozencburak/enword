// src/domain/repositories/word_repository.ts
import { Word } from '../entities/word';

// Contract: The UI will only communicate through these methods.
export interface WordRepository {
    addWord(term: string, definition: string): Promise<boolean>;
    getWords(): Promise<Word[]>;
}