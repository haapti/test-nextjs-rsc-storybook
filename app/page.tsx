import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          Next.js + React 19 + Storybook RSC
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Testing React Server Components with MSW
        </p>
        <Link
          href="/posts"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition"
        >
          View Posts (RSC Demo)
        </Link>
      </div>
    </div>
  );
}
