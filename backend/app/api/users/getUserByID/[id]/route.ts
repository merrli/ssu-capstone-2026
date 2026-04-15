import { NextResponse } from "next/server";
import sql from "@/utilities/db";

type user = {
    id: string;
    username: string;
    email: string;
    password: string | null;
    role: string;
    first_name: string;
    last_name: string;
    school_year: string;
    gender: string;
    bio: string;
    room_id: number | null;
};

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try{
        const rows = await sql<user[]>
        `SELECT id,
        username,
        email,
        password,
        role,
        first_name,
        last_name,
        school_year,
        gender,
        bio,
        room_id
        FROM users
        WHERE id = ${params.id}`;
        
        if(rows.length === 0){
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        return NextResponse.json(rows[0]);
    }
    catch (error){
        console.error("Error fetching user:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}