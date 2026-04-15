import { NextResponse } from "next/server";
import sql from "@/utilities/db";
import corsHeaders from "@/utilities/cors";

type RoomUserRequest = {
  userId?: string | number;
  roomId?: string | number;
};

type UserRow = {
  id: string;
  username: string;
  room_id: string | null;
};

type RoomRow = {
  id: string;
  roomnumber: string;
};

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200, headers: corsHeaders });
}

export async function POST(request: Request) {
  try {
    let body: RoomUserRequest;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid JSON in request body" },
        { status: 400, headers: corsHeaders }
      );
    }

    const userId = body.userId?.toString().trim();
    const roomId = body.roomId?.toString().trim();

    if (!userId || !roomId) {
      return NextResponse.json(
        { message: "userId and roomId are required" },
        { status: 400, headers: corsHeaders }
      );
    }

    const userRows = await sql<UserRow[]>`
      SELECT id::text AS "id", username, room_id::text AS "room_id"
      FROM users
      WHERE id = ${userId}
      LIMIT 1
    `;

    if (userRows.length === 0) {
      return NextResponse.json(
        { message: `User with ID ${userId} not found.` },
        { status: 404, headers: corsHeaders }
      );
    }

    const roomRows = await sql<RoomRow[]>`
      SELECT id::text AS "id", roomnumber
      FROM rooms
      WHERE id = ${roomId}
      LIMIT 1
    `;

    if (roomRows.length === 0) {
      return NextResponse.json(
        { message: `Room with ID ${roomId} not found.` },
        { status: 404, headers: corsHeaders }
      );
    }

    const existingUser = userRows[0];

    if (existingUser.room_id === roomId) {
      return NextResponse.json(
        {
          message: "User is already assigned to this room.",
          data: existingUser,
        },
        { status: 200, headers: corsHeaders }
      );
    }

    const updatedRows = await sql<UserRow[]>`
      UPDATE users
      SET room_id = ${roomId}
      WHERE id = ${userId}
      RETURNING id::text AS "id", username, room_id::text AS "room_id"
    `;

    return NextResponse.json(
      {
        message: existingUser.room_id
          ? "User moved to room successfully"
          : "User added to room successfully",
        data: updatedRows[0],
      },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    console.error("Error adding user to room:", error);
    return NextResponse.json(
      { error: "Could not add user to room" },
      { status: 500, headers: corsHeaders }
    );
  }
}
