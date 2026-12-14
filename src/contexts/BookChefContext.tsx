import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { BookChefModal } from '@/components/booking/BookChefModal'

type BookChefContextValue = {
  open: boolean
  openBooking: () => void
  closeBooking: () => void
}

const BookChefContext = createContext<BookChefContextValue | null>(null)

export function BookChefProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  const openBooking = useCallback(() => setOpen(true), [])
  const closeBooking = useCallback(() => setOpen(false), [])

  const value = useMemo(
    () => ({ open, openBooking, closeBooking }),
    [open, openBooking, closeBooking],
  )

  return (
    <BookChefContext.Provider value={value}>
      {children}
      <BookChefModal open={open} onOpenChange={setOpen} />
    </BookChefContext.Provider>
  )
}

export function useBookChef() {
  const ctx = useContext(BookChefContext)
  if (!ctx) {
    throw new Error('useBookChef must be used within BookChefProvider')
  }
  return ctx
}