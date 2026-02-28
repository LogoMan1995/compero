import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "admin add product not implemented" }, { status: 501 });
}

