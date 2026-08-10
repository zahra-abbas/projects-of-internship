import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// ======================
// GET - Read Students
// ======================
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("InternshipDB");

    const students = await db
      .collection("students")
      .find({})
      .toArray();

    return NextResponse.json(students);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch students" },
      { status: 500 }
    );
  }
}

// ======================
// POST - Create Student
// ======================
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db("InternshipDB");

    const result = await db.collection("students").insertOne({
      name: body.name,
      age: body.age,
      city: body.city,
    });

    return NextResponse.json({
      success: true,
      message: "Student Added Successfully",
      insertedId: result.insertedId,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to add student" },
      { status: 500 }
    );
  }
}

// ======================
// PUT - Update Student
// ======================
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db("InternshipDB");

    const result = await db.collection("students").updateOne(
      {
        _id: new ObjectId(body.id),
      },
      {
        $set: {
          name: body.name,
          age: body.age,
          city: body.city,
        },
      }
    );

    return NextResponse.json({
      success: true,
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to update student" },
      { status: 500 }
    );
  }
}

// ======================
// DELETE - Delete Student
// ======================
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db("InternshipDB");

    const result = await db.collection("students").deleteOne({
      _id: new ObjectId(body.id),
    });

    return NextResponse.json({
      success: true,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to delete student" },
      { status: 500 }
    );
  }
}