import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const client = await clientPromise;
    const db = client.db("appointmentDB");

    const result = await db.collection("appointments").insertOne(body);

    console.log("Inserted:", result);

    return NextResponse.json({
      success: true,
      insertedId: result.insertedId,
    });

  } catch (error) {
    console.log("Error:", error);

    return NextResponse.json({
      success: false,
      message: error.message,
    });
  }
}