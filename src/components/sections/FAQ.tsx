import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_ITEMS } from '../../data/faq'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/MotionPrimitives'

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-line section-pad"
    >
      <div className="container-studio">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="type-mono text-violet uppercase">FAQ</span>
              <h2 id="faq-heading" className="type-h2 mt-3 text-ink">
                Common{' '}
                <em className="font-serif italic font-normal text-violet">
                  questions.
                </em>
              </h2>
            </div>

            <div className="divide-y divide-line border-t border-b border-line lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id
                const panelId = `faq-panel-${item.id}`
                return (
                  <div key={item.id} className="py-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenId((prev) => (prev === item.id ? null : item.id))
                      }
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3 text-left text-[17px] font-medium text-ink transition-colors hover:text-violet"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 text-ink-2 transition-transform duration-200',
                          isOpen && 'rotate-180 text-violet',
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={panelId}
                      className={cn(
                        'grid transition-[grid-template-rows] duration-200 ease-editorial',
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="type-body pb-4 max-w-[62ch] text-ink-2">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
