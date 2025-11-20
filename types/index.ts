export interface Cause {
    id: string;
    title: string;
    description: string;
    imageSrc?: string;
    raised: number;
    goal: number;
    slug: string;
    category: string;
}

export interface Donation {
    id: string;
    amount: number;
    donorName: string;
    causeId: string;
    createdAt: Date;
}

export interface ContactSubmission {
    id: string;
    name: string;
    email: string;
    message: string;
    createdAt: Date;
}
