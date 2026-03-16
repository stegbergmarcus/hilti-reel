import { NextRequest, NextResponse } from "next/server"
import { signToken, COOKIE_NAME } from "@/lib/auth"

export async function POST(request: NextRequest) {
  const { password } = await request.json()

  if (!password || password !== process.env.CLUB_PASSWORD) {
    return NextResponse.json({ error: "Fel lösenord" }, { status: 401 })
  }

  const token = await signToken({ role: "member" })

  const response = NextResponse.json({ success: true })
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: "/",
  })

  return response
}
