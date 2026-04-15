import { NextResponse } from "next/server";
import sql from "@/utilities/db";

type RoomType = "single" | "double" | "suite";

type room = {
    id: string;
    roomnumber: string;
    building_id: number | null;
    room_type: RoomType;
}

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try{
        const rows = await sql<room[]>
        `SELECT id,
        roomnumber,
        building_id,
        room_type
        FROM rooms
        WHERE id = ${params.id}`;
        
        if(rows.length === 0){
            return NextResponse.json({ error: "Room not found" }, { status: 404 });
        }
        return NextResponse.json(rows[0]);
    }
    catch (error){
        console.error("Error fetching room:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}