import type { Metadata } from 'next'
import { SITE_DESCRIPTION, SITE_URL, PERSON_ID, personLd } from '@/lib/person'

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
}

const homeLd = {
  '@context': 'https://schema.org',
  '@graph': [
    personLd,
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Harshit Singh',
      description: SITE_DESCRIPTION,
      publisher: { '@id': PERSON_ID },
    },
  ],
}

const externalLinkClass =
  'text-accent underline decoration-accent/35 underline-offset-[0.2em] transition-colors hover:text-text hover:decoration-text/45'

export default function HomePage() {
  return (
    <div className="container-page pb-24 pt-12 md:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd) }}
      />
      <section>
        <h1 className="text-[40px] font-bold tracking-tight text-text md:text-[54px]">
          Harshit Singh
        </h1>
        <div className="mt-8 space-y-5 text-[18px] leading-[1.65] text-text/85">
          <p>
            I build infrastructure for AI agents, with a focus on making long-running agent
            work persistent, observable, and recoverable.
          </p>
          <p>
            I currently work on{' '}
            <a
              href="https://github.com/OrchestratorInc/agent-orchestrator"
              target="_blank"
              rel="noopener noreferrer"
              className={externalLinkClass}
            >
              Agent Orchestrator
            </a>{' '}
            at{' '}
            <a
              href="https://orchestrator.inc"
              target="_blank"
              rel="noopener noreferrer"
              className={externalLinkClass}
            >
              Orchestrator Inc
            </a>
            . Outside of that, I study Industrial Engineering and Operations Research at{' '}
            <a
              href="https://www.iitb.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className={externalLinkClass}
            >
              IIT Bombay
            </a>
            .
          </p>
        </div>
      </section>

      <section className="mt-16 md:mt-20" aria-labelledby="selected-work-heading">
        <h2 id="selected-work-heading" className="label">
          Selected Work
        </h2>
        <div className="mt-7 divide-y divide-border">
          <article className="pb-9">
            <h3 className="text-[20px] font-semibold tracking-tight text-text">
              <a
                href="https://github.com/OrchestratorInc/agent-orchestrator"
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
              >
                Agent Orchestrator
              </a>
            </h3>
            <div className="mt-3 space-y-3 text-[17px] leading-[1.6] text-muted">
              <p>
                Agent Orchestrator is a desktop workspace for planning, running, and
                supervising multiple coding agents in parallel.
              </p>
              <p>
                Earlier, I worked on rebuilding its backend and agent execution systems. I
                now work on its User Experience.
              </p>
            </div>
          </article>

          <article className="py-9">
            <h3 className="text-[20px] font-semibold tracking-tight text-text">
              <a
                href="https://github.com/harshitsinghbhandari/iitb"
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
              >
                IITB-CLI
              </a>
            </h3>
            <div className="mt-3 space-y-3 text-[17px] leading-[1.6] text-muted">
              <p>
                IITB-CLI is a simple command-line interface built on top of IIT Bombay’s
                legacy academic portal.
              </p>
              <p>
                I built it to make common academic workflows faster and easier to use
                without navigating through the portal’s dated interface.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
