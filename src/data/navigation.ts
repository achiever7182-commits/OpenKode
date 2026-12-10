export interface NavItem {
  label: string
  href: string
  id: string
}

export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '/#services', id: 'services' },
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Process', href: '/#process', id: 'process' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'FAQ', href: '/#faq', id: 'faq' },
]

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/#hero', id: 'hero' },
  { label: 'Services', href: '/#services', id: 'services' },
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Process', href: '/#process', id: 'process' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'FAQ', href: '/#faq', id: 'faq' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
]
