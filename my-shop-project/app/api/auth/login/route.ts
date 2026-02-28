import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "login not implemented" }, { status: 501 });
}

