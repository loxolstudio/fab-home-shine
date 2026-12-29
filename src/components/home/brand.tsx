import type { ComponentProps, ReactNode } from "react";
import { Phone } from "lucide-react";

import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-9", className)}>
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <rect
        x="15"
        y="15"
        width="34"
        height="34"
        rx="6"
        fill="none"
        strokeWidth="4"
        className="stroke-primary-foreground"
      />
      <path d="M32 15v34M15 32h34" strokeWidth="4" className="stroke-primary-foreground" />
      <path
        d="M45 9l1.8 5.2L52 16l-5.2 1.8L45 23l-1.8-5.2L38 16l5.2-1.8z"
        className="fill-primary-foreground"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const ctaBase =
  "inline-flex whitespace-nowrap items-center justify-center gap-2.5 rounded-full font-semibold transition duration-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]";

const sizes = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
} as const;

type CtaProps = Omit<ComponentProps<"a">, "href" | "children"> & {
  size?: keyof typeof sizes;
  children?: ReactNode;
};

/** Emerald is reserved for this button only. */
export function WhatsAppButton({ size = "lg", className, children, ...props }: CtaProps) {
  return (
    <a
      href={business.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        ctaBase,
        sizes[size],
        "bg-whatsapp text-whatsapp-foreground shadow-[0_14px_30px_-14px_var(--whatsapp)] hover:brightness-105 hover:-translate-y-0.5",
        className,
      )}
      {...props}
    >
      <WhatsAppIcon />
      {children ?? "Get a Free WhatsApp Quote"}
    </a>
  );
}

export function CallButton({
  size = "lg",
  className,
  children,
  tone = "light",
  ...props
}: CtaProps & { tone?: "light" | "dark" }) {
  return (
    <a
      href={business.mobileTel}
      className={cn(
        ctaBase,
        sizes[size],
        tone === "light"
          ? "glass text-foreground hover:border-primary hover:text-primary-deep"
          : "border border-background/25 bg-background/10 text-background hover:bg-background/20",
        className,
      )}
      {...props}
    >
      <Phone className="size-4.5 shrink-0" aria-hidden="true" />
      {children ?? `Call ${business.mobileDisplay}`}
    </a>
  );
}
