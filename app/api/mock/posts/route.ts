import { NextResponse } from 'next/server';
import { db, seedDatabase } from '@/lib/msw/db';

export async function GET() {
  if (db.post.getAll().length === 0) {
    seedDatabase();
  }
  return NextResponse.json(db.post.getAll());
}

export async function POST(request: Request) {
  const body = await request.json();
  const newPost = db.post.create({
    title: body.title,
    content: body.content,
    author: body.author,
  });
  return NextResponse.json(newPost, { status: 201 });
}
