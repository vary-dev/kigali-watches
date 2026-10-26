import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Crown, Flame, Gem } from "lucide-react";
import Footer from "@/components/Footer";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "From the first pocket watches to the smartwatch era, and why Gen Z needs to own good watches. The story behind KGL Watches.",
};

const INTRO =
  "Every watch on your wrist is the latest chapter in a story that is more than five hundred years old. Here is how we got here, and why we think the next chapter belongs to you.";

const CHAPTER_ONE = [
  "For most of history, time belonged to towers and town squares. That changed in the early 1500s, when craftsmen in Nuremberg began shrinking clocks by swapping heavy hanging weights for a coiled mainspring. Names like Peter Henlein are often attached to these first portable timepieces: small enough to carry, and expensive enough to announce who you were. The pocket watch was born as a luxury object, long before it was a tool.",
  "Over the following centuries it became the gentleman's companion: engraved, chained to a waistcoat, handed down from father to son. Precision improved, cases grew thinner, and the watch became the first piece of personal technology people truly cherished.",
];

const CHAPTER_TWO = [
  "The wrist came later, and at first it came as jewellery. In 1868, Patek Philippe made a watch bracelet for a Hungarian countess. Around 1904, Louis Cartier designed a watch for the aviator Alberto Santos-Dumont, who needed to check the time without letting go of the controls. Then the First World War did the rest: soldiers strapped pocket watches to their wrists, and by the time peace returned, the wristwatch was no longer a novelty. It was normal.",
];

const TIMELINE = [
  {
    year: "1510s",
    title: "Time you can carry",
    text: "Nuremberg craftsmen build small spring-driven clocks, the ancestors of the pocket watch.",
  },
  {
    year: "1868",
    title: "A watch for the wrist",
    text: "Patek Philippe creates a bracelet watch for a Hungarian countess.",
  },
  {
    year: "1904",
    title: "The aviator's watch",
    text: "Cartier designs a wrist watch for Alberto Santos-Dumont so he can fly and still tell the time.",
  },
  {
    year: "1914–18",
    title: "Trench watches",
    text: "Soldiers move their watches from pockets to wrists, and the habit sticks.",
  },
  {
    year: "1969",
    title: "The quartz revolution",
    text: "Seiko launches the Astron, the first quartz wristwatch, making accuracy affordable.",
  },
  {
    year: "2015",
    title: "The smartwatch era",
    text: "Apple Watch arrives and the wrist becomes a screen. Google, Meta and others follow.",
  },
];

const GEN_Z_INTRO =
  "Your phone already tells you the time. That is exactly why a watch matters now. Nobody needs one anymore, which means everyone who wears one is making a choice. A watch is no longer just a tool for time. It is a statement of style, confidence and heritage, and it is the one accessory that works with a hoodie, a suit and everything in between.";

const PILLARS = [
  {
    Icon: Flame,
    title: "Style",
    text: "From octagonal A|X cases to a clean minimalist dial, your watch is the detail people notice and remember.",
  },
  {
    Icon: Crown,
    title: "Confidence",
    text: "Wearing something well made changes how you carry yourself. Arrive on time, and arrive looking like you meant to.",
  },
  {
    Icon: Gem,
    title: "Heritage",
    text: "Start with a watch you love today. Choose well, and it can be the one you hand down tomorrow.",
  },
];

export default function AboutPage() {
  return (
    <>
      <main>
        <PageHeader eyebrow="About KGL Watches" title="Our Story" description={INTRO} />

        {/* Chapter 01 / 02: history */}
        <section className="mx-auto max-w-[1680px] px-6 py-20 lg:px-16 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <ImagePlaceholder
                src="/images/about/historical-watch.png"
                alt="Illustration of an early pocket watch"
                icon="history"
                size="lg"
                bordered
                caption="Historical watch illustration"
                className="aspect-[4/5] w-full rounded-2xl"
              />
              <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted">
                Fig. 01 / The early pocket watch
              </p>
            </Reveal>

            <div className="space-y-20">
              <Reveal>
                <p className="eyebrow text-neon">Chapter 01</p>
                <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tighter text-white sm:text-5xl">
                  Before the wrist: the pocket watch
                </h2>
                <div className="mt-8 space-y-6 text-base leading-[1.85] text-muted sm:text-lg">
                  {CHAPTER_ONE.map((paragraph, i) => (
                    <p
                      key={paragraph}
                      className={
                        i === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-extrabold first-letter:leading-[0.85] first-letter:text-neon"
                          : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal>
                <p className="eyebrow text-neon">Chapter 02</p>
                <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tighter text-white sm:text-5xl">
                  The wristwatch arrives
                </h2>
                <div className="mt-8 space-y-6 text-base leading-[1.85] text-muted sm:text-lg">
                  {CHAPTER_TWO.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="border-y border-line/60 bg-surface/40">
          <div className="mx-auto max-w-[1680px] px-6 py-20 lg:px-16 lg:py-28">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-neon" />
                <p className="eyebrow text-muted">A short timeline</p>
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tighter text-white sm:text-5xl">
                500 years on the move<span className="text-neon">.</span>
              </h2>
            </Reveal>

            <ol className="mt-14 border-l border-line">
              {TIMELINE.map((item, i) => (
                <li key={item.year} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
                  <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-neon shadow-glow-sm" />
                  <Reveal delay={i * 0.05}>
                    <div className="grid gap-2 md:grid-cols-[180px_1fr] md:gap-10">
                      <span className="font-display text-3xl font-extrabold tracking-tighter text-neon sm:text-4xl">
                        {item.year}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Gen Z */}
        <section className="mx-auto max-w-[1680px] px-6 py-20 lg:px-16 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow text-neon">Chapter 03 / Now</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tighter text-white sm:text-6xl xl:text-7xl">
                Gen Z needs good watches<span className="text-neon">.</span>
              </h2>
              <p className="mt-8 max-w-2xl text-base leading-[1.85] text-muted sm:text-lg">
                {GEN_Z_INTRO}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ImagePlaceholder
                src="/images/about/gen-z-lifestyle.png"
                alt="Young people in Kigali wearing KGL watches"
                icon="lifestyle"
                size="lg"
                fit="cover"
                bordered
                caption="Gen Z lifestyle image"
                className="aspect-[4/5] w-full rounded-2xl"
              />
              <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted">
                Fig. 02 / Own your time
              </p>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-5 md:grid-cols-3">
            {PILLARS.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-gradient-to-b from-[#1b1b1b] via-card to-[#0e0e0e] p-8 transition-colors duration-300 hover:border-neon/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neon/30 bg-neon/10 text-neon">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tighter text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-line/60">
          <Reveal className="mx-auto flex max-w-[1680px] flex-col items-center px-6 py-24 text-center lg:px-16">
            <p className="eyebrow text-muted">Your turn</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tighter text-white sm:text-6xl">
              Find yours<span className="text-neon">.</span>
            </h2>
            <Link
              href="/shop"
              className="group mt-10 inline-flex items-center gap-6"
            >
              <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full border border-neon text-white transition-all duration-300 group-hover:bg-neon group-hover:text-black group-hover:shadow-glow">
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white">
                Shop the collection
              </span>
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
