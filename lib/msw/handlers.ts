import { http, HttpResponse } from 'msw';
import { db } from './db';

const API_BASE = 'https://api.example.com';

export const handlers = [
  // GET /posts - Return all posts
  http.get(`${API_BASE}/posts`, () => {
    const posts = db.post.getAll();
    return HttpResponse.json(posts);
  }),

  // GET /posts/:id - Return single post
  http.get(`${API_BASE}/posts/:id`, ({ params }) => {
    const { id } = params;
    const post = db.post.findFirst({
      where: {
        id: {
          equals: id as string,
        },
      },
    });

    if (!post) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(post);
  }),

  // POST /posts - Create new post
  http.post(`${API_BASE}/posts`, async ({ request }) => {
    const body = await request.json() as {
      title: string;
      content: string;
      author: string;
    };

    const newPost = db.post.create({
      title: body.title,
      content: body.content,
      author: body.author,
    });

    return HttpResponse.json(newPost, { status: 201 });
  }),
];
