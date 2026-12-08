import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  HERO_SHOWCASE_BRANDS,
  type PageRoute,
} from './data/simbaOriginalData';
import {
  LUX_EASE,
  ScrollReadingBar,
} from './components/motion/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SimbaCommercialHero } from './components/SimbaCommercialHero';
import { SimbaMenuShowcase } from './components/SimbaMenuShowcase';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesAndBrands } from './components/CapabilitiesAndBrands';
import { ManufacturingSection } from './components/ManufacturingSection';
import { ProductionProcess } from './components/ProductionProcess';
import { QualitySection } from './components/QualitySection';
import { HeritageAndVision } from './components/HeritageAndVision';
import { FacilityGallery } from './components/FacilityGallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  AboutPageView,
  BrandsPageView,
  CareersPageView,
  ContactPageView,
  ManufacturingPageView,
  QualityPageView,
} from './components/SubPages';

export function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [activeHeroBrandIdx, setActiveHeroBrandIdx] = useState(0);

  const navigateTo = (page: PageRoute) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeHeroBrand =
    HERO_SHOWCASE_BRANDS[activeHeroBrandIdx] ?? HERO_SHOWCASE_BRANDS[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F7F4ED] text-[#141517]">
        <ScrollReadingBar />
        <Navbar activePage={activePage} onNavigate={navigateTo} />

        <main>
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div
                key="page-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: LUX_EASE }}
              >
                <SimbaCommercialHero
                  onNavigate={navigateTo}
                  activeBrandIndex={activeHeroBrandIdx}
                  onChangeBrandIndex={setActiveHeroBrandIdx}
                  onScrollToMenu={() =>
                    document
                      .getElementById('brands')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                />

                <SimbaMenuShowcase
                  onSelectHeroBrand={setActiveHeroBrandIdx}
                  onNavigate={navigateTo}
                  activeHeroBrandId={activeHeroBrand?.id}
                />

                <AboutSection onNavigate={navigateTo} />
                <CapabilitiesAndBrands
                  onNavigate={navigateTo}
                  showCapabilities
                  showPortfolio={false}
                />
                <ManufacturingSection onNavigate={navigateTo} />
                <ProductionProcess />
                <QualitySection />
                <HeritageAndVision onNavigate={navigateTo} />
                <FacilityGallery />
                <ContactSection />
              </motion.div>
            )}

            {activePage === 'about' && (
              <motion.div
                key="page-about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: LUX_EASE }}
              >
                <AboutPageView onNavigate={navigateTo} />
              </motion.div>
            )}

            {activePage === 'brands' && (
              <motion.div
                key="page-brands"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: LUX_EASE }}
              >
                <BrandsPageView onNavigate={navigateTo} />
              </motion.div>
            )}

            {activePage === 'manufacturing' && (
              <motion.div
                key="page-manufacturing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: LUX_EASE }}
              >
                <ManufacturingPageView onNavigate={navigateTo} />
              </motion.div>
            )}

            {activePage === 'quality' && (
              <motion.div
                key="page-quality"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: LUX_EASE }}
              >
                <QualityPageView onNavigate={navigateTo} />
              </motion.div>
            )}

            {activePage === 'careers' && (
              <motion.div
                key="page-careers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: LUX_EASE }}
              >
                <CareersPageView onNavigate={navigateTo} />
              </motion.div>
            )}

            {activePage === 'contact' && (
              <motion.div
                key="page-contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: LUX_EASE }}
              >
                <ContactPageView onNavigate={navigateTo} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateTo} />
      </div>
    </MotionConfig>
  );
}

export default App;
