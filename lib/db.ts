// This is a mock database client to simulate data persistence
// In a real app, this would be PrismaClient or similar

import { Cause } from "@/types";

const MOCK_CAUSES: Cause[] = [
    {
        id: "1",
        title: "Transform the school and donate benches",
        description: "Change the life of hundreds of kids from the slums of Ulhasnagar by transforming their school. Jagruti Vidyalaya stands as a beacon of hope.",
        imageSrc: "/images/school.jpg", // Placeholder
        raised: 0,
        goal: 1000000,
        slug: "transform-school-donate-benches",
        category: "Education"
    },
    {
        id: "2",
        title: "Meet Pranay : From Broken Shoes to Bright Tomorrows",
        description: "Pranay is just 13 years old, but he carries the weight of a life far beyond his years. Help him build the life he's fighting so hard for.",
        imageSrc: "/images/pranay.jpg", // Placeholder
        raised: 15000,
        goal: 50000,
        slug: "meet-pranay",
        category: "Individual"
    },
    {
        id: "3",
        title: "Ranveer : a boy who plays his heart out!",
        description: "Ranveer is one of those rare kids overflowing with talent and grounded in humility. Help us make his dream come true.",
        imageSrc: "/images/ranveer.jpg", // Placeholder
        raised: 5000,
        goal: 25000,
        slug: "ranveer-dream",
        category: "Individual"
    }
];

export const db = {
    cause: {
        findMany: async () => MOCK_CAUSES,
        findUnique: async ({ where }: { where: { slug: string } }) => {
            return MOCK_CAUSES.find(c => c.slug === where.slug) || null;
        },
        create: async ({ data }: { data: Omit<Cause, "id"> }) => {
            const newCause = { ...data, id: Math.random().toString(36).substr(2, 9) };
            MOCK_CAUSES.push(newCause);
            return newCause;
        }
    }
};
