import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "register not implemented" }, { status: 501 });
}

