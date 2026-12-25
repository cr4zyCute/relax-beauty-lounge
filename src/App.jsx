import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SpotlightAndServicesSection } from './components/SpotlightAndServicesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ReviewSection } from './components/ReviewSection';
import { BookingRibbonSection } from './components/BookingRibbonSection';
import { CuratedMenuPage } from './components/CuratedMenuPage';
import { TreatmentDetailPage } from './components/TreatmentDetailPage';
import { BookingPage } from './components/BookingPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { ReviewsPage } from './components/ReviewsPage';
import { Footer } from './components/Footer';
import { TREATMENT_MENU } from './data/heroData';

export default function App() {
  // Pages: 'home' | 'curated-menu' | 'treatment-detail' | 'booking' | 'about' | 'contact' | 'reviews'
  const [activePage, setActivePage] = useState('home');
  const [activeNav, setActiveNav] = useState('Home');
  const [menuCategory, setMenuCategory] = useState('all');
  const [selectedTreatment, setSelectedTreatment] = useState(TREATMENT_MENU[0]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [externalSlideIndex, setExternalSlideIndex] = useState(null);

  const navigateToHome = () => {
    setActivePage('home');
    setActiveNav('Home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCuratedMenu = (category = 'all', navLabel = 'Treatment menu') => {
    setMenuCategory(category);
    setActivePage('curated-menu');
    setActiveNav(navLabel);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToTreatmentDetail = (treatment) => {
    setSelectedTreatment(treatment);
    setSelectedPackage(null);
    setActivePage('treatment-detail');
    setActiveNav('Treatment menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBooking = (treatment = null, pkg = null) => {
    if (treatment) {
      setSelectedTreatment(treatment);
      setSelectedPackage(pkg || treatment.packages?.[0] || null);
    }
    setActivePage('booking');
    setActiveNav('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToAbout = () => {
    setActivePage('about');
    setActiveNav('About us');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToContact = () => {
    setActivePage('contact');
    setActiveNav('Contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToReviews = () => {
    setActivePage('reviews');
    setActiveNav('Reviews');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNav = (item) => {
    if (item.action === 'home') {
      navigateToHome();
    } else if (item.action === 'menu') {
      navigateToCuratedMenu(item.category || 'all', item.label);
    } else if (item.action === 'about') {
      navigateToAbout();
    } else if (item.action === 'reviews') {
      navigateToReviews();
    } else if (item.action === 'contact') {
      navigateToContact();
    }
  };

  const handleSelectFeature = (card) => {
    navigateToCuratedMenu(card.categoryKey || 'all', 'Treatment menu');
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#181A18] flex flex-col">
      <Navbar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        onOpenBooking={() => navigateToBooking(selectedTreatment || TREATMENT_MENU[0])}
      />

      <main key={`${activePage}-${selectedTreatment?.id || 'root'}`} className="relative z-0 flex-1 w-full page-transition-enter">
        {activePage === 'home' && (
          <>
            <HeroSection
              onSelectFeature={handleSelectFeature}
              externalSlideIndex={externalSlideIndex}
              onSlideChange={(idx) => setExternalSlideIndex(idx)}
            />

            <SpotlightAndServicesSection
              onNavigateCuratedMenu={(cat) => navigateToCuratedMenu(cat, 'Treatment menu')}
              onSelectService={navigateToTreatmentDetail}
              onBookService={(svc) => navigateToBooking(svc, svc.packages?.[0])}
            />

            <AboutSection
              onNavigateAbout={navigateToAbout}
              onNavigateBooking={() => navigateToBooking(TREATMENT_MENU[0])}
            />

            <ContactSection
              onNavigateContact={navigateToContact}
              onNavigateBooking={() => navigateToBooking(TREATMENT_MENU[0])}
            />

            <ReviewSection onNavigateReviews={navigateToReviews} />

            <BookingRibbonSection
              onNavigateBooking={() => navigateToBooking(TREATMENT_MENU[0])}
            />
          </>
        )}

        {activePage === 'curated-menu' && (
          <CuratedMenuPage
            initialCategory={menuCategory}
            onBackHome={navigateToHome}
            onSelectService={navigateToTreatmentDetail}
            onBookService={(svc) => navigateToBooking(svc, svc.packages?.[0])}
            onOpenBooking={() => navigateToBooking(selectedTreatment || TREATMENT_MENU[0])}
          />
        )}

        {activePage === 'treatment-detail' && (
          <TreatmentDetailPage
            treatment={selectedTreatment}
            onBackHome={navigateToHome}
            onBackMenu={() => navigateToCuratedMenu(menuCategory, 'Treatment menu')}
            onSelectTreatment={navigateToTreatmentDetail}
            onBookTreatment={(treatment, pkg) => navigateToBooking(treatment, pkg)}
          />
        )}

        {activePage === 'booking' && (
          <BookingPage
            initialTreatment={selectedTreatment}
            initialPackage={selectedPackage}
            onBackHome={navigateToHome}
            onBackMenu={() => navigateToCuratedMenu(menuCategory, 'Treatment menu')}
            onViewTreatment={navigateToTreatmentDetail}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onBackHome={navigateToHome}
            onNavigateMenu={() => navigateToCuratedMenu('all', 'Treatment menu')}
            onNavigateBooking={() => navigateToBooking(TREATMENT_MENU[0])}
            onNavigateContact={navigateToContact}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage
            onBackHome={navigateToHome}
            onNavigateBooking={() => navigateToBooking(TREATMENT_MENU[0])}
          />
        )}

        {activePage === 'reviews' && (
          <ReviewsPage
            onBackHome={navigateToHome}
            onNavigateBooking={() => navigateToBooking(TREATMENT_MENU[0])}
          />
        )}
      </main>

      <Footer
        onNavigateHome={navigateToHome}
        onNavigateMenu={(cat) => navigateToCuratedMenu(cat, 'Treatment menu')}
        onNavigateAbout={navigateToAbout}
        onNavigateReviews={navigateToReviews}
        onNavigateContact={navigateToContact}
        onNavigateBooking={() => navigateToBooking(selectedTreatment || TREATMENT_MENU[0])}
      />
    </div>
  );
}
