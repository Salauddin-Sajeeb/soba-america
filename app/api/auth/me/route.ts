import { verifyAuthToken } from "@/lib/auth";
import { db } from "@/lib/db";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;

  if (!token) {
    return NextResponse.json(
      { user: null, message: "Not authenticated" },
      { status: 401 }
    );
  }

  try {
    const payload = verifyAuthToken(token); // {id, email, name, role, ...maybe tier}
    if (!payload?.id) {
      return NextResponse.json(
        { user: null, message: "Invalid token payload" },
        { status: 401 }
      );
    }

    // ✅ IMPORTANT: get fresh user from DB (includes tier)
    const user = await db.user.findUnique({
      where: { id: payload.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        tier: true, // ✅ now premium/standard comes from DB
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { user: null, message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error("auth/me error:", error);
    return NextResponse.json(
      { user: null, message: "Invalid token" },
      { status: 401 }
    );
  }
}
