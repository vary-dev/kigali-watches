import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Globe,
  Headset,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Footer from "@/components/Footer";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Stores & Delivery",
  description:
    "KGL Watches is a modern e-commerce platform delivering securely across Rwanda and East Africa. Visit us in Kigali City Center.",
};

// Dummy contact details: replace with your real ones.
const ADDRESS_LINES = ["KGL Tower", "Kigali City Center", "Kigali, Rwanda"];
const PHONE_DISPLAY = "+250 788 000 000";
const PHONE_LINK = "tel:+250788000000";
const EMAIL = "hello@kglwatches.rw";
const MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Kigali+City+Center+Rwanda";

const INTRO =
  "KGL Watches is a modern e-commerce platform built around trust. Order online from wherever you are, and we deliver securely across Rwanda and East Africa, carefully packed, tracked and handed over with care. And when you would rather see a watch in person, our Kigali store is open.";

const PILLARS = [
  {
    Icon: ShieldCheck,
    title: "Secure Checkout",
    text: "Your payment details travel through encrypted, trusted channels, so you can order with confidence.",
  },
  {
    Icon: Truck,
    title: "Delivery Across Rwanda",
    text: "From Kigali City Center to every province, your watch is packed carefully and brought to your door.",
  },
  {
    Icon: Globe,
    title: "Built for East Africa",
    text: "We are growing our delivery network across the region so a great watch is never out of reach.",
  },
  {
    Icon: Headset,
    title: "Real People, Real Support",
    text: "Questions before or after you buy? Our team is only a call or a message away.",
  },
];

const STEPS = [
  { title: "Choose", text: "Browse the collection and pick the watch that fits your style." },
  { title: "Confirm", text: "Check out securely and receive your order confirmation." },
  { title: "Inspect and Pack", text: "Every watch is inspected and packed securely before it leaves us." },
  { title: "Delivered", text: "Your watch arrives at your door, ready to wear." },
];

export default function StoresPage() {
  return (
    <>
      <main>
        <PageHeader eyebrow="Stores / Delivery" title="Trust, Delivered" description={INTRO} />

        {/* Trust pillars */}
        <section className="mx-auto max-w-[1680px] px-6 pt-16 lg:px-16">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {PILLARS.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-gradient-to-b from-[#1b1b1b] via-card to-[#0e0e0e] p-7 transition-colors duration-300 hover:border-neon/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neon/30 bg-neon/10 text-neon">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h2 className="mt-6 font-display text-lg font-bold tracking-tight text-white">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How delivery works */}
        <section className="mx-auto max-w-[1680px] px-6 pt-24 lg:px-16">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-neon" />
              <p className="eyebrow text-muted">How it works</p>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tighter text-white sm:text-4xl">
              From our hands to yours<span className="text-neon">.</span>
            </h2>
          </Reveal>

          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="bg-ink p-7">
                <Reveal delay={i * 0.08}>
                  <span className="font-display text-4xl font-extrabold tracking-tighter text-neon/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Visit us */}
        <section className="mx-auto max-w-[1680px] px-6 pb-24 pt-24 lg:px-16">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-neon" />
              <p className="eyebrow text-muted">Physical location</p>
            </div>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tighter text-white sm:text-5xl">
              Visit us<span className="text-neon">.</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/70 p-8 lg:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neon/30 bg-neon/10 text-neon">
                  <MapPin className="h-5 w-5" strokeWidth={1.6} />
                </span>

                <h3 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-tighter text-white">
                  KGL Watches Flagship
                </h3>

                <address className="mt-3 text-base not-italic leading-relaxed text-muted">
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                <ul className="mt-8 space-y-4 border-t border-line pt-6 text-sm text-muted">
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-neon" strokeWidth={1.6} />
                    <span>
                      Mon – Sat: 9:00 – 19:00
                      <br />
                      Sunday: 11:00 – 16:00
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-neon" strokeWidth={1.6} />
                    <a href={PHONE_LINK} className="transition-colors hover:text-neon">
                      {PHONE_DISPLAY}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-neon" strokeWidth={1.6} />
                    <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-neon">
                      {EMAIL}
                    </a>
                  </li>
                </ul>

                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="group inline-flex items-center gap-3 rounded-full bg-neon px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-black transition-shadow duration-300 hover:shadow-glow"
                  >
                    Contact Us
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                  <a
                    href={PHONE_LINK}
                    className="inline-flex items-center gap-3 rounded-full border border-neon px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-neon hover:text-black hover:shadow-glow"
                  >
                    <Phone className="h-4 w-4" />
                    Call Us
                  </a>
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-full border border-line px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-white/50"
                  >
                    <Navigation className="h-4 w-4" />
                    Directions
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative h-full min-h-[360px]">
                <ImagePlaceholder
                  src="/images/stores/kigali-locator.png"
                  alt="Illustration and locator map of KGL Tower in Kigali City Center"
                  icon="building"
                  size="lg"
                  fit="cover"
                  bordered
                  caption="Building illustration / locator map"
                  className="h-full min-h-[360px] w-full rounded-2xl"
                />
                <div className="pointer-events-none absolute bottom-5 left-5 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 text-neon" />
                  KGL Tower · Kigali City Center
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-14 flex justify-center">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-colors hover:text-neon"
            >
              Or shop online from anywhere
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
