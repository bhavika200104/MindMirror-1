export interface MoodEntry {
    date: string;
    mood: string;
    notes?: string;
}

export interface JournalEntry {
    id: number;
    date: string;
    content: string;
}

export interface Resource {
    title: string;
    link: string;
    description?: string;
}