import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-white">
      <div className="text-center">
        {/* 404 */}
        <p className="text-8xl font-extrabold tracking-tight text-blue-500 md:text-9xl">
          404
        </p>

        {/* Heading */}
        <h1 className="mt-6 text-3xl font-bold md:text-5xl">
          Page Not Found
        </h1>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-lg text-zinc-400">
          Looks like you've reached a page that doesn't exist.
          Let's get you back to the homepage.
        </p>

        {/* Button */}
        <Link
          href="/"
          className="mt-10 inline-flex items-center rounded-2xl bg-blue-600 px-7 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30"
        >
          ← Back to Home
        </Link>

        {/* Brand */}
        <p className="mt-12 text-sm text-zinc-600">
          © 2026 Feekandow • Built by Fiko Fernando
        </p>
      </div>
    </main>
  );
}