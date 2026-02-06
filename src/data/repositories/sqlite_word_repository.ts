// src/data/repositories/sqlite_word_repository.ts
import { WordRepository } from '../../domain/repositories/word_repository';
import { Word, LearningStatus } from '../../domain/entities/word';
import { getDbConnection } from '../db';

export const SQLiteWordRepository: WordRepository = {

    async addWord(term: string, definition: string): Promise<boolean> {
        const db = getDbConnection();
        const now = Date.now();
        try {
            // Insert new word with default status 'new'
            await db.runAsync(
                'INSERT INTO words (term, definition, status, step, next_review_date, created_at) VALUES (?, ?, ?, ?, ?, ?)',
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
            // Fetch all words ordered by newest first
            return await db.getAllAsync<Word>('SELECT * FROM words ORDER BY created_at DESC');
        } catch (error) {
            console.error('Error fetching words:', error);
            return [];
        }
    },

    async deleteWord(id: number): Promise<boolean> {
        const db = getDbConnection();
        try {
            await db.runAsync('DELETE FROM words WHERE id = ?', [id]);
            return true;
        } catch (error) {
            console.error('Error deleting word:', error);
            return false;
        }
    },

    async updateStatus(id: number, newStatus: LearningStatus): Promise<boolean> {
        const db = getDbConnection();
        try {
            // Used by the algorithm to change status (e.g. New -> Mastered)
            await db.runAsync('UPDATE words SET status = ? WHERE id = ?', [newStatus, id]);
            return true;
        } catch (error) {
            console.error('Error updating status:', error);
            return false;
        }
    },

    async updateWordContent(id: number, newTerm: string, newDefinition: string): Promise<boolean> {
        const db = getDbConnection();
        try {
            // Used by the user to fix typos or update meaning
            await db.runAsync(
                'UPDATE words SET term = ?, definition = ? WHERE id = ?',
                [newTerm, newDefinition, id]
            );
            return true;
        } catch (error) {
            console.error('Error updating word content:', error);
            return false;
        }
    }
};