import { TECH_STACK } from '../../data/stack'
import { Reveal } from '../ui/MotionPrimitives'

export function TechStack() {
  return (
    <section aria-labelledby="stack-heading" className="border-b border-line section-pad">
      <div className="container-studio">
        <Reveal>
          <div className="mb-12">
            <span className="type-mono text-violet uppercase">Tools &amp; Stack</span>
            <h2 id="stack-heading" className="type-h2 mt-3 text-ink">
              Tech we{' '}
              <em className="font-serif italic font-normal text-violet">
                work with.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="rounded-card border border-line bg-surface p-6 shadow-sm"
              >
                <h3 className="type-mono text-ink-2 uppercase">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-pill border border-line bg-surface-2 px-3 py-1 text-[13px] font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
