import { NextResponse } from "next/server";
import sql from "@/utilities/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

type User = {
  id: string;
  username: string;
  email: string;
  password: string | null;
};

// CORS headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "https://roommeet-ten.vercel.app", // your frontend
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

// Handle POST login requests
export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json(
        { message: "Username and password are required" },
        { status: 400, headers: corsHeaders }
      );
    }

    const rows = await sql<User[]>`
      SELECT id::text AS id, username, password
      FROM users
      WHERE username = ${username}
      LIMIT 1
    `;

    if (rows.length === 0 || !rows[0].password) {
      return NextResponse.json(
        { message: "Invalid username or password" },
        { status: 401, headers: corsHeaders }
      );
    }

    const isValid = await bcrypt.compare(password, rows[0].password);
    if (!isValid) {
      return NextResponse.json(
        { message: "Invalid username or password" },
        { status: 401, headers: corsHeaders }
      );
    }

    const token = jwt.sign(
      { id: rows[0].id, username: rows[0].username },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "24h" }
    );

    return NextResponse.json({ token }, { status: 200, headers: corsHeaders });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { message: "Server error during login" },
      { status: 500, headers: corsHeaders }
    );
  }
}

// Handle CORS preflight requests
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200, headers: corsHeaders });
}
