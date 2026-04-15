import { NextResponse } from "next/server";
import sql from "@/utilities/db";
import corsHeaders from "@/utilities/cors";

type RemoveUserRequest = {
  userId?: string | number;
  roomId?: string | number;
};

type UserRow = {
  id: string;
  username: string;
  room_id: string | null;
};

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200, headers: corsHeaders });
}

async function removeUserFromRoom(request: Request) {
  try {
    let body: RemoveUserRequest;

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

    if (!userId) {
      return NextResponse.json(
        { message: "userId is required" },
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

    const existingUser = userRows[0];

    if (!existingUser.room_id) {
      return NextResponse.json(
        {
          message: "User is not currently assigned to any room.",
          data: existingUser,
        },
        { status: 200, headers: corsHeaders }
      );
    }

    if (roomId && existingUser.room_id !== roomId) {
      return NextResponse.json(
        {
          message: `User is assigned to room ${existingUser.room_id}, not room ${roomId}.`,
        },
        { status: 409, headers: corsHeaders }
      );
    }

    const updatedRows = await sql<UserRow[]>`
      UPDATE users
      SET room_id = NULL
      WHERE id = ${userId}
      RETURNING id::text AS "id", username, room_id::text AS "room_id"
    `;

    return NextResponse.json(
      {
        message: "User removed from room successfully",
        data: updatedRows[0],
      },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    console.error("Error removing user from room:", error);
    return NextResponse.json(
      { error: "Could not remove user from room" },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function POST(request: Request) {
  return removeUserFromRoom(request);
}

export async function DELETE(request: Request) {
  return removeUserFromRoom(request);
}
