import { Suspense, lazy, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { About } from '../components/sections/About'
import { Automation } from '../components/sections/Automation'
import { FAQ } from '../components/sections/FAQ'
import { KineticStatement } from '../components/sections/KineticStatement'
import { Portfolio } from '../components/sections/Portfolio'
import { Process } from '../components/sections/Process'
import { ScopeBuilder } from '../components/sections/ScopeBuilder'
import { Services } from '../components/sections/Services'
import { TechStack } from '../components/sections/TechStack'
import { WhyOpenKodex } from '../components/sections/WhyOpenKode'
import { InkwellScrollComic } from '../components/ui/inkwell-scroll-comic'
import { KodexHero } from '../components/ui/prisma-hero'
import { XRayLensHero } from '../components/ui/xraylenshero'
import type { ProjectBrief } from '../lib/brief'

const Contact = lazy(() =>
  import('../components/sections/Contact').then((m) => ({
    default: m.Contact,
  })),
)

export function Home() {
  const [searchParams] = useSearchParams()
  const [prefillService, setPrefillService] = useState<string | null>(null)
  const [prefillBrief, setPrefillBrief] = useState<ProjectBrief | null>(null)

  useEffect(() => {
    document.title = 'OpenKodex | Technology and Digital Solutions'
    const srv = searchParams.get('service')
    if (srv) {
      setPrefillService(srv)
      window.setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    }
  }, [searchParams])

  return (
    <>
      <InkwellScrollComic
        height="100svh"
        name="OpenKodex"
        cta={{ label: 'Say hello', href: '#contact' }}
      />
      <XRayLensHero
        eyebrow="Technology and digital solutions studio"
        title="We build the digital systems behind growing businesses."
        hiddenTitle="Engineering solutions that move businesses forward."
        description="Software engineering, digital marketing, creative production and office infrastructure inside one studio."
        primaryCta={{ label: 'Start a project', href: '#contact' }}
        secondaryCta={{ label: 'See our work', href: '#work' }}
        className="border-b border-line"
      />
      <KineticStatement />
      <Services />
      <Automation />
      <ScopeBuilder onSendBrief={(brief) => setPrefillBrief(brief)} />
      <Portfolio />
      <Process />
      <WhyOpenKodex />
      <TechStack />
      <About />
      <FAQ />
      <div className="bg-bg-2 pt-8">
        <KodexHero ctaHref="#contact" />
      </div>
      <Suspense fallback={<div id="contact" className="min-h-[640px] bg-bg-2" />}>
        <Contact
          prefillService={prefillService}
          prefillBrief={prefillBrief}
          onConsumePrefill={() => {
            setPrefillService(null)
            setPrefillBrief(null)
          }}
        />
      </Suspense>
    </>
  )
}
