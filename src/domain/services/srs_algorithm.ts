// src/domain/services/srs_algorithm.ts
import { Word, LearningStatus } from '../entities/word';

// Result packet returned by the algorithm
export interface SrsResult {
    nextReviewDate: number; // Unix Timestamp
    newStep: number;        // New level/step
    newStatus: LearningStatus;
}

// Constants: Delay intervals (in days)
// ReWord logic: 1 day, 3 days, 7 days, 14 days, 30 days...
const INTERVALS = [1, 3, 7, 14, 30, 90, 180];

export const SrsAlgorithm = {

    /**
     * Calculates the new status of the word based on user response.
     * @param currentStep - Current step of the word
     * @param isRemembered - Did the user say "I remembered"?
     */
    calculateNextReview(currentStep: number, isRemembered: boolean): SrsResult {
        const now = Date.now();
        const oneDayInMs = 24 * 60 * 60 * 1000;

        // SCENARIO 1: User Forgot
        if (!isRemembered) {
            return {
                newStep: 0, // Reset to start (or step back: Math.max(0, currentStep - 1))
                newStatus: 'learning', // Return to learning pool
                nextReviewDate: now, // Ask again IMMEDIATELY (or after 1 minute)
            };
        }

        // SCENARIO 2: User Remembered (Success)
        const newStep = currentStep + 1;

        // If all stages are done (e.g. known 7 times in a row) -> Mastered
        if (newStep >= INTERVALS.length) {
            return {
                newStep: newStep,
                newStatus: 'mastered',
                nextReviewDate: now + (365 * oneDayInMs), // 1 year later (or never ask again)
            };
        }

        // Get the next day count from the array
        const daysToAdd = INTERVALS[currentStep];

        return {
            newStep: newStep,
            newStatus: 'review',
            nextReviewDate: now + (daysToAdd * oneDayInMs),
        };
    }
};