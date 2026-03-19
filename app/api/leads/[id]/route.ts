import { NextResponse } from 'next/server';
import { connectMongoDB } from '../../../../lib/mongodb';
import Lead from '../../../../models/Lead';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // 1. Wrap in Promise
) {
  try {
    // 2. Await the params to safely get the ID
    const { id } = await params;
    
    // 3. Extract the new status from the request body
    const body = await request.json();
    const { status } = body;
    
    // 4. Connect to database and update
    await connectMongoDB();
    await Lead.findByIdAndUpdate(id, { status }); // Use the awaited 'id' here

    return NextResponse.json({ message: "Status updated successfully" }, { status: 200 });
  } catch (error) {
    console.error("Failed to update status:", error);
    return NextResponse.json({ message: "Failed to update" }, { status: 500 });
  }
}