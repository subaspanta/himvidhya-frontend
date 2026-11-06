import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Reveal } from "./Reveal";

export function HeroSection({
  onGetStartedClick,
}: {
  onGetStartedClick?: () => void;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0c1210] text-white">
      <div className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-[1440px] items-center gap-10 px-6 py-12 md:px-10 lg:grid-cols-[0.84fr_1.16fr] lg:gap-14 lg:py-16">
        <Reveal className="relative z-10 max-w-2xl">
          <p className="mb-5 text-sm font-semibold text-[#8fd3ae]">
            Built for how classrooms actually work
          </p>
          <h1 className="max-w-[12ch] text-5xl font-black leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            Keep every class moving.
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-8 text-slate-300">
            Manage enrollment, updates, deadlines, and attendance in one clear
            workspace for teachers and students.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {onGetStartedClick ? (
              <button
                type="button"
                onClick={onGetStartedClick}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#79c99e] px-6 text-sm font-bold text-[#0c1510] transition hover:bg-[#91d6b2] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7e6ce] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1210]"
              >
                Start free
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            ) : (
              <Link
                href="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#79c99e] px-6 text-sm font-bold text-[#0c1510] transition hover:bg-[#91d6b2] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7e6ce] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1210]"
              >
                Start free
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href="#how-it-works"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/50 px-6 text-sm font-bold text-white transition hover:border-slate-400 hover:bg-slate-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              <Play className="size-4 fill-current" aria-hidden="true" />
              See how it works
            </Link>
          </div>
        </Reveal>

        <Reveal className="relative min-h-[360px] lg:min-h-[600px]" delay={0.08}>
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-[0_28px_90px_rgba(2,6,23,0.5)]">
            <Image
              src="/himvidhya-classroom-hero.png"
              alt="A teacher and students working together in a classroom in Nepal"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c1210]/25 via-transparent to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
