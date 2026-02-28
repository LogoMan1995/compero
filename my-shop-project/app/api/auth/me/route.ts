import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "me not implemented" }, { status: 501 });
}

