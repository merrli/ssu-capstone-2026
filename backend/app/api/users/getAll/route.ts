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
}

export async function GET() {
    try {
        const users = await sql<user[]>`
        SELECT 
        id::text AS "id",
        username AS "username",
        email AS "email",
        password AS "password",
        role AS "role",
        first_name AS "first_name",
        last_name AS "last_name",
        school_year AS "school_year",
        gender AS "gender",
        bio AS "bio",
        room_id::text AS "room_id"
        FROM users`; // need FROM clause

        return NextResponse.json(users, { status: 200 });
    } catch (error) {
        console.error("Error fetching users:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}