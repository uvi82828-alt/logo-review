import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MoreLogoReviewExamples } from '@/components/home/LogoExamples';

export const metadata = {
  title: 'Logo Review Examples | LogoReview',
  description: 'See how different logos receive different review findings, scores, and practical recommendations.',
};

export default function LogoReviewExamplesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-[#18181B] px-6 py-20 text-center text-white md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FBBF24]">Logo Review Examples</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">Different logos. Different findings.</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-300 md:text-lg">Explore sample reviews across SaaS, outdoor, beauty, and consumer brands to see how the same review process surfaces different issues.</p>
          </div>
        </section>
        <MoreLogoReviewExamples standalone />
        <section className="bg-[#F7F4EE] px-6 py-16 text-center md:py-20">
          <h2 className="text-3xl font-bold tracking-tight text-[#18181B]">See what your logo needs next.</h2>
          <Link href="/#logo-review" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#18181B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#27272A]">Try Free Logo Review <span aria-hidden="true" className="ml-2 text-[#FBBF24]">→</span></Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
