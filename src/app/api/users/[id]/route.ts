import connectDB from '@/lib/db';
import User from '@/app/models/User';
import { NextRequest, NextResponse } from 'next/server';

// Ensure asynchronous DB connection
console.log("hello from f");
await connectDB();

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Parse JSON body
    const body = await req.json();
    const { name, email } = body;

    // Simple validation
    if (!name || !email) {
      return NextResponse.json(
        { message: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Make sure the field matches your schema (ex: 'name' vs 'fullname')
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { fullname: name, email },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Profile updated', user: updatedUser }, { status: 200 });
  } catch (err) {
    console.error('Update error:', err);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}