import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") ?? "1");
  const limit = Number(searchParams.get("limit") ?? "20");

  return NextResponse.json(
    {
      message: "products list not implemented",
      page,
      limit,
      items: [],
    },
    { status: 501 }
  );
}

