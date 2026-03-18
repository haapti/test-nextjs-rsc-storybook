# Next.js + React 19 + Storybook with RSC & MSW

A reference implementation demonstrating how to test **React Server Components (RSC)** in Storybook using **Mock Service Worker (MSW)** for API mocking.

## 🚀 Features

- ✅ **Next.js 15** with App Router
- ✅ **React 19** with React Server Components
- ✅ **Storybook 10** with `@storybook/nextjs-vite` framework
- ✅ **MSW 2.0** with `msw-storybook-addon` for API mocking
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for styling
- ✅ **@mswjs/data** for dynamic mock data
- ✅ **@faker-js/faker** for generating realistic test data

## 🎯 Key Achievement

This project solves the challenge of testing React Server Components in Storybook's browser environment by using:

1. **Storybook's experimental RSC support** (`experimentalRSC: true`)
2. **MSW to intercept fetch calls** in the browser
3. **Dynamic mock database** using `@mswjs/data`

## 📦 Installation

```bash
pnpm install
```

## 🏃 Running the Project

### Development Server (Next.js)

```bash
pnpm dev
```

Visit:
- Home page: http://localhost:3000
- Posts page (RSC): http://localhost:3000/posts

### Storybook

```bash
pnpm storybook
```

Visit: http://localhost:6006

**Check for MSW initialization:**
- Open browser console
- Look for `[MSW] Mocking enabled` message
- Check Network tab - requests should show "from ServiceWorker"

### Build

```bash
# Build Next.js
pnpm build

# Build Storybook
pnpm build-storybook

# Type check
pnpm tsc --noEmit
```

## 📁 Project Structure

```
/
├── .storybook/
│   ├── main.ts                    # RSC support + Vite config
│   └── preview.ts                 # MSW initialization
├── app/
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   ├── posts/
│   │   ├── page.tsx              # RSC page with fetch
│   │   └── page.stories.tsx      # Stories testing RSC page
│   └── globals.css
├── components/
│   ├── PostsList.tsx             # Client component
│   └── PostsList.stories.tsx     # Stories testing component
├── lib/
│   ├── api.ts                    # API utilities
│   └── msw/
│       ├── handlers.ts           # MSW request handlers
│       ├── db.ts                 # Mock database with @mswjs/data
│       └── browser.ts            # Worker setup
└── public/
    └── mockServiceWorker.js      # MSW service worker
```

## 🧪 Testing Strategy

### 1. RSC Page Stories (`app/posts/page.stories.tsx`)

Test the full React Server Component including data fetching:

- **Default** - Uses seeded mock DB data (5 posts)
- **Empty** - Tests empty state
- **ManyPosts** - Tests grid layout with 12 posts
- **Error** - Tests error handling (500 response)
- **CustomPosts** - Tests with specific data

Each story uses:
- `loaders` to reset/seed the mock database
- `msw.handlers` to intercept fetch calls

### 2. Client Component Stories (`components/PostsList.stories.tsx`)

Test the UI component in isolation with props:

- **Default** - With 2 posts
- **Empty** - With no posts
- **SinglePost** - With 1 post
- **ManyPosts** - With 12 posts

## 🔧 Key Configuration

### Storybook Main Config (`.storybook/main.ts`)

```typescript
{
  framework: '@storybook/nextjs-vite',
  staticDirs: ['../public'],  // For MSW service worker
  features: {
    experimentalRSC: true,     // CRITICAL for async components
  },
}
```

### Storybook Preview (`.storybook/preview.ts`)

```typescript
import { initialize, mswLoader } from 'msw-storybook-addon';

initialize();  // Initialize MSW

export default {
  loaders: [mswLoader],
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};
```

### MSW Story Pattern

```typescript
export const Default = {
  loaders: [async () => { seedDatabase(); }],
  parameters: {
    msw: {
      handlers: [
        http.get('https://api.example.com/posts', () => {
          return HttpResponse.json(db.post.getAll());
        }),
      ],
    },
  },
};
```

## 🎨 Components Overview

### Server Component (`app/posts/page.tsx`)

```typescript
export default async function PostsPage() {
  const posts = await getPosts();  // Async data fetching
  return <PostsList posts={posts} />;
}
```

### Client Component (`components/PostsList.tsx`)

```typescript
'use client';

export default function PostsList({ posts }: PostsListProps) {
  // Renders UI with received props
}
```

## 🔍 Verification Checklist

- ✅ Next.js dev server runs and shows posts page
- ✅ Storybook loads without errors
- ✅ Browser console shows "[MSW] Mocking enabled"
- ✅ Network tab shows requests "from ServiceWorker"
- ✅ All story variants render correctly
- ✅ RSC page story renders async component
- ✅ Client component stories render with mock props
- ✅ `pnpm build` succeeds
- ✅ `pnpm build-storybook` succeeds
- ✅ `pnpm tsc --noEmit` passes

## 📝 Important Notes

### React 19 Compatibility

Storybook 10.x has improved React 19 support, but RSC implementation is still experimental. You may see peer dependency warnings - this is expected.

### MSW Service Worker

- The `mockServiceWorker.js` file in `public/` is auto-generated
- Must be served via Storybook's `staticDirs` configuration
- Intercepts fetch calls in the browser environment

### Server vs Client Components

- **Server components** (RSC): Async, call APIs, no hooks
- **Client components**: Marked with `'use client'`, can use hooks

### Fetch Caching

The example uses `cache: 'no-store'` in fetch options for testing purposes. In production, you'd use appropriate caching strategies.

## 🐛 Troubleshooting

### MSW not intercepting requests

1. Check that `mockServiceWorker.js` exists in `public/`
2. Verify `staticDirs: ['../public']` in `.storybook/main.ts`
3. Look for "[MSW] Mocking enabled" in browser console

### RSC errors in Storybook

- Ensure `experimentalRSC: true` in Storybook config
- Mock all API calls with MSW handlers
- Don't use Node.js APIs or file system access

### Build errors

- Run `pnpm tsc --noEmit` to check for type errors
- Ensure all dependencies are installed
- Clear `.next` and `storybook-static` directories

## 📚 References

- [Storybook Next.js Vite Documentation](https://storybook.js.org/docs/get-started/frameworks/nextjs-vite)
- [Build a Next.js app with RSC & MSW in Storybook](https://storybook.js.org/blog/build-a-nextjs-app-with-rsc-msw-storybook/)
- [MSW Storybook Addon](https://storybook.js.org/addons/msw-storybook-addon)
- [Next.js App Router](https://nextjs.org/docs/app)
- [React Server Components](https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components)

## 📄 License

MIT

---

Built with ❤️ by Claude Code
