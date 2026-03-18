import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import PostsList from './PostsList';
import type { Post } from '@/lib/api';

const meta = {
  title: 'Components/PostsList',
  component: PostsList,
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <div className="max-w-7xl mx-auto">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PostsList>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample post data
const samplePosts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with Next.js 15',
    content: 'Next.js 15 brings exciting new features including improved performance, better developer experience, and enhanced support for React Server Components.',
    author: 'Jane Doe',
    createdAt: '2024-03-15T10:00:00.000Z',
  },
  {
    id: '2',
    title: 'Testing React Components with Storybook',
    content: 'Learn how to effectively test your React components using Storybook. We\'ll cover best practices, different testing strategies, and integration with popular testing libraries.',
    author: 'John Smith',
    createdAt: '2024-03-16T14:30:00.000Z',
  },
];

// Default - shows 2 posts
export const Default: Story = {
  args: {
    posts: samplePosts,
  },
};

// Empty - no posts
export const Empty: Story = {
  args: {
    posts: [],
  },
};

// Single post
export const SinglePost: Story = {
  args: {
    posts: [samplePosts[0]],
  },
};

// Many posts - test grid layout with 12 posts
export const ManyPosts: Story = {
  args: {
    posts: Array.from({ length: 12 }, (_, i) => ({
      id: `${i + 1}`,
      title: `Blog Post ${i + 1}`,
      content: `This is the content for blog post number ${i + 1}. It contains some interesting information about various topics.`,
      author: `Author ${i + 1}`,
      createdAt: new Date(2024, 2, i + 1).toISOString(),
    })),
  },
};
