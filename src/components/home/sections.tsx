import type { ReactNode } from "react";

import {
  BadgeCheck,
  Camera,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  BellRing,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import driveway from "@/assets/driveway.jpg.asset.json";
import gutters from "@/assets/gutters.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import heroLoop from "@/assets/home-loop.mp4.asset.json";
import roofline from "@/assets/roofline.jpg.asset.json";
import windows from "@/assets/windows.jpg.asset.json";
import { business, fullMonty, windowPackages } from "@/lib/business";

import { CallButton, LogoMark, WhatsAppButton } from "./brand";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#prices", label: "Prices" },
  { href: "#areas", label: "Areas" },
] as const;

function Stars() {
  return (
    <span className="flex gap-0.5 text-primary" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-4 fill-current" />
      ))}
    </span>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-deep">
      {children}
    </p>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 lg:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <LogoMark className="shrink-0" />
          <span className="font-display text-[0.95rem] font-bold leading-[1.05] tracking-tight sm:text-lg">
            FAB <span className="block whitespace-nowrap text-primary-deep sm:inline">Windows &amp; Gutters</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={business.mobileTel}
            className="hidden text-sm font-semibold text-primary-deep hover:underline md:inline"
          >
            {business.mobileDisplay}
          </a>
          <a
            href={business.mobileTel}
            aria-label={`Call ${business.mobileDisplay}`}
            className="glass inline-flex size-11 items-center justify-center rounded-full md:hidden"
          >
            <Phone className="size-4.5" aria-hidden="true" />
          </a>
          <WhatsAppButton size="md" aria-label="Get a free WhatsApp quote" className="px-4 sm:px-5">
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Free Quote</span>
          </WhatsAppButton>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-8 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="max-w-xl">
          <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium">
            <Stars />
            <span>5.0/5 Google Rating</span>
          </div>
          <h1 className="mt-6 text-[2.15rem] font-extrabold leading-[1.08] text-balance sm:text-5xl lg:text-[3.4rem]">
            Why Spend Your Weekend on a Ladder When We Make Your Home{" "}
            <span className="text-primary">Shine in One Visit?</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            5-star window, gutter, and driveway cleaning across Bilston &amp; the West Midlands.
            Book a free, no-obligation quote in seconds.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton />
            <CallButton />
          </div>
        </div>
      </div>
      <div className="px-5 pb-12 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[40%] lg:z-0 lg:p-0">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-foreground/10 lg:aspect-auto lg:h-full lg:rounded-none lg:border-0">
          <img
            src={hero.url}
            alt="A freshly cleaned red-brick home with sparkling windows and a jet-washed driveway"
            width={1792}
            height={1008}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[70%_center] lg:object-right"
          />
          <video
            src={heroLoop.url}
            poster={hero.url}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-cover object-[70%_center] motion-reduce:hidden lg:object-right"
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{ backgroundImage: "var(--gradient-hero)" }}
          />
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Window Cleaning",
    text: "Residential & commercial windows, frames, and sills.",
    image: windows.url,
    alt: "Water-fed pole brush cleaning a window",
  },
  {
    title: "Gutter Clearing & Repairs",
    text: "Full gutter emptying, downpipe unblocking, and leak fixes.",
    image: gutters.url,
    alt: "A freshly cleared white gutter",
  },
  {
    title: "Roofline & Conservatory Washing",
    text: "Gutter, fascia, soffit, cladding, and conservatory roof cleaning.",
    image: roofline.url,
    alt: "A clean white conservatory with a sparkling glass roof",
  },
  {
    title: "Driveway & Patio Jet Washing",
    text: "Deep block paving & concrete cleaning, re-sanding, resin soak-away cleaning, and graffiti removal.",
    image: driveway.url,
    alt: "A pressure washer revealing clean block paving",
  },
] as const;

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="max-w-2xl">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Every bit of your home's exterior, sparkling.
        </h2>
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <li
            key={service.title}
            className="glass group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={service.image}
                alt={service.alt}
                width={1100}
                height={825}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold leading-snug">{service.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{service.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const steps = [
  {
    icon: MessageCircle,
    title: "Get your free quote",
    text: "Message or call for a free, no-obligation quote.",
  },
  {
    icon: BellRing,
    title: "We remind you",
    text: "Receive a reminder text the day before we arrive.",
  },
  {
    icon: Sparkles,
    title: "Enjoy the shine",
    text: "Spotless finish—plus before-and-after photos sent on every gutter job.",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-foreground/10"
      style={{ backgroundImage: "var(--gradient-sky)" }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
            Three simple steps. Zero ladders.
          </h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="glass relative rounded-3xl p-7">
              <span
                aria-hidden="true"
                className="absolute top-5 right-6 font-display text-6xl font-extrabold leading-none text-primary/15"
              >
                {index + 1}
              </span>
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <step.icon className="size-5.5" aria-hidden="true" />
              </span>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-primary-deep">
                Step {index + 1}
              </p>
              <h3 className="mt-1 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section id="prices" className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="max-w-2xl">
        <Eyebrow>Clear prices</Eyebrow>
        <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          Honest packages, no surprises.
        </h2>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {windowPackages.map((pack) => (
            <div
              key={pack.name}
              className="glass grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-3xl p-7"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary-deep">
                  Window clean
                </p>
                <h3 className="mt-1 text-xl font-bold leading-snug">{pack.name}</h3>
              </div>
              <p className="font-display text-5xl font-extrabold tracking-tight">{pack.price}</p>
            </div>
          ))}
        </div>
        <div className="relative isolate overflow-hidden rounded-3xl bg-foreground p-7 text-background shadow-(--shadow-lift) sm:p-10">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-primary/50 blur-3xl"
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-background/25 bg-background/10 px-3.5 py-1.5 text-sm font-semibold backdrop-blur-md">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Limited slots
          </span>
          <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <h3 className="min-w-0 text-3xl font-extrabold leading-tight sm:text-4xl">
              “{fullMonty.name}”
              <span className="mt-1 block text-lg font-semibold text-background/75">
                {fullMonty.tagline}
              </span>
            </h3>
            <p className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
              {fullMonty.price}
            </p>
          </div>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {fullMonty.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-background/90">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton />
            <CallButton tone="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}

const trust = [
  { icon: Star, text: "5.0/5 Google Rating & 100% 5-Star Customer Feedback" },
  { icon: ShieldCheck, text: "Public Liability Insured" },
  { icon: BadgeCheck, text: "Member of the Gutter Cleaning Association" },
  { icon: Camera, text: "Before & After Photo Proof Included" },
] as const;

export function TrustStrip() {
  return (
    <section aria-label="Why customers trust us" className="mx-auto max-w-6xl px-5 lg:px-8">
      <ul className="glass grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-4">
        {trust.map((item) => (
          <li key={item.text} className="flex items-center gap-4 p-6">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sky-soft text-primary-deep">
              <item.icon className="size-5.5" aria-hidden="true" />
            </span>
            <p className="font-semibold leading-snug">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AreasAndContact() {
  return (
    <footer id="areas" className="mt-16 lg:mt-24">
      <div className="mx-auto max-w-6xl px-5 pb-16 lg:px-8 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Areas covered</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Local to Bilston. Out and about across the West Midlands.
            </h2>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {business.areas.map((area) => (
                <li
                  key={area}
                  className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium"
                >
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton />
              <CallButton />
            </div>
          </div>
          <address className="glass rounded-3xl p-7 not-italic sm:p-9">
            <h3 className="text-2xl font-bold">Get in touch</h3>
            <dl className="mt-6 grid gap-5">
              <ContactRow icon={Phone} label="Mobile / WhatsApp">
                <a href={business.mobileTel} className="hover:text-primary-deep hover:underline">
                  {business.mobileIntl}
                </a>
              </ContactRow>
              <ContactRow icon={Phone} label="Landline">
                <a href={business.landlineTel} className="hover:text-primary-deep hover:underline">
                  {business.landlineDisplay}
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="Email">
                <a
                  href={`mailto:${business.email}`}
                  className="break-all hover:text-primary-deep hover:underline"
                >
                  {business.email}
                </a>
              </ContactRow>
              <ContactRow icon={MapPin} label="Address">
                {business.address}
              </ContactRow>
            </dl>
          </address>
        </div>
      </div>
      <div className="border-t border-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-7" />
            <span className="font-semibold text-foreground">{business.name}</span>
          </div>
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
      <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-sky-soft text-primary-deep">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="text-lg font-semibold">{children}</dd>
      </div>
    </div>
  );
}
