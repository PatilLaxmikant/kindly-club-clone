import { db } from "@/lib/db";
import { Cause } from "@/types";

export const CausesService = {
    getAllCauses: async (): Promise<Cause[]> => {
        return await db.cause.findMany();
    },

    getCauseBySlug: async (slug: string): Promise<Cause | null> => {
        return await db.cause.findUnique({ where: { slug } });
    },

    createCause: async (data: Omit<Cause, "id">): Promise<Cause> => {
        return await db.cause.create({ data });
    }
};
