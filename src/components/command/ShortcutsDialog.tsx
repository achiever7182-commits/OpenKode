import { useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/Dialog'

const SHORTCUTS = [
  { keys: 'Cmd / Ctrl + K', action: 'Open command palette' },
  { keys: '?', action: 'Toggle keyboard shortcuts' },
  { keys: 'Esc', action: 'Close open dialog or menu' },
  { keys: 'Up / Down', action: 'Navigate command results' },
  { keys: 'Enter', action: 'Activate selected item' },
]

export function ShortcutsDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      if (isInput) return

      if (e.key === '?') {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-card border-line bg-surface">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcuts</DialogTitle>
          <DialogDescription>
            Quick navigation across OpenKodex.
          </DialogDescription>
        </DialogHeader>

        <dl className="mt-4 divide-y divide-line border-t border-b border-line">
          {SHORTCUTS.map((s) => (
            <div key={s.keys} className="flex items-center justify-between py-3">
              <dt className="type-small text-ink-2">{s.action}</dt>
              <dd className="type-mono rounded-sm border border-line bg-surface-2 px-2 py-1 text-ink">
                {s.keys}
              </dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  )
}
