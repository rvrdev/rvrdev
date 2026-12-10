/** Small closing note at the end of the content column (replaces the old Contact section). */
export function Colophon() {
  return (
    <footer className="max-w-[52ch] pb-16 text-[14px] leading-relaxed text-muted-foreground lg:pb-0">
      <p>
        Built with React, Vite and{' '}
        <a href="https://www.npmjs.com/package/@bzync/rui"
          className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-accent-strong hover:decoration-current">
          @bzync/rui
        </a>
        .
      </p>
    </footer>
  )
}
