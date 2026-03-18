import { NextResponse } from 'next/server';
import { db } from '@/lib/msw/db';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = db.post.findFirst({ where: { id: { equals: id } } });
  if (!post) {
    return new NextResponse(null, { status: 404 });
  }
  return NextResponse.json(post);
}
