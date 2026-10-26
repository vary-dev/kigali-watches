import { cn } from "@/lib/utils";

interface FooterProps {
  /** Transparent, border-less variant used when overlaid on the hero. */
  embedded?: boolean;
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Instagram", Icon: InstagramIcon },
  { label: "X", Icon: XIcon },
  { label: "LinkedIn", Icon: LinkedInIcon },
];

export default function Footer({ embedded = false }: FooterProps) {
  return (
    <footer
      className={cn(
        "w-full text-[11px] text-muted",
        embedded ? "bg-transparent" : "border-t border-line bg-ink",
      )}
    >
      <div className="mx-auto flex max-w-[1680px] flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row lg:px-16">
        <p className="tracking-wide">
          © {new Date().getFullYear()} KGL WATCHES. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <span className="hidden h-4 w-px bg-line md:block" />
          <span className="text-[10px] uppercase tracking-[0.2em]">Made for East Africa</span>
          <span className="hidden h-4 w-px bg-line md:block" />
          <div className="flex items-center gap-4">
            {SOCIALS.map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="text-white/80 transition-colors hover:text-neon"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
