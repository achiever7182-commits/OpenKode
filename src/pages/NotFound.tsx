import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found | OpenKodex'
  }, [])

  return (
    <section className="flex min-h-[65vh] items-center section-pad">
      <div className="container-studio">
        <div className="max-w-lg rounded-card border border-line bg-surface p-8 shadow-sm sm:p-10">
          <span className="type-mono text-violet">404</span>
          <h1 className="type-h2 mt-3 text-ink">Page not found.</h1>
          <p className="type-body mt-3 text-ink-2">
            The route you requested does not exist or has moved.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-control bg-violet px-5 text-[14px] font-medium text-white hover:bg-violet-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return home</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
