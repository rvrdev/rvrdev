import { ThemeSwitcher, useTheme, type Theme } from '@bzync/rui'
import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'

/**
 * RUI's sliding light/dark switch. Changing it reveals the new theme as a circle
 * growing out of the switch (View Transitions API). Falls back to an instant change
 * when the browser lacks view transitions or the visitor prefers reduced motion.
 */
export function ThemeControl() {
  const { resolvedTheme, setTheme } = useTheme()
  const ref = useRef<HTMLDivElement>(null)

  // Keep the tab icon in step with the chosen theme, not only the OS setting.
  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    if (icon) icon.href = resolvedTheme === 'dark' ? `${import.meta.env.BASE_URL}favicon-dark.svg` : `${import.meta.env.BASE_URL}favicon-light.svg`
  }, [resolvedTheme])

  const change = (next: Theme) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce || !ref.current) {
      setTheme(next)
      return
    }
    const r = ref.current.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const t = document.startViewTransition(() => flushSync(() => setTheme(next)))
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 520, easing: 'cubic-bezier(0.2, 0.7, 0.1, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }

  return (
    <div ref={ref} className="theme-ctl inline-flex min-h-11 items-center">
      <ThemeSwitcher
        variant="switch"
        size="sm"
        includeSystem={false}
        value={resolvedTheme}
        onChange={change}
        ariaLabel="Colour theme"
      />
    </div>
  )
}
