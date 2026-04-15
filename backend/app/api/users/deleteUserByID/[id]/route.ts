import {NextResponse} from "next/server";

import sql from "@/utilities/db";

type user = {
  id: string;
  username: string;
  email: string;
  password: string | null;
};

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try{
        const rows = await sql<user[]>
        `DELETE FROM users
        WHERE id = ${params.id}
        RETURNING id,
        username,
        password,
        email`;

        if(rows.length === 0){
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
    }catch (error){
        console.error("Error deleting user:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}