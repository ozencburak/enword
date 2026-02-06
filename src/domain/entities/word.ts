// src/domain/entities/word.ts

export type LearningStatus = 'new' | 'learning' | 'review' | 'mastered';

export interface Word {
    id: number;
    term: string;           // The word to learn (e.g., Apple)
    definition: string;     // The meaning of the word (e.g., Elma)
    status: LearningStatus; // Current learning status
    step: number;           // Consecutive correct answers count
    next_review_date: number; // Stored as Unix Timestamp
    created_at: number;     // Creation timestamp

    // TODO: Add 'example_sentence' and 'image_url' in future updates
}