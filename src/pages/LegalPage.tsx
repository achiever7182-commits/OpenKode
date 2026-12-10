import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface LegalPageProps {
  type: 'privacy' | 'terms'
}

export default function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy'
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service'

  useEffect(() => {
    document.title = `${title} | OpenKodex`
  }, [title])

  return (
    <section className="section-pad">
      <div className="container-studio max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-2 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>

        <div className="mt-8 rounded-card border border-line bg-surface p-8 shadow-sm sm:p-10">
          <span className="inline-flex rounded-pill bg-violet-soft px-3 py-1 type-mono text-violet uppercase">
            Editable Draft
          </span>
          <h1 className="type-h2 mt-4 text-ink">{title}</h1>
          <p className="type-body mt-4 text-ink-2">
            This is an editable draft template for OpenKodex. Review and finalize
            with your legal counsel before public launch.
          </p>

          <div className="mt-8 space-y-6 border-t border-line pt-6 text-[15px] leading-[1.65] text-ink-2">
            {isPrivacy ? (
              <>
                <div>
                  <h2 className="type-h3 text-ink">1. Information Collected</h2>
                  <p className="mt-2">
                    When you submit the project inquiry form, we collect the
                    details you provide (name, business email, company, country,
                    selected services, budget range, timeline and project brief)
                    solely to respond to your request.
                  </p>
                </div>
                <div>
                  <h2 className="type-h3 text-ink">2. Data Retention &amp; Contact</h2>
                  <p className="mt-2">
                    To request deletion or updates to submitted inquiry data,
                    reach out via the contact details configured on this site.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h2 className="type-h3 text-ink">1. Scope of Information</h2>
                  <p className="mt-2">
                    Materials on this website describe OpenKodex&apos;s services and
                    capabilities. Project scopes, timelines and commercial terms
                    are agreed separately in a written client proposal.
                  </p>
                </div>
                <div>
                  <h2 className="type-h3 text-ink">2. Concept Projects</h2>
                  <p className="mt-2">
                    Portfolio entries marked CONCEPT represent internal design
                    and architecture studies rather than client engagements.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
