import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import { Drawer, IconButton } from '@mui/material'
import { Suspense, lazy, useState } from 'react'
import { Navigate, NavLink, Route, Routes } from 'react-router-dom'

import { ProtectedAdminRoute } from '@/features/admin-auth/ui/ProtectedAdminRoute'
import { ThemeToggle } from '@/shared/ui/ThemeToggle/ThemeToggle'
import { PropertyCardSkeleton } from '@/shared/ui/Skeletons/PropertyCardSkeleton'

const HomePage = lazy(() => import('@/pages/home').then((module) => ({ default: module.HomePage })))
const ListingPage = lazy(() => import('@/pages/listing').then((module) => ({ default: module.ListingPage })))
const PropertyDetailsPage = lazy(() =>
  import('@/pages/property-details').then((module) => ({ default: module.PropertyDetailsPage })),
)
const ContactPage = lazy(() => import('@/pages/contact').then((module) => ({ default: module.ContactPage })))
const AdminLoginPage = lazy(() => import('@/pages/admin-login').then((module) => ({ default: module.AdminLoginPage })))
const AdminPropertiesPage = lazy(() =>
  import('@/pages/admin-properties').then((module) => ({ default: module.AdminPropertiesPage })),
)

const navigationItems = [
  { to: '/', label: 'Home' },
  { to: '/listing', label: 'Listing' },
  { to: '/contact', label: 'Contact' },
]

function AppNavigation({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-5 md:flex-row md:items-center">
      {navigationItems.map((item) => (
        <NavLink
          key={item.to}
          className={({ isActive }) =>
            `luxury-link text-sm uppercase tracking-[0.28em] ${
              isActive ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'
            }`
          }
          to={item.to}
          onClick={onNavigate}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[color:color-mix(in_srgb,var(--color-background)_86%,transparent)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3 md:px-8 md:py-4">
          <NavLink className="text-lg font-semibold uppercase tracking-[0.45em] text-[var(--color-text-primary)]" to="/">
            Luxe Estates
          </NavLink>

          <div className="hidden items-center gap-6 md:flex">
            <AppNavigation />
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <IconButton aria-label="Open navigation menu" onClick={() => setMobileMenuOpen(true)}>
              <MenuRoundedIcon />
            </IconButton>
          </div>
        </div>
      </header>

      <Drawer anchor="right" open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
        <div className="min-w-[260px] bg-[var(--color-background)] p-8">
          <AppNavigation onNavigate={() => setMobileMenuOpen(false)} />
        </div>
      </Drawer>

      <main className="mx-auto max-w-[1440px] px-5 py-6 md:px-8 md:py-8">
        <Suspense fallback={<PropertyCardSkeleton />}>
          <Routes>
            <Route element={<HomePage />} path="/" />
            <Route element={<ListingPage />} path="/listing" />
            <Route element={<PropertyDetailsPage />} path="/properties/:slug" />
            <Route element={<ContactPage />} path="/contact" />
            <Route element={<AdminLoginPage />} path="/admin/login" />
            <Route element={<Navigate replace to="/admin/properties" />} path="/admin" />
            <Route
              element={
                <ProtectedAdminRoute>
                  <AdminPropertiesPage />
                </ProtectedAdminRoute>
              }
              path="/admin/properties"
            />
          </Routes>
        </Suspense>
      </main>

      <footer className="border-t border-[var(--color-border)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-8 text-sm text-[var(--color-text-secondary)] md:flex-row md:items-center md:justify-between md:px-8">
          <p>Curated real estate collection powered by Supabase.</p>
          <p>Luxury catalog experience with dark mode, SEO, and client-side filtering.</p>
        </div>
      </footer>
    </div>
  )
}

export function AppRouter() {
  return <AppLayout />
}
