import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'

export function MobileStickyCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 lg:hidden">
      <a
        href="#contact"
        className="inline-flex h-11 items-center gap-2 rounded-pill bg-violet px-5 text-[14px] font-medium text-white shadow-md hover:bg-violet-deep"
      >
        <span>Start a project</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  )
}
