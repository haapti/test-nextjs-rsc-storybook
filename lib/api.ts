// Post type definition
export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

const API_BASE = process.env.API_BASE ?? 'https://api.example.com';

// Fetch all posts
export async function getPosts(): Promise<Post[]> {
  const response = await fetch(`${API_BASE}/posts`, {
    cache: 'no-store', // Disable caching for demo purposes
  });

  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }

  return response.json();
}

// Fetch a single post by ID
export async function getPost(id: string): Promise<Post> {
  const response = await fetch(`${API_BASE}/posts/${id}`, {
    cache: 'no-store', // Disable caching for demo purposes
  });

  if (!response.ok) {
    throw new Error('Failed to fetch post');
  }

  return response.json();
}
