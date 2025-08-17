// /app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/db';
import User from '@/app/models/User';

connectDB();

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ message: 'Please provide email and password' }, { status: 400 });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });

    const token = jwt.sign({ userId: user._id, fullname: user.fullname, email: user.email }, JWT_SECRET, { expiresIn: '1d' });

    const response = NextResponse.json({
      message: 'Login successful',
      token,
      user: { userId: user._id, fullname: user.fullname, email: user.email },
    });

    // Set cookie
    response.cookies.set('token', token, { httpOnly: false, maxAge: 86400 });

    return response;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
