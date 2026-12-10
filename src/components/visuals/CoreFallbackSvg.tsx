import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SERVICES } from '../../data/services'

const RING_NODES = [
  { id: 'web-development', x: 165, y: 120, label: '01 WEB' },
  { id: 'app-development', x: 335, y: 120, label: '02 APP' },
  { id: 'cloud-services', x: 115, y: 215, label: '03 CLOUD' },
  { id: 'artificial-intelligence', x: 385, y: 215, label: '04 AI' },
  { id: 'digital-marketing', x: 160, y: 310, label: '05 MKT' },
  { id: 'graphic-designing', x: 340, y: 310, label: '06 DSN' },
  { id: 'video-production', x: 250, y: 80, label: '07 VID' },
  { id: 'business-transformation', x: 155, y: 390, label: '08 OPS' },
  { id: 'hardware-networking', x: 345, y: 390, label: '09 NET' },
]

export function CoreFallbackSvg() {
  const [activeId, setActiveId] = useState('web-development')
  const navigate = useNavigate()
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0]

  return (
    <div className="relative rounded-card border border-line bg-surface p-5 shadow-md">
      <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
        <span className="type-mono text-ink-2">OPENKODEX CORE · 2D</span>
        <span className="type-mono text-cyan">ONLINE</span>
      </div>

      <svg viewBox="0 0 500 450" className="h-auto w-full select-none" role="img" aria-label="OpenKodex Core system diagram">
        <circle cx="250" cy="235" r="165" stroke="var(--color-line)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
        <circle cx="250" cy="235" r="108" stroke="var(--color-line)" strokeWidth="1" fill="none" />
        <circle cx="250" cy="235" r="24" fill="var(--color-violet-soft)" stroke="var(--color-violet)" strokeWidth="1.5" />

        {RING_NODES.map((node) => {
          const isActive = node.id === activeId
          return (
            <g key={node.id}>
              <line
                x1="250"
                y1="235"
                x2={node.x}
                y2={node.y}
                stroke={isActive ? 'var(--color-violet)' : 'var(--color-line)'}
                strokeWidth={isActive ? 1.75 : 1}
              />
              <g
                transform={`translate(${node.x}, ${node.y})`}
                onMouseEnter={() => setActiveId(node.id)}
                onClick={() => {
                  setActiveId(node.id)
                  navigate(`/services/${node.id}`)
                }}
                tabIndex={0}
                role="button"
                aria-label={node.label}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x="-38"
                  y="-16"
                  width="76"
                  height="32"
                  rx="8"
                  fill={isActive ? 'var(--color-violet)' : 'var(--color-surface-2)'}
                  stroke={isActive ? 'var(--color-violet-glow)' : 'var(--color-line)'}
                />
                <text
                  y="4"
                  textAnchor="middle"
                  fill={isActive ? '#FFFFFF' : 'var(--color-ink)'}
                  fontFamily="Geist Mono, monospace"
                  fontSize="12"
                  fontWeight="500"
                >
                  {node.label}
                </text>
              </g>
            </g>
          )
        })}
      </svg>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-control border border-line bg-surface-2 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold text-ink">
            NODE {activeService.index} / {activeService.title}
          </p>
          <p className="truncate text-[13px] text-ink-2">{activeService.summary}</p>
        </div>
        <span className="type-mono shrink-0 text-violet">{activeService.pillar}</span>
      </div>
    </div>
  )
}
