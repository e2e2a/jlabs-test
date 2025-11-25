import connectDb from '@/lib/db/connect';
import { HttpError } from '@/lib/error';
import { handleError } from '@/lib/handleError';
import { userServices } from '@/services/user';
import { IUserWithPassword } from '@/types';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    let user = null;
    await connectDb();
    const data = await req.json();
    if (!data) throw new HttpError('Invalid Fields.', 400);
    switch (data.authType) {
      case 'register':
        user = await userServices.create(data as IUserWithPassword);
        break;
      case 'login':
        user = await userServices.login(data as IUserWithPassword);
        console.log('user', user)
        break;
      default:
        throw new HttpError('Email already exists in this level.', 400);
    }

    return NextResponse.json(user);
  } catch (err) {
    return handleError(err);
  }
}
