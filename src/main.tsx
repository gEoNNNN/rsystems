import { StrictMode, lazy, Suspense, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

import './index.css'
import App, { CookieConsent } from './App.tsx'
import ChatBot from './components/ChatBot.tsx'
import { AuthProvider } from './components/AuthContext.tsx'
import { ContentProvider, AdminBar } from './components/ContentContext.tsx'

function FbPageView() {
  const location = useLocation()
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'PageView')
    }
  }, [location.pathname])
  return null
}

const Demo               = lazy(() => import('./components/Demo.tsx'))
const RestaurantPage     = lazy(() => import('./components/RestaurantPage.tsx'))
const FrontOfHousePage   = lazy(() => import('./components/FrontOfHousePage.tsx'))
const IntegrationsPage   = lazy(() => import('./components/IntegrationsPage.tsx'))
const PricingPage        = lazy(() => import('./components/PricingPage.tsx'))
const BlogPage           = lazy(() => import('./components/BlogPage.tsx'))
const BlogArticlePage    = lazy(() => import('./components/BlogArticlePage.tsx'))
const AboutPage          = lazy(() => import('./components/AboutPage.tsx'))
const ProductCategoryPage = lazy(() => import('./components/ProductCategoryPage.tsx'))
const ProductDetailPage  = lazy(() => import('./components/ProductDetailPage.tsx'))
const MagazinPage        = lazy(() => import('./components/MagazinPage.tsx'))
const ParteneriPage      = lazy(() => import('./components/ParteneriPage.tsx'))
const TermsPage          = lazy(() => import('./components/TermsPage.tsx'))
const PrivacyPage        = lazy(() => import('./components/PrivacyPage.tsx'))
const CookiePage         = lazy(() => import('./components/CookiePage.tsx'))
const AdminPage          = lazy(() => import('./components/AdminPage.tsx'))
const AdminLogsPage      = lazy(() => import('./components/AdminLogsPage.tsx'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <AuthProvider>
      <ContentProvider>
      <BrowserRouter>
        <FbPageView />
        <Suspense fallback={null}>
          <Routes>
          <Route path="/" element={<App />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/cafenea"         element={<RestaurantPage />} />
          <Route path="/bar"             element={<RestaurantPage />} />
          <Route path="/fast-food"       element={<RestaurantPage />} />
          <Route path="/livrare"         element={<RestaurantPage />} />
          <Route path="/restaurant"      element={<RestaurantPage />} />
          <Route path="/sala-evenimente" element={<RestaurantPage />} />
          <Route path="/front-of-house" element={<FrontOfHousePage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/preturi" element={<PricingPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/despre" element={<AboutPage />} />
          <Route path="/produse/:categorySlug/:productSlug" element={<ProductDetailPage />} />
          <Route path="/produse/:slug" element={<ProductCategoryPage />} />
          <Route path="/magazin" element={<MagazinPage />} />
          <Route path="/devino-partener" element={<ParteneriPage />} />
          <Route path="/termeni" element={<TermsPage />} />
          <Route path="/confidentialitate" element={<PrivacyPage />} />
          <Route path="/politica-cookieuri" element={<CookiePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/loguri" element={<AdminLogsPage />} />
        </Routes>
      </Suspense>
      <CookieConsent />
      <AdminBar />
      <ChatBot />
    </BrowserRouter>
      </ContentProvider>
      </AuthProvider>
    </HelmetProvider>
  </StrictMode>
)
