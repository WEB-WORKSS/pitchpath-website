import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout.jsx'
import { ErrorBoundary } from './components/ui/ErrorBoundary.jsx'
import Home from './pages/Home.jsx'
import Product from './pages/Product.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Solutions from './pages/Solutions.jsx'
import Technology from './pages/Technology.jsx'
import Security from './pages/Security.jsx'
import Pricing from './pages/Pricing.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import { Privacy, Terms } from './pages/Legal.jsx'
import NotFound from './pages/NotFound.jsx'
import DemoLayout from './pages/demo/DemoLayout.jsx'
import { DemoActivity, DemoOverview, DemoPlanner, DemoPlayer, DemoPlayers, DemoTestingDay } from './pages/demo/DemoPages.jsx'

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="product" element={<Product />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="technology" element={<Technology />} />
          <Route path="security" element={<Security />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="demo" element={<DemoLayout />}>
            <Route index element={<DemoOverview />} />
            <Route path="players" element={<DemoPlayers />} />
            <Route path="players/:id" element={<DemoPlayer />} />
            <Route path="testing-day" element={<DemoTestingDay />} />
            <Route path="planner" element={<DemoPlanner />} />
            <Route path="activity" element={<DemoActivity />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  )
}
