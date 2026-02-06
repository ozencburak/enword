// src/domain/services/study_session_service.ts
import { WordRepository } from '../repositories/word_repository';
import { SrsAlgorithm } from './srs_algorithm';
import { Word } from '../entities/word';

export class StudySessionService {
    private wordRepo: WordRepository;

    constructor(repo: WordRepository) {
        this.wordRepo = repo;
    }

    // 1. Get words due for study today
    async getDueWords(): Promise<Word[]> {
        const allWords = await this.wordRepo.getWords();
        const now = Date.now();

        // Filtering Logic:
        // 1. Status is NOT 'mastered'
        // 2. Review time has arrived or passed (next_review_date <= now)
        // 3. Or Status is 'new' (We can set a limit, e.g., max 10 new words per day)

        const dueWords = allWords.filter(word => {
            if (word.status === 'mastered') return false;
            return word.next_review_date <= now;
        });

        // You can adjust the mix of "New" and "Review" here if desired.
        // Return all for now.
        return dueWords;
    }

    // 2. Process user response
    async processAnswer(word: Word, isRemembered: boolean): Promise<void> {
        // A. Run the algorithm
        const result = SrsAlgorithm.calculateNextReview(word.step, isRemembered);

        // B. Update the database
        // We might need to add a generic "updateAlgorithmData" method to the Repository
        // Using updateStatus for now, but date and step must also be updated.

        // NOTE: We will need to add a specific method to the Repository interface for this update.
        // Testing logic by logging to console for now.
        console.log(`Word: ${word.term}, Result: `, result);

        // TODO: updateProgress(id, step, nextReview, status) method will be added to Repository.
    }
}