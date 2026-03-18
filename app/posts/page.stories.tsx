import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { http, HttpResponse } from 'msw';
import PostsPage from './page';
import { db, seedDatabase, resetDatabase } from '@/lib/msw/db';

const meta = {
  title: 'Pages/Posts (RSC)',
  component: PostsPage,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PostsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default story - shows posts with seeded data
export const Default: Story = {
  loaders: [
    async () => {
      resetDatabase();
      seedDatabase(5);
    },
  ],
  parameters: {
    msw: {
      handlers: [
        http.get('https://api.example.com/posts', () => {
          const posts = db.post.getAll();
          return HttpResponse.json(posts);
        }),
      ],
    },
  },
};

// Empty state - no posts
export const Empty: Story = {
  loaders: [
    async () => {
      resetDatabase();
    },
  ],
  parameters: {
    msw: {
      handlers: [
        http.get('https://api.example.com/posts', () => {
          return HttpResponse.json([]);
        }),
      ],
    },
  },
};

// Many posts - test grid layout
export const ManyPosts: Story = {
  loaders: [
    async () => {
      resetDatabase();
      seedDatabase(12);
    },
  ],
  parameters: {
    msw: {
      handlers: [
        http.get('https://api.example.com/posts', () => {
          const posts = db.post.getAll();
          return HttpResponse.json(posts);
        }),
      ],
    },
  },
};

// Error state - API returns error
export const Error: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('https://api.example.com/posts', () => {
          return new HttpResponse(null, { status: 500 });
        }),
      ],
    },
  },
};

// Custom posts - specific test data
export const CustomPosts: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('https://api.example.com/posts', () => {
          return HttpResponse.json([
            {
              id: '1',
              title: 'First Custom Post',
              content: 'This is a custom post with specific content.',
              author: 'Alice Smith',
              createdAt: '2024-01-01T00:00:00.000Z',
            },
            {
              id: '2',
              title: 'Second Custom Post',
              content: 'Another custom post for testing.',
              author: 'Bob Johnson',
              createdAt: '2024-01-02T00:00:00.000Z',
            },
          ]);
        }),
      ],
    },
  },
};
