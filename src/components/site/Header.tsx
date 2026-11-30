import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { LOGO, NAV, type NavLink } from "@/lib/site";

function To({ slug, className, children, onClick }: { slug: string; className?: string; children: React.ReactNode; onClick?: () => void }) {
  if (slug === "")
    return (
      <Link to="/" className={className} onClick={onClick}>
        {children}
      </Link>
    );
  return (
    <Link to="/$slug" params={{ slug }} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

function Dropdown({ label, items }: { label: string; items: NavLink[] }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground focus-visible:text-primary">
        {label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
      </button>
      <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="w-72 overflow-hidden rounded-lg border border-border bg-card shadow-elegant">
          <div className="h-1 bg-silver" />
          {items.map((it) => (
            <To
              key={it.slug}
              slug={it.slug}
              className="block border-b border-border px-4 py-3 text-sm text-foreground last:border-0 hover:bg-secondary hover:text-primary"
            >
              {it.label}
            </To>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 text-foreground backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span>
            <img src={LOGO} alt="SJSU BMES" className="h-10 w-auto" />
          </span>
        </Link>
        <nav className="hidden items-center xl:flex" aria-label="Main">
          {NAV.map((n) =>
            n.children ? (
              <Dropdown key={n.label} label={n.label} items={n.children} />
            ) : (
              <To
                key={n.label}
                slug={n.slug ?? ""}
                className="px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground [&.active]:text-foreground [&.active]:underline [&.active]:decoration-silver [&.active]:decoration-2 [&.active]:underline-offset-8"
              >
                {n.label}
              </To>
            ),
          )}
        </nav>
        <button
          className="rounded-md p-2 xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="max-h-[80vh] overflow-y-auto border-t border-border px-4 pb-6 xl:hidden" aria-label="Mobile">
          {NAV.map((n) =>
            n.children ? (
              <details key={n.label} className="border-b border-border py-1">
                <summary className="cursor-pointer py-3 font-medium">{n.label}</summary>
                {n.children.map((c) => (
                  <To key={c.slug} slug={c.slug} onClick={() => setOpen(false)} className="block py-2 pl-4 text-sm text-muted-foreground hover:text-foreground">
                    {c.label}
                  </To>
                ))}
              </details>
            ) : (
              <To key={n.label} slug={n.slug ?? ""} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-medium hover:text-foreground">
                {n.label}
              </To>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
