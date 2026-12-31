import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connect } from "@/app/lib/dbConnect";

export async function GET() {
  try {
    const collection = await connect("feedbacks");
    const items = await collection.find({}).sort({ _id: -1 }).toArray();
    return NextResponse.json(items);
  } catch (err) {
    console.error("GET /api/feedback error:", err);
    return NextResponse.json(
      { message: "Failed to load feedbacks" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    const message = body?.message?.trim();

    if (!message) {
      return NextResponse.json(
        { message: "Please send a message" },
        { status: 400 }
      );
    }

    const collection = await connect("feedbacks");
    const doc = {
      message,
      date: new Date().toISOString(),
    };

    const result = await collection.insertOne(doc);
    revalidatePath("/feedback");

    return NextResponse.json(
      { insertedId: result.insertedId, ...doc },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/feedback error:", err);
    return NextResponse.json(
      { message: "Failed to create feedback" },
      { status: 500 }
    );
  }
}