import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { connect } from "@/app/lib/dbConnect";

const isValidId = (id) => typeof id === "string" && ObjectId.isValid(id) && String(new ObjectId(id)) === id;

export async function GET(request, { params }) {
  const { id } = await params;
  if (!isValidId(id)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  const collection = await connect("feedbacks");
  const result = await collection.findOne({ _id: new ObjectId(id) });

  if (!result) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  return NextResponse.json(result);
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  if (!isValidId(id)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid or empty JSON body" }, { status: 400 });
  }

  const { message } = body ?? {};
  if (!message || typeof message !== "string") {
    return NextResponse.json({ message: "Please send a message" }, { status: 400 });
  }

  const collection = await connect("feedbacks");
  const result = await collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: { message } }
  );

  revalidatePath("/feedback");
  return NextResponse.json(result);
}