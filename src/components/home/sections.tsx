import { ClientOnly } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { lazy, Suspense, type ReactNode } from "react";

import drivewayBefore from "@/assets/driveway-before.jpg.asset.json";
import driveway from "@/assets/driveway.jpg.asset.json";
import fascia from "@/assets/fascia.jpg.asset.json";
import gutters from "@/assets/gutters.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import roofline from "@/assets/roofline.jpg.asset.json";
import windows from "@/assets/windows.jpg.asset.json";
import { business, fullMonty, trustPoints, windowPackages } from "@/lib/business";
import { cn } from "@/lib/utils";

import { BeforeAfter } from "./before-after";
import { CallButton, LogoMark, WhatsAppButton, WhatsAppIcon } from "./brand";
import { TiltCard } from "./tilt-card";

const HeroStage = lazy(() => import("./hero-stage"));

const nav = [
  { href: "#services", label: "Services" },
  { href: "#proof", label: "Proof" },
  { href: "#pricing", label: "Pricing" },
  { href: "#areas", label: "Areas" },
] as const;

function SectionHead({
  index,
  tag,
  title,
  children,
}: {
  index: string;
  tag: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-6 border-t border-border pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-12">
      <p className="tag text-primary-deep">
        {index} <span className="text-muted-foreground">/ {tag}</span>
      </p>
      <div>
        <h2 className="max-w-3xl text-[2.1rem] font-extrabold leading-[1.02] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {children ? (
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{children}</p>
        ) : null}
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-obsidian-foreground/10 bg-obsidian/70 text-obsidian-foreground backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <LogoMark className="size-8 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-[-0.03em]">
              {business.shortName}
            </span>
            <span className="tag mt-1 text-[0.6rem] text-obsidian-muted">&amp; Gutters</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="tag text-obsidian-muted transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-4">
          <a
            href={business.mobileTel}
            className="font-mono text-sm font-medium text-obsidian-foreground hover:text-primary"
          >
            {business.mobileDisplay}
          </a>
          <WhatsAppButton size="md" className="hidden md:inline-flex" />
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-obsidian text-obsidian-foreground">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <HeroStage />
          </Suspense>
        </ClientOnly>
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ backgroundImage: "var(--gradient-hero-veil)" }}
        />
        <div className="absolute inset-0 bg-obsidian/55 lg:hidden" />
        <div
          className="absolute inset-x-0 bottom-0 h-56"
          style={{ backgroundImage: "var(--gradient-hero-fade)" }}
        />
      </div>
      <div className="mx-auto flex min-h-[46rem] max-w-7xl flex-col justify-center px-5 pt-28 pb-56 lg:min-h-[54rem] lg:px-10 lg:pt-36 lg:pb-64">
        <p className="tag glass-dark inline-flex w-fit max-w-full items-center gap-2.5 rounded-full px-4 py-2 leading-relaxed text-obsidian-foreground">
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
          WEST MIDLANDS • 5.0★ GOOGLE RATED • FULLY INSURED
        </p>
        <h1 className="mt-8 max-w-4xl text-[2.3rem] font-extrabold leading-[0.98] text-balance sm:text-6xl lg:text-[5.25rem]">
          <span className="text-shine">Architectural Shine</span> for Your Windows, Gutters &amp;
          Driveways.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-obsidian-muted">
          Streak-free exterior restoration across Bilston, Coseley, Wolverhampton &amp;
          Walsall—complete with day-before reminder texts and before-and-after photo proof.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton />
          <CallButton />
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section aria-label="Trust and verification" className="relative z-10 mx-auto -mt-28 max-w-7xl px-5 lg:px-10">
      <ul className="glass grid overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-5">
        {trustPoints.map((point, index) => (
          <li
            key={point}
            className={cn(
              "border-border p-6 lg:border-l lg:first:border-l-0",
              index > 0 && "border-t sm:border-t-0",
              index > 1 && "sm:border-t lg:border-t-0",
              index % 2 === 1 && "sm:border-l",
            )}
          >
            <p className="tag text-primary-deep">Verified / 0{index + 1}</p>
            <p className="mt-3 font-semibold leading-snug">{point}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const services = [
  {
    title: "Window Cleaning",
    text: "Residential & commercial windows, frames, and sills cleaned to a spotless shine.",
    image: windows.url,
    alt: "Water-fed pole brush cleaning a window",
    span: "lg:col-span-4 lg:row-span-2",
    big: true,
  },
  {
    title: "Gutter Clearing & Repairs",
    text: "Full gutter emptying, downpipe unblocking, and leak fixes.",
    image: gutters.url,
    alt: "A freshly cleared white gutter",
    span: "lg:col-span-2",
    big: false,
  },
  {
    title: "Fascia, Soffit & Cladding Washing",
    text: "Complete roofline restoration to lift curb appeal.",
    image: fascia.url,
    alt: "Freshly washed white fascia and soffit boards",
    span: "lg:col-span-2",
    big: false,
  },
  {
    title: "Driveway & Patio Jet Washing",
    text: "Deep block paving & concrete imprint pressure washing, kiln-dried re-sanding, resin soak-away cleaning, and graffiti removal.",
    image: driveway.url,
    alt: "A pressure washer revealing clean block paving",
    span: "lg:col-span-3",
    big: false,
  },
  {
    title: "Conservatory Roof Cleaning",
    text: "Safe removal of moss, algae, and weathering from glass and polycarbonate roofs.",
    image: roofline.url,
    alt: "A clean conservatory with a sparkling glass roof",
    span: "lg:col-span-3",
    big: false,
  },
] as const;

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 pt-24 lg:px-10 lg:pt-36">
      <SectionHead index="01" tag="Core services" title="Five ways we restore your exterior.">
        One visit, one team, every surface from the roofline to the driveway.
      </SectionHead>
      <ul className="mt-12 grid gap-4 lg:auto-rows-[17rem] lg:grid-cols-6">
        {services.map((service, index) => (
          <li key={service.title} className={service.span}>
            <TiltCard
              max={service.big ? 4 : 7}
              className="flex h-full min-h-80 flex-col justify-end rounded-3xl border border-border bg-obsidian text-obsidian-foreground"
            >
              <img
                src={service.image}
                alt={service.alt}
                width={1100}
                height={825}
                loading="lazy"
                className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover/tilt:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10"
                style={{ backgroundImage: "var(--gradient-ink)" }}
              />
              <p className="tag absolute top-5 left-6 rounded-full bg-obsidian/60 px-3 py-1.5 backdrop-blur-md">
                0{index + 1}
              </p>
              <div className="p-6 pt-28 lg:p-7">
                <h3
                  className={cn(
                    "font-extrabold leading-[1.05]",
                    service.big ? "text-3xl lg:text-5xl" : "text-2xl",
                  )}
                >
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-obsidian-foreground/85">
                  {service.text}
                </p>
              </div>
            </TiltCard>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Proof() {
  return (
    <section id="proof" className="mx-auto max-w-7xl px-5 pt-24 lg:px-10 lg:pt-36">
      <SectionHead index="02" tag="Drag to clean" title="Wipe away the weathering.">
        Drag the handle across to reveal a spotless block-paving driveway and a cleared gutter
        line beneath the grime.
      </SectionHead>
      <div className="mt-12">
        <BeforeAfter
          beforeSrc={drivewayBefore.url}
          afterSrc={hero.url}
          beforeAlt="A weathered driveway covered in moss with clogged gutters"
          afterAlt="The same home with a spotless block-paving driveway and cleared gutters"
        />
        <p className="tag mt-4 text-muted-foreground">Illustrative example</p>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 pt-24 lg:px-10 lg:pt-36">
      <SectionHead index="03" tag="Transparent pricing" title="Clear prices. Nothing hidden." />
      <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {windowPackages.map((pack) => (
            <TiltCard
              key={pack.name}
              className="flex flex-col justify-between gap-10 rounded-3xl border border-border bg-card p-7 shadow-(--shadow-glass)"
            >
              <div>
                <p className="tag text-primary-deep">Window clean</p>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight">{pack.name}</h3>
                <p className="mt-2 text-muted-foreground">{pack.note}</p>
              </div>
              <p className="font-mono text-6xl font-medium tracking-tighter">{pack.price}</p>
            </TiltCard>
          ))}
        </div>
        <TiltCard
          max={4}
          className="flex flex-col justify-between gap-10 rounded-3xl bg-obsidian p-7 text-obsidian-foreground shadow-(--shadow-lift) sm:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute -top-32 -right-24 -z-10 size-96 rounded-full bg-primary/40 blur-3xl"
          />
          <div>
            <p className="tag glass-dark inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              Limited slots
            </p>
            <h3 className="mt-6 text-4xl font-extrabold leading-none sm:text-6xl">
              The “{fullMonty.name}”
              <span className="mt-3 block text-xl font-bold text-obsidian-muted sm:text-2xl">
                {fullMonty.tagline}
              </span>
            </h3>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {fullMonty.includes.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 border-t border-obsidian-foreground/15 py-3.5"
                >
                  <span className="tag text-primary">0{index + 1}</span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <p className="font-mono text-7xl font-medium tracking-tighter sm:text-8xl">
              {fullMonty.price}
            </p>
            <WhatsAppButton className="relative z-30">{fullMonty.cta}</WhatsAppButton>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}

export function AreasAndContact() {
  return (
    <footer id="areas" className="mt-24 bg-obsidian text-obsidian-foreground lg:mt-36">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-32 md:pb-16 lg:px-10 lg:pt-28">
        <p className="tag text-primary">04 / Local areas covered</p>
        <h2 className="mt-6 max-w-4xl text-[2.1rem] font-extrabold leading-[1.02] sm:text-5xl lg:text-7xl">
          Bilston based. Across the West Midlands.
        </h2>
        <ul className="mt-12 grid grid-cols-2 border-t border-obsidian-foreground/15 lg:grid-cols-4">
          {business.areas.map((area, index) => (
            <li
              key={area}
              className="flex items-baseline gap-3 border-b border-obsidian-foreground/15 py-5"
            >
              <span className="tag text-obsidian-muted">0{index + 1}</span>
              <span className="font-display text-xl font-bold tracking-[-0.03em] sm:text-2xl">
                {area}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="tag text-obsidian-muted">Free quote</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton />
              <CallButton />
            </div>
          </div>
          <address className="not-italic">
            <p className="tag text-obsidian-muted">Base</p>
            <p className="mt-4 text-lg leading-relaxed">
              {business.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="font-mono font-medium text-primary">{business.postcode}</span>,{" "}
              {business.country}
            </p>
          </address>
          <dl className="grid gap-4">
            <ContactRow label="Mobile / WhatsApp" href={business.mobileTel}>
              {business.mobileIntl}
            </ContactRow>
            <ContactRow label="Landline" href={business.landlineTel}>
              {business.landlineDisplay}
            </ContactRow>
            <ContactRow label="Email" href={`mailto:${business.email}`}>
              {business.email}
            </ContactRow>
          </dl>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-obsidian-foreground/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-7" />
            <span className="font-display font-bold tracking-[-0.03em]">{business.name}</span>
          </div>
          <p className="tag text-obsidian-muted">
            © {new Date().getFullYear()} {business.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

function ContactRow({ label, href, children }: { label: string; href: string; children: string }) {
  return (
    <div className="min-w-0">
      <dt className="tag text-obsidian-muted">{label}</dt>
      <dd className="mt-1.5">
        <a href={href} className="font-mono text-lg font-medium break-all hover:text-primary">
          {children}
        </a>
      </dd>
    </div>
  );
}

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-obsidian-foreground/10 bg-obsidian/85 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={business.mobileTel}
          className="glass-dark inline-flex h-12 items-center justify-center gap-2 rounded-full font-semibold text-obsidian-foreground"
        >
          <Phone className="size-4.5" aria-hidden="true" />
          Call
        </a>
        <a
          href={business.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-whatsapp-foreground"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
