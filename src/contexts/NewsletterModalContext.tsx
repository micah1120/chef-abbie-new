import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

import { NewsletterSignupModal } from '@/components/bon/NewsletterSignupModal'

type NewsletterModalContextValue = {
  openNewsletter: () => void
}

const NewsletterModalContext = createContext<NewsletterModalContextValue | null>(
  null,
)

export function NewsletterModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  const value = useMemo(
    () => ({
      openNewsletter: () => setOpen(true),
    }),
    [],
  )

  return (
    <NewsletterModalContext.Provider value={value}>
      {children}
      <NewsletterSignupModal open={open} onOpenChange={setOpen} />
    </NewsletterModalContext.Provider>
  )
}

export function useNewsletterModal() {
  const ctx = useContext(NewsletterModalContext)
  if (!ctx) {
    throw new Error('useNewsletterModal must be used within NewsletterModalProvider')
  }
  return ctx
}