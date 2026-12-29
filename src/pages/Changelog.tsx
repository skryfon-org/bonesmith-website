import { ExternalLink } from 'lucide-react'
import { usePageTitle } from '../lib/hooks'
import { Reveal } from '../components/Reveal'
import { REPO } from '../lib/site'
import { CHANGELOG_DESC } from '../lib/routes'

type Release = { version: string; date: string; summary: string; changes: { type: 'feat' | 'fix'; text: string }[] }

// Newest first. Mirrors the published GitHub releases.
const releases: Release[] = [
  {
    version: 'v1.0.2',
    date: '2026-12-29',
    summary: 'Bonesmith now works on Windows.',
    changes: [
      { type: 'fix', text: '1.0.1 and earlier could crash on Windows with "spawn EINVAL" before creating anything. The CLI is now tested there with npm, pnpm, Yarn and Bun.' },
      { type: 'fix', text: 'New libraries no longer print a Storybook notice about an unneeded setup file when tests run.' },
    ],
  },
  {
    version: 'v1.0.1',
    date: '2026-12-28',
    summary: 'New component libraries now start with a clean git state.',
    changes: [
      { type: 'fix', text: 'Storybook\'s .storybook/storybook.lock is part of the first commit. If you created a library with 1.0.0, commit that file yourself.' },
      { type: 'fix', text: 'With Yarn, the CLI always runs the installed tool, even if your project has a script with the same name.' },
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026-12-28',
    summary: 'The first stable release: one command creates a React 19 app or component library that already installs, builds, lints and passes its tests.',
    changes: [
      { type: 'feat', text: 'Client-side apps, or publishable component libraries with Storybook.' },
      { type: 'feat', text: 'Vite+ or plain Vite, with React Router or TanStack Router, and Redux Toolkit or Zustand for apps.' },
      { type: 'feat', text: 'shadcn/ui, MUI or Mantine, with Tailwind CSS, CSS Modules or styled-components.' },
      { type: 'feat', text: 'npm, pnpm, yarn or bun, with every dependency pinned to an exact version.' },
      { type: 'feat', text: 'A .kiro/ folder with steering files, agents and MCP servers for the stack you picked.' },
    ],
  },
]

const badge = {
  feat: 'border-accent/40 text-accent',
  fix: 'border-line text-muted',
} as const
const label = { feat: 'New', fix: 'Fix' } as const

export default function Changelog() {
  usePageTitle('Changelog', CHANGELOG_DESC)
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Changelog</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">What's new in Bonesmith.</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
          Every release, newest first. Full notes live on{' '}
          <a href={`${REPO}/releases`} target="_blank" rel="noreferrer" className="text-accent underline-offset-4 hover:underline">GitHub Releases</a>.
        </p>
      </Reveal>

      <ol className="mt-14 border-l border-line">
        {releases.map((r) => (
          <li key={r.version} className="relative pb-12 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
            <Reveal>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 id={r.version} className="font-mono text-xl font-semibold text-fg">{r.version}</h2>
                <time dateTime={r.date} className="text-sm text-muted">{r.date}</time>
                <a href={`${REPO}/releases/tag/${r.version}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-muted transition hover:text-fg">
                  Release notes <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{r.summary}</p>
              {r.changes.length > 0 && (
                <ul className="mt-5 space-y-3">
                  {r.changes.map((c) => (
                    <li key={c.text} className="flex items-start gap-3 text-sm leading-relaxed text-fg">
                      <span className={`mt-0.5 shrink-0 rounded border px-1.5 py-0.5 font-mono text-[11px] uppercase ${badge[c.type]}`}>{label[c.type]}</span>
                      <span>{c.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </main>
  )
}
