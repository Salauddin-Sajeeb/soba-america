import { signAuthToken } from "@/lib/auth";
import { db } from "@/lib/db";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, password, tier } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    // ✅ allow only these tiers from client
    const safeTier =
      tier === "premium" || tier === "standard" ? tier : "standard";

    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await db.user.create({
      data: {
        name: name ?? null,
        email,
        passwordHash,
        role: "MEMBER",
        tier: safeTier, // ✅ store tier
      },
    });

    const token = signAuthToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      tier: user.tier, // ✅ include tier in token (optional but good)
    });

    const res = NextResponse.json(
      {
        message: "User created",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          tier: user.tier, // ✅ return tier
        },
      },
      { status: 201 }
    );

    res.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return res;
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
