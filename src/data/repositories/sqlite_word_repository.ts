// src/data/repositories/sqlite_word_repository.ts
import { WordRepository } from '../../domain/repositories/word_repository';
import { Word } from '../../domain/entities/word';
import { getDbConnection } from '../db';

export const SQLiteWordRepository: WordRepository = {

    async addWord(term: string, definition: string): Promise<boolean> {
        const db = getDbConnection();
        const now = Date.now();

        try {
            // Parameterized query to prevent SQL Injection
            await db.runAsync(
                `INSERT INTO words (term, definition, status, step, next_review_date, created_at) 
         VALUES (?, ?, ?, ?, ?, ?)`,
                [term, definition, 'new', 0, now, now]
            );
            return true;
        } catch (error) {
            console.error('Error adding word:', error);
            return false;
        }
    },

    async getWords(): Promise<Word[]> {
        const db = getDbConnection();

        try {
            // getAllAsync returns an array of objects matching the generic type <Word>
            const allRows = await db.getAllAsync<Word>('SELECT * FROM words ORDER BY created_at DESC');
            return allRows;
        } catch (error) {
            console.error('Error fetching words:', error);
            return [];
        }
    }
};