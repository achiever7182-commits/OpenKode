import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('OpenKodex boundary caught error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-bg px-6 text-ink">
          <div className="max-w-md rounded-card border border-line bg-surface p-8 text-center shadow-sm">
            <p className="type-mono text-violet">ERROR</p>
            <h1 className="type-h3 mt-3">Something went wrong.</h1>
            <p className="type-small mt-2 text-ink-2">
              Please reload the page to restore the application.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-control bg-violet px-5 text-[14px] font-medium text-white hover:bg-violet-deep"
            >
              Reload page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
