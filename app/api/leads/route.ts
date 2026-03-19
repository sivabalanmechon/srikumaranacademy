import { NextResponse } from 'next/server';
import { connectMongoDB } from '../../../lib/mongodb';
import Lead from '../../../models/Lead';

export async function POST(request: Request) {
  try {
    // 1. Get the data from the frontend
    const { name, phone, exam, email } = await request.json();
    
    // 2. Connect to the database
    await connectMongoDB();

    // 3. Create and save the new lead
    await Lead.create({ name, phone, exam, email });

    // 4. Send success response back to the frontend
    return NextResponse.json(
      { message: "Lead captured successfully!" },
      { status: 201 }
    );

  } catch (error) {
    console.error("Failed to save lead:", error);
    return NextResponse.json(
      { message: "Failed to capture lead" },
      { status: 500 }
    );
  }
}