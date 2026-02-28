import { NextResponse } from "next/server";

interface Params {
  params: {
    id: string;
  };
}

export async function DELETE(_request: Request, { params }: Params) {
  return NextResponse.json(
    {
      message: "admin delete product not implemented",
      id: params.id,
    },
    { status: 501 }
  );
}

