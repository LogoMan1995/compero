import { NextResponse } from "next/server";

interface Params {
  params: {
    id: string;
  };
}

export async function GET(_request: Request, { params }: Params) {
  return NextResponse.json(
    {
      message: "product details not implemented",
      id: params.id,
    },
    { status: 501 }
  );
}

