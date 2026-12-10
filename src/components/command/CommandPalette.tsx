import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Copy, Moon, Search, Sun } from 'lucide-react'
import { FAQ_ITEMS } from '../../data/faq'
import { PROJECTS } from '../../data/projects'
import { SERVICES } from '../../data/services'
import { SITE_CONTACT } from '../../data/site'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/utils'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../ui/Dialog'
import { useToast } from '../ui/ToastProvider'

interface CommandItem {
  id: string
  group: 'Action' | 'Section' | 'Service' | 'Work' | 'FAQ'
  label: string
  hint?: string
  onSelect: () => void
}

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const { showToast } = useToast()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
    }
  }, [open])

  const goHash = (hash: string) => {
    onOpenChange(false)
    if (window.location.pathname !== '/') {
      navigate(`/${hash}`)
      return
    }
    const id = hash.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const allItems = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: 'act-theme',
        group: 'Action',
        label: theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode',
        hint: 'Theme',
        onSelect: () => {
          toggleTheme()
          onOpenChange(false)
        },
      },
      {
        id: 'act-contact',
        group: 'Action',
        label: 'Open contact inquiry form',
        hint: 'Jump',
        onSelect: () => goHash('#contact'),
      },
    ]

    if (SITE_CONTACT.email) {
      actions.push({
        id: 'act-copy-email',
        group: 'Action',
        label: `Copy email (${SITE_CONTACT.email})`,
        hint: 'Clipboard',
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(SITE_CONTACT.email)
            showToast('Email copied to clipboard.', 'success')
          } catch {
            showToast('Could not copy email.', 'error')
          }
          onOpenChange(false)
        },
      })
    }

    const sections: CommandItem[] = [
      { id: 'sec-services', group: 'Section', label: 'Services', onSelect: () => goHash('#services') },
      { id: 'sec-automation', group: 'Section', label: 'Automation', onSelect: () => goHash('#automation') },
      { id: 'sec-scope', group: 'Section', label: 'Project Scope Builder', onSelect: () => goHash('#scope-builder') },
      { id: 'sec-work', group: 'Section', label: 'Selected Work', onSelect: () => goHash('#work') },
      { id: 'sec-process', group: 'Section', label: 'Process', onSelect: () => goHash('#process') },
      { id: 'sec-about', group: 'Section', label: 'About OpenKodex', onSelect: () => goHash('#about') },
      { id: 'sec-faq', group: 'Section', label: 'FAQ', onSelect: () => goHash('#faq') },
    ]

    const services: CommandItem[] = SERVICES.map((s) => ({
      id: `srv-${s.id}`,
      group: 'Service',
      label: s.title,
      hint: s.pillar,
      onSelect: () => {
        onOpenChange(false)
        navigate(`/services/${s.id}`)
      },
    }))

    const projects: CommandItem[] = PROJECTS.map((p) => ({
      id: `wrk-${p.id}`,
      group: 'Work',
      label: p.title,
      hint: p.isConcept ? 'CONCEPT' : 'REAL WORK',
      onSelect: () => {
        onOpenChange(false)
        navigate(`/work/${p.id}`)
      },
    }))

    const faqs: CommandItem[] = FAQ_ITEMS.map((f) => ({
      id: `faq-${f.id}`,
      group: 'FAQ',
      label: f.question,
      onSelect: () => goHash('#faq'),
    }))

    return [...actions, ...sections, ...services, ...projects, ...faqs]
  }, [theme, toggleTheme, navigate, onOpenChange, showToast])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems.slice(0, 12)
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)),
    )
  }, [allItems, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      )
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault()
      filtered[activeIndex].onSelect()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl overflow-hidden rounded-card border-line bg-surface p-0">
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <DialogDescription className="sr-only">
          Search services, projects, sections, FAQ, and actions.
        </DialogDescription>

        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 pr-14">
          <Search className="h-4 w-4 shrink-0 text-ink-2" aria-hidden="true" />
          <input
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls="command-listbox"
            aria-activedescendant={
              filtered[activeIndex] ? `cmd-${filtered[activeIndex].id}` : undefined
            }
            aria-label="Search OpenKodex"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search services, projects, FAQ, or actions..."
            autoFocus
            className="w-full bg-transparent text-[15px] text-ink placeholder:text-ink-2 focus:outline-none"
          />
        </div>

        <ul
          id="command-listbox"
          role="listbox"
          aria-label="Search results"
          className="max-h-80 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-[14px] text-ink-2">
              No matching results.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex
              return (
                <li
                  key={item.id}
                  id={`cmd-${item.id}`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.onSelect}
                    className={cn(
                      'flex min-h-[44px] w-full items-center justify-between rounded-control px-3 py-2 text-left text-[14px] transition-colors',
                      isSelected
                        ? 'bg-violet-soft text-ink'
                        : 'text-ink hover:bg-surface-2',
                    )}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      {item.id === 'act-theme' ? (
                        theme === 'dark' ? (
                          <Sun className="h-4 w-4 text-violet" aria-hidden="true" />
                        ) : (
                          <Moon className="h-4 w-4 text-violet" aria-hidden="true" />
                        )
                      ) : item.id === 'act-copy-email' ? (
                        <Copy className="h-4 w-4 text-violet" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5 text-ink-2" aria-hidden="true" />
                      )}
                      <span className="truncate font-medium">{item.label}</span>
                    </span>
                    <span className="type-mono ml-3 shrink-0 text-ink-2">
                      {item.hint ?? item.group}
                    </span>
                  </button>
                </li>
              )
            })
          )}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
