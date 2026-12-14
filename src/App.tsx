import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { BioPage } from '@/pages/BioPage'
import { ContactPage } from '@/pages/ContactPage'
import { EventsPage } from '@/pages/EventsPage'
import { HomePage } from '@/pages/HomePage'
import { LogoPage } from '@/pages/LogoPage'
import { MediaPage } from '@/pages/MediaPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { RecipeDetailPage } from '@/pages/RecipeDetailPage'
import { RecipesPage } from '@/pages/RecipesPage'

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="bio" element={<BioPage />} />
            <Route path="recipes" element={<RecipesPage />} />
            <Route path="recipes/:slug" element={<RecipeDetailPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="about" element={<Navigate to="/bio" replace />} />
            <Route path="menu" element={<Navigate to="/" replace />} />
            <Route path="logo" element={<LogoPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App