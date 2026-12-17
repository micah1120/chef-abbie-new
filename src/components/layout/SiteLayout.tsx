import { Outlet } from 'react-router-dom'

import { Header } from '@/components/layout/Header'
import { RouteScrollReset } from '@/components/layout/RouteScrollReset'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { BookChefProvider } from '@/contexts/BookChefContext'
import { NewsletterModalProvider } from '@/contexts/NewsletterModalContext'
import { RecipeModalProvider } from '@/contexts/RecipeModalContext'

export function SiteLayout() {
  return (
    <BookChefProvider>
      <NewsletterModalProvider>
      <RecipeModalProvider>
      <div className="flex min-h-svh flex-col">
        <RouteScrollReset />
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <ScrollToTop />
      </div>
      </RecipeModalProvider>
      </NewsletterModalProvider>
    </BookChefProvider>
  )
}