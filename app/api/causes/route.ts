import { NextResponse } from "next/server";
import { CausesService } from "@/services/causes";

export async function GET() {
    try {
        const causes = await CausesService.getAllCauses();
        return NextResponse.json(causes);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch causes" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // Basic validation could go here
        const newCause = await CausesService.createCause(body);
        return NextResponse.json(newCause, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create cause" }, { status: 500 });
    }
}
