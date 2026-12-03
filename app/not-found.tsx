import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-gray-950">
      <Header />
      <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
          The page you are looking for may have moved, or the link may no longer be available.
          Explore our logo analysis tools and design inspiration instead.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
          >
            Back to homepage
          </Link>
          <Link
            href="/inspiration"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition-colors hover:border-gray-950"
          >
            Browse inspiration
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
