import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sql from "@/utilities/db";
import corsHeaders from "@/utilities/cors";

type user = {
  id: string;
  username: string;
  email: string;
  password: string | null;
  user_role: string;
  first_name: string;
  last_name: string;
  school_year: string;
  gender: string;
  bio: string;
};


// POST /api/users/signup
export async function POST(req: Request) {
  try {
    let body: any;
    try {
      const raw = await req.text();
      console.log("Signup raw body:", raw);
      body = raw ? JSON.parse(raw) : {};
    } catch (parseErr) {
      console.error("Signup parse error:", parseErr);
      return NextResponse.json(
        { message: "Invalid JSON in request body" },
        { status: 400, headers: corsHeaders }
      );
    }
    const { username, email, password } = body;

    if (!username || !email || !password) {
      return NextResponse.json(
        { message: "Username, email, and password are required" },
        { status: 400, headers: corsHeaders }
      );
    }

    // Check username availability
    const usernameRows = await sql<user[]>`
      SELECT id::text AS id
      FROM users
      WHERE username = ${username}
      LIMIT 1
    `;
    if (usernameRows.length > 0) {
      return NextResponse.json(
        { message: "Username is taken, make another one" },
        { status: 409, headers: corsHeaders  }
      );
    }

    // Check email availability
    const emailRows = await sql<user[]>`
      SELECT id::text AS id
      FROM users
      WHERE email = ${email}
      LIMIT 1
    `;
    if (emailRows.length > 0) {
      return NextResponse.json(
        { message: "Email already exists, make another one" },
        { status: 409, headers: corsHeaders  }
      );
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the new user; generate a UUID if the table does not supply one automatically
    const rows = await sql<user[]>`
  INSERT INTO users (
    username,
    email,
    password,
    first_name,
    last_name,
    school_year,
    gender,
    bio
  )
  VALUES (
    ${username},
    ${email},
    ${hashedPassword},
    '',
    '',
    '',
    '',
    ''
  )
  RETURNING
    username,
    email,
    password,
    role::text AS role,
    first_name,
    last_name,
    school_year,
    gender,
    bio
`;

    const newUser = rows[0];

    // build JWT using the actual id field
    const token = jwt.sign(
      { id: newUser.id, username: newUser.username },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "24h" }
    );

    return NextResponse.json({ message: "User created successfully", token }, { status: 201, headers: corsHeaders });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { message: "Server error during signup" },
      { status: 500, headers: corsHeaders}
    );
  }
}

// OPTIONS handler for CORS preflight
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200, headers: corsHeaders });
}