const statusCards = [
  { label: 'Business status', value: 'Active' },
  { label: 'Upgrade cycle', value: 'Current' },
  { label: 'Access', value: 'Available' },
]

const principles = [
  {
    title: 'Performance',
    description: 'Improving speed, responsiveness, and reliability across the surfaces people use most.',
  },
  {
    title: 'Clarity',
    description: 'Reducing friction and tightening the product experience so every interaction feels more direct.',
  },
  {
    title: 'Presentation',
    description: 'Aligning the public-facing experience with the standard kwesiX expects internally.',
  },
]

const processSteps = [
  { title: 'Review and cleanup', status: 'Complete', date: 'Current cycle' },
  { title: 'Experience updates', status: 'In progress', date: 'Current cycle' },
  { title: 'Polish and rollout', status: 'Next', date: 'Following release' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8">
          <div className="text-base font-semibold leading-none tracking-[-0.08em] text-foreground">
            kwesi<span className="text-accent">X</span>
          </div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Platform upgrades in progress</div>
        </div>
      </nav>

      <section className="relative overflow-hidden px-6 pt-36 pb-24 sm:px-8 lg:pt-48 lg:pb-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(110,140,255,0.12),transparent_34%)]" />
        <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-28">
          <div>
            <div className="mb-10 inline-flex rounded-full border border-border/70 bg-card/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Operational update
            </div>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] text-balance sm:text-7xl lg:text-[6rem]">
              Refining the
              <br />
              kwesiX experience.
            </h1>

            <p className="mt-10 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              kwesiX remains active while we make focused improvements to performance, clarity, and presentation.
              Core operations continue as normal during this upgrade cycle.
            </p>

            <div className="mt-14 flex flex-col gap-4 sm:flex-row">
              <a
                href="#status"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-85"
              >
                View status
              </a>
              <a
                href="#process"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card/30 px-8 py-3 text-sm font-medium text-foreground transition hover:bg-card/60"
              >
                See process
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2.25rem] border border-border/60 bg-card/40 p-10 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-sm lg:p-12">
              <div className="flex items-center justify-between gap-6">
                <div className="min-w-0">
                  <div className="text-[clamp(3rem,8vw,5rem)] font-semibold leading-none tracking-[-0.11em] text-foreground">
                    kwesi<span className="relative inline-block pl-1 text-accent">X</span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-px w-10 bg-accent/60" />
                    <div className="text-[11px] uppercase tracking-[0.26em] text-muted-foreground">
                      Refined identity
                    </div>
                  </div>
                </div>
                <div className="hidden text-right sm:block">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">kwesiX</div>
                </div>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {statusCards.map((card) => (
                  <div
                    key={card.label}
                    className="flex min-h-[8.5rem] flex-col items-center justify-center rounded-2xl border border-border/50 bg-background/40 px-5 py-5 text-center"
                  >
                    <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{card.label}</p>
                    <p className="mt-6 text-2xl font-semibold leading-none tracking-[-0.05em] text-foreground">
                      {card.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="status" className="border-y border-border/40 px-6 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Operating status</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-balance sm:text-5xl">
              Active business. Controlled upgrade cycle.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              This page is here to communicate continuity, not a launch. The business is active, customer access
              remains available, and the platform is being refined in place.
            </p>
          </div>

          <div className="space-y-5">
            <div className="border-t border-border/50 pt-4">
              <p className="text-sm leading-7 text-foreground/88">Core business operations remain active.</p>
            </div>
            <div className="border-t border-border/50 pt-4">
              <p className="text-sm leading-7 text-foreground/88">
                Selected surfaces are being updated for performance, clarity, and consistency.
              </p>
            </div>
            <div className="border-t border-border/50 pt-4">
              <p className="text-sm leading-7 text-foreground/88">
                The public-facing experience is being refreshed without disrupting the underlying operation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-accent">What matters now</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-balance sm:text-5xl">
              Fewer claims. Higher standards.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((item) => (
              <div key={item.title} className="rounded-[1.75rem] border border-border/50 bg-card/30 p-8">
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="border-y border-border/40 px-6 py-24 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Upgrade process</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-balance sm:text-5xl">
              Deliberate steps. Clear progress.
            </h2>
          </div>

          <div className="space-y-10">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="flex gap-6 border-b border-border/40 pb-10 last:border-0 last:pb-0">
                <div className="flex flex-col items-center gap-4 pt-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/60">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                  </div>
                  {idx < processSteps.length - 1 && <div className="h-14 w-px bg-border/50" />}
                </div>
                <div className="pt-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{step.date}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-2 text-sm font-medium text-accent">{step.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] text-balance sm:text-5xl">
            Thanks for your patience.
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We&apos;re refining the experience and will share the updated public view once this cycle is complete.
          </p>
          <div className="mt-10">
            <a
              href="#top"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-10 py-4 text-base font-semibold text-primary-foreground transition hover:opacity-85"
            >
              Contact kwesiX
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/40 px-6 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="mb-3 text-lg font-semibold leading-none tracking-[-0.08em] text-foreground">
                kwesi<span className="text-accent">X</span>
              </p>
              <p className="text-xs leading-6 text-muted-foreground">
                Operating while selected platform upgrades are in progress.
              </p>
            </div>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>Privacy Policy</p>
              <p>Terms of Service</p>
              <p>Security</p>
            </div>
            <div className="text-xs text-muted-foreground sm:text-right">
              <p>&copy; 2025 kwesiX. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
