import { Linkedin, Mail } from "lucide-react";
import { EXECS, OFFICERS, type Person } from "@/lib/team";

function ExecRow({ person }: { person: Person }) {
  const detail = [person.level, person.major].filter(Boolean).join(", ");
  return (
    <li className="flex gap-5">
      <img
        src={person.photo}
        alt={person.name}
        loading="lazy"
        className="aspect-[4/5] w-32 shrink-0 rounded-lg border border-border object-cover sm:w-40"
      />
      <div className="min-w-0 self-center">
        <h3 className="font-display text-xl leading-snug text-foreground">
          {person.linkedin ? (
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary hover:underline">
              {person.name}
            </a>
          ) : (
            person.name
          )}
        </h3>
        <p className="mt-1 text-sm font-semibold text-primary">{person.role}</p>
        {detail && <p className="mt-1 text-sm text-muted-foreground">{detail}</p>}
        <a href={`mailto:${person.email}`} className="mt-1 block break-all text-sm text-foreground/80 underline-offset-2 hover:text-primary hover:underline">
          {person.email}
        </a>
        {person.link && (
          <a
            href={person.link.href}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block rounded-md border border-primary px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
          >
            {person.link.label}
          </a>
        )}
      </div>
    </li>
  );
}

function OfficerTile({ person }: { person: Person }) {
  return (
    <li>
      <img
        src={person.photo}
        alt={person.name}
        loading="lazy"
        className="aspect-[4/5] w-full rounded-lg border border-border object-cover"
      />
      <h3 className="mt-3 font-display text-base leading-snug text-foreground">{person.name}</h3>
      <p className="text-sm font-semibold text-primary">{person.role}</p>
      {person.team && <p className="text-sm text-muted-foreground">Team: {person.team}</p>}
      <div className="mt-2 flex items-center gap-3 text-muted-foreground">
        {person.linkedin && (
          <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label={`${person.name} on LinkedIn`} className="hover:text-primary">
            <Linkedin className="h-4 w-4" />
          </a>
        )}
        <a href={`mailto:${person.email}`} aria-label={`Email ${person.name}`} className="hover:text-primary">
          <Mail className="h-4 w-4" />
        </a>
      </div>
    </li>
  );
}

export function TeamPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="font-display text-3xl text-foreground">Executive Board</h2>
      <div className="mt-2 h-1 w-16 bg-silver" />
      <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {EXECS.map((p) => (
          <ExecRow key={p.name} person={p} />
        ))}
      </ul>

      <h2 className="mt-20 font-display text-3xl text-foreground">Officers</h2>
      <div className="mt-2 h-1 w-16 bg-silver" />
      <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {OFFICERS.map((p) => (
          <OfficerTile key={p.name} person={p} />
        ))}
      </ul>
    </div>
  );
}
