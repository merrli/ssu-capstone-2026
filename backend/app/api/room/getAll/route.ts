import { NextResponse } from "next/server";
import sql from "@/utilities/db";

type RoomType = "single" | "double" | "suite";

type room = {
    id: string;
    roomnumber: string;
    building_id: number | null;
    room_type: RoomType;
}

export async function GET() {
    try {
        const rooms = await sql<room[]>`
        SELECT 
        id:: text as "id",
        roomnumber,
        building_id:: text as "building_id",
        room_type
        `
    } catch (error) {
        console.error("Error fetching room:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}