import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const { mfcn, surname } = (body ?? {}) as {
    mfcn?: unknown;
    surname?: unknown;
  };

  if (
    typeof mfcn !== "string" ||
    typeof surname !== "string" ||
    !/^MFCN-[A-Z0-9]{6,}$/.test(mfcn) ||
    surname.trim().length < 2
  ) {
    return NextResponse.json(
      { error: "Invalid search details." },
      { status: 400 },
    );
  }

  // TODO: replace with a lookup against your transfer database or provider API.
  //   const transfer = await db.transfer.findByMfcn(mfcn, surname);
  //   if (!transfer) return NextResponse.json({ error: "Not found." }, { status: 404 });
  //   return NextResponse.json(transfer);

  return NextResponse.json({ error: "Not found." }, { status: 404 });
}
