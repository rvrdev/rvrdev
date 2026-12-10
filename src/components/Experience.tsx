import { profile } from '../data/profile'
import { Entry, StackLine } from './Entry'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="group/list m-0 list-none space-y-12 p-0">
        {profile.experience.map((j) => (
          <Entry key={j.id} when={j.when} title={`${j.title} · ${j.org}`} subtitle={j.location} href={j.href}>
            <p className="mt-2 text-[16px] leading-[1.7] text-muted-foreground">{j.summary}</p>
            {j.highlights && j.highlights.length > 0 && (
              <ul className="mt-3 list-none space-y-1.5 p-0 text-[15px] leading-[1.6]">
                {j.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent-600" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
            <StackLine items={j.stack} />
          </Entry>
        ))}
      </ol>
      {profile.resumeUrl && (
        <a href={profile.resumeUrl}
          className="mt-12 inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:text-accent-strong hover:underline">
          View full résumé <span aria-hidden="true">↗</span>
        </a>
      )}
    </Section>
  )
}
