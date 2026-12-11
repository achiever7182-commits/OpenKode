import { useEffect } from 'react'

const ELEVENLABS_AGENT_ID = 'agent_8101m9jattpjfwyv8cm9wk4t2z0p'
const WIDGET_SCRIPT_SRC = 'https://unpkg.com/@elevenlabs/convai-widget-embed'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'elevenlabs-convai': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          'agent-id': string
        },
        HTMLElement
      >
    }
  }
}

export function ElevenLabsWidget() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (customElements.get('elevenlabs-convai')) return

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${WIDGET_SCRIPT_SRC}"]`,
    )
    if (existing) return

    const script = document.createElement('script')
    script.src = WIDGET_SCRIPT_SRC
    script.async = true
    script.type = 'text/javascript'
    document.body.appendChild(script)
  }, [])

  return <elevenlabs-convai agent-id={ELEVENLABS_AGENT_ID} />
}
