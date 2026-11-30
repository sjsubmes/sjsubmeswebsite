import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { MAILING_LIST, SOCIALS } from "@/lib/site";

const icons = { LinkedIn: Linkedin, Email: Mail, Instagram, Discord: MessageCircle, Facebook } as const;

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-2xl">Join our mailing list</p>
          <p className="mt-2 max-w-md text-primary-foreground/75">
            Join our mailing list to receive SJSU BMES news and updates!
          </p>
          <a
            href={MAILING_LIST}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex rounded-md bg-primary-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary transition hover:bg-card"
          >
            Apply now
          </a>
        </div>
        <div className="md:text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">Connect</p>
          <div className="mt-4 flex gap-3 md:justify-end">
            {SOCIALS.map((s) => {
              const Icon = icons[s.label];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/25 transition hover:border-primary-foreground/70 hover:text-primary-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-primary-foreground/70">Clubroom ENGR 182 · sjsubmes@gmail.com</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
        © Biomedical Engineering Society · San José State University Chapter ·{" "}
        <Link to="/" className="hover:text-primary-foreground">Home</Link>
      </div>
    </footer>
  );
}
