import { ENGAGEMENT_MODELS, WHY_OPENKODEX } from '../../data/site'
import { Reveal } from '../ui/MotionPrimitives'

export function WhyOpenKodex() {
  return (
    <section
      aria-labelledby="why-heading"
      className="border-b border-line bg-surface-2/30 section-pad"
    >
      <div className="container-studio">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="type-mono text-violet uppercase">
                Why OpenKodexx &amp; Engagement
              </span>
              <h2 id="why-heading" className="type-h2 mt-3 text-ink">
                Direct collaboration,{' '}
                <em className="font-serif italic font-normal text-violet">
                  built to last.
                </em>
              </h2>
            </div>

            {/* Brand message accent tile */}
            <div className="rounded-card border border-violet/30 bg-violet-soft px-6 py-4 lg:max-w-sm">
              <p className="text-[15px] font-medium leading-[1.5] text-ink">
                Engineering Digital Solutions That Move Businesses Forward.
              </p>
            </div>
          </div>

          {/* Bento Grid: 4 Reasons + 3 Engagement Models */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {WHY_OPENKODEX.map((item, idx) => (
              <div
                key={item.number}
                className={
                  idx === 0 || idx === 3
                    ? 'rounded-card border border-line bg-surface p-8 shadow-sm md:col-span-7'
                    : 'rounded-card border border-line bg-surface p-8 shadow-sm md:col-span-5'
                }
              >
                <span className="font-mono text-[28px] font-semibold leading-none text-violet">
                  {item.number}
                </span>
                <h3 className="type-h3 mt-4 text-ink">{item.title}</h3>
                <p className="type-body mt-2 max-w-[48ch] text-ink-2">
                  {item.description}
                </p>
              </div>
            ))}

            {ENGAGEMENT_MODELS.map((model) => (
              <article
                key={model.id}
                className="flex flex-col justify-between rounded-card border border-line bg-surface p-7 shadow-sm md:col-span-4"
              >
                <div>
                  <span className="type-mono text-cyan uppercase">Engagement</span>
                  <h3 className="type-h3 mt-2 text-ink">{model.title}</h3>
                  <dl className="mt-5 space-y-3 border-t border-line pt-4">
                    <div>
                      <dt className="type-mono text-violet uppercase">What it is</dt>
                      <dd className="type-small mt-1 text-ink-2">{model.whatItIs}</dd>
                    </div>
                    <div>
                      <dt className="type-mono text-violet uppercase">Good for</dt>
                      <dd className="type-small mt-1 text-ink-2">{model.goodFor}</dd>
                    </div>
                    <div>
                      <dt className="type-mono text-violet uppercase">How we work</dt>
                      <dd className="type-small mt-1 text-ink-2">{model.howWeWork}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
