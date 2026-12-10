import { SERVICES } from '../../data/services'

export function ServiceMarquee() {
  const items = [...SERVICES, ...SERVICES]

  return (
    <section
      aria-label="Service disciplines"
      className="group flex h-44 w-full items-center overflow-hidden border-b border-line bg-[#0B0B0D] select-none md:h-56"
    >
      <div className="animate-marquee items-center gap-12 pr-12 whitespace-nowrap">
        {items.map((service, idx) => (
          <span
            key={`${service.id}-${idx}`}
            className="inline-flex items-center gap-12"
          >
            <span
              className="font-serif text-[clamp(2.5rem,1.8rem+3vw,4.75rem)] italic leading-none tracking-[-0.02em]"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(244, 244, 245, 0.38)',
              }}
            >
              {service.title}
            </span>
            <span className="h-2 w-2 rounded-full bg-violet" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  )
}
