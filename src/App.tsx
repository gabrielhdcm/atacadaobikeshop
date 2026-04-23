import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AboutSection } from './components/sections/AboutSection'
import { BrandsSection } from './components/sections/BrandsSection'
import { CategoriesSection } from './components/sections/CategoriesSection'
import { HeroSection } from './components/sections/HeroSection'
import { InstagramSection } from './components/sections/InstagramSection'
import { LocationSection } from './components/sections/LocationSection'
import { ProductsSection } from './components/sections/ProductsSection'
import { PromotionsSection } from './components/sections/PromotionsSection'
import { ReasonsSection } from './components/sections/ReasonsSection'
import { CartModal } from './components/ui/CartModal'
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp'

function App() {
  return (
    <div className="relative overflow-x-hidden bg-graphite text-white">
      <Navbar />
      <CartModal />
      <FloatingWhatsApp />

      <main className="pb-12">
        <HeroSection />
        <AboutSection />
        <CategoriesSection />
        <ProductsSection />
        <BrandsSection />
        <PromotionsSection />
        <ReasonsSection />
        <LocationSection />
        <InstagramSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
