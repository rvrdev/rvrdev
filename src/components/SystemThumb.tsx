import type { Project } from '../data/profile'

/**
 * A miniature, label-free drawing of a project's system outline: one row per layer,
 * one block per part, the primary data store in the accent colour. Decorative; the
 * project text carries the meaning.
 */
export function SystemThumb({ project }: { project: Project }) {
  const last = project.layers.length - 1
  return (
    <div aria-hidden="true"
      className="relative flex aspect-[16/10] w-full max-w-[220px] flex-col justify-between overflow-hidden rounded-md border border-border bg-surface px-3 py-3 transition-colors group-hover:border-accent-300 dark:group-hover:border-accent-400/40">
      <span className="absolute top-3 bottom-3 left-1/2 w-px -translate-x-1/2 bg-border" />
      {project.layers.map((layer, i) => (
        <div key={layer.label} className="relative flex justify-center gap-1">
          {layer.parts.map((part, j) => (
            <span key={part}
              className={`h-2.5 w-full max-w-10 rounded-[3px] border ${
                i === last && j === 0
                  ? 'border-accent-600 bg-accent-600'
                  : 'border-foreground/25 bg-bg'
              }`} />
          ))}
        </div>
      ))}
    </div>
  )
}
