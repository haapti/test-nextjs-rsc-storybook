import { getPosts } from '@/lib/api';
import PostsList from '@/components/PostsList';

// React Server Component with async data fetching
export default async function PostsPage() {
  // Fetch posts server-side
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Blog Posts
        </h1>
        <PostsList posts={posts} />
      </div>
    </div>
  );
}
