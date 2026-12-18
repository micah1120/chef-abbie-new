import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { PrivateAgreementLayout } from '@/layouts/PrivateAgreementLayout'
import { BioPage } from '@/pages/BioPage'
import { ContactPage } from '@/pages/ContactPage'
import { EventsPage } from '@/pages/EventsPage'
import { HomePage } from '@/pages/HomePage'
import { AdminBookingsPage } from '@/pages/admin/AdminBookingsPage'
import { AdminContactsPage } from '@/pages/admin/AdminContactsPage'
import { AdminSignupsPage } from '@/pages/admin/AdminSignupsPage'
import { LoginPage } from '@/pages/LoginPage'
import { LogoPage } from '@/pages/LogoPage'
import { MediaPage } from '@/pages/MediaPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { RecipeDetailPage } from '@/pages/RecipeDetailPage'
import { RecipesPage } from '@/pages/RecipesPage'
import { ServiceAgreementPage } from '@/pages/ServiceAgreementPage'

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="login" element={<LoginPage />} />
          <Route path="private-chef-agreement" element={<PrivateAgreementLayout />}>
            <Route index element={<ServiceAgreementPage />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route path="dashboard" element={<AdminLayout />}>
              <Route index element={<Navigate to="bookings" replace />} />
              <Route path="bookings" element={<AdminBookingsPage />} />
              <Route path="contacts" element={<AdminContactsPage />} />
              <Route path="signups" element={<AdminSignupsPage />} />
            </Route>
          </Route>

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