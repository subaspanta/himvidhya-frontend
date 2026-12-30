import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  FolderOpen,
  Megaphone,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";
import { HeroSection } from "./HeroSection";
import { Reveal } from "./Reveal";

const outcomes = [
  ["Controlled enrollment", "No unknown students slipping into a class."],
  ["Clear updates", "Announcements and discussion stay with the class."],
  ["One library", "Study materials are easy to find again."],
];

const teacherFeatures = [
  {
    icon: ClipboardCheck,
    title: "Create classes",
    copy: "Set up a class and share its join code.",
  },
  {
    icon: UserRoundCheck,
    title: "Control membership",
    copy: "Approve or reject access with clear context.",
  },
  {
    icon: Megaphone,
    title: "Publish updates",
    copy: "Keep class communication attached to the class.",
  },
  {
    icon: ShieldCheck,
    title: "Protect class data",
    copy: "Roles and membership decide every action.",
  },
];

const workflow = [
  {
    title: "Create the class",
    copy: "Add a name and subject, then share the join code.",
  },
  {
    title: "Approve the right students",
    copy: "Review join requests before anyone enters the class workspace.",
  },
  {
    title: "Run the day-to-day",
    copy: "Publish announcements, answer comments, and share materials.",
  },
];

export function LandingPage() {
  return (
    <main className="overflow-hidden bg-[#0c1210] text-white [&_:is(h1,h2,h3)]:font-sans">
      <HeroSection />

      <section
        className="border-y border-white/10 bg-[#111a16]"
        aria-label="Product outcomes"
      >
        <div className="mx-auto grid max-w-[1440px] divide-y divide-white/10 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-10">
          {outcomes.map(([title, copy]) => (
            <div
              key={title}
              className="py-6 md:px-8 md:py-7 first:md:pl-0"
            >
              <p className="font-bold text-white">{title}</p>
              <p className="mt-1 text-sm text-slate-400">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="product"
        className="bg-[#0c1210] px-6 py-24 md:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px]">
          <Reveal className="max-w-3xl">
            <h2 className="text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
              Less chasing. More teaching.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              HimVidhya connects the class workflows that usually get split
              between chats, sheets, and memory.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
            <Reveal className="rounded-2xl border border-white/10 bg-[#2f6b55] p-7 lg:col-span-7 lg:row-span-2 lg:p-10">
              <UserRoundCheck className="size-7 text-white" aria-hidden="true" />
              <h3 className="mt-20 max-w-lg text-3xl font-black tracking-[-0.035em] text-white sm:text-4xl lg:mt-36">
                Enrollment stays intentional from the first request.
              </h3>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#d9f1e4]">
                Students request access with a class code. Teachers review each
                request before membership changes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-white">
                <span className="rounded-lg bg-[#285b48] px-3 py-2">
                  Join request
                </span>
                <span className="rounded-lg bg-[#285b48] px-3 py-2">
                  Teacher review
                </span>
                <span className="rounded-lg bg-[#285b48] px-3 py-2">
                  Class access
                </span>
              </div>
            </Reveal>

            <Reveal className="rounded-2xl border border-white/10 bg-[#142019] p-7 lg:col-span-5">
              <FolderOpen
                className="size-7 text-[#8fd3ae]"
                aria-hidden="true"
              />
              <h3 className="mt-10 text-2xl font-bold text-white">
                Materials stay easy to find.
              </h3>
              <p className="mt-3 leading-7 text-slate-400">
                Students search and download files from one private class
                library.
              </p>
            </Reveal>

            <Reveal
              className="relative min-h-[300px] overflow-hidden rounded-2xl border border-white/10 lg:col-span-5"
              delay={0.06}
            >
              <Image
                src="/himvidhya-students.webp"
                alt="Two students checking a class update together on campus"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c1210] via-[#0c1210]/75 to-transparent p-7 pt-24">
                <Megaphone
                  className="size-6 text-[#8fd3ae]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-xl font-bold text-white">
                  Updates reach the whole class.
                </h3>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="for-teachers"
        className="bg-[#111a16] px-6 py-24 md:px-10 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative min-h-[520px] overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/himvidhya-teacher.webp"
              alt="A teacher reviewing class notes"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal>
            <p className="text-sm font-semibold text-[#8fd3ae]">
              For teachers
            </p>
            <h2 className="mt-4 max-w-[13ch] text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
              Run the class without the admin sprawl.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Review requests, post announcements, and share materials in one
              place.
            </p>
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {teacherFeatures.map(({ icon: Icon, title, copy }) => (
                <div
                  key={title}
                  className="border-l border-[#79c99e]/40 pl-4"
                >
                  <Icon
                    className="size-5 text-[#8fd3ae]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-bold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {copy}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="how-it-works"
        className="bg-[#0c1210] px-6 py-24 md:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-[1160px]">
          <Reveal className="max-w-2xl">
            <h2 className="text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
              A simple path into every class.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">
              The workflow stays understandable for both sides, from class
              setup to everyday operations.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-0 border-y border-white/10 lg:grid-cols-3">
            {workflow.map((item, index) => (
              <Reveal
                key={item.title}
                className="relative border-b border-white/10 py-8 last:border-b-0 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
                delay={index * 0.06}
              >
                <Check
                  className="size-5 text-[#8fd3ae]"
                  aria-hidden="true"
                />
                <h3 className="mt-8 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-sm leading-7 text-slate-400">
                  {item.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="for-students"
        className="bg-[#111a16] px-6 py-24 md:px-10 lg:py-32"
      >
        <Reveal className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-10 rounded-2xl border border-[#79c99e]/25 bg-[#173326] p-8 sm:p-12 lg:flex-row lg:items-end lg:p-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#8fd3ae]">
              For students
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              Everything for class, in one place.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#d9f1e4]/75">
              Read announcements, join the discussion, and download the materials
              you need.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#79c99e] px-6 text-sm font-bold text-[#0c1510] transition hover:bg-[#91d6b2] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b7e6ce] focus-visible:ring-offset-2 focus-visible:ring-offset-[#173326]"
          >
            Start free
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
