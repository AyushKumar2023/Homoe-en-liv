import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import UserDashboard from './pages/user/UserDashboard';
import OrdersPage from './pages/user/OrdersPage';
import ConsultationPage from './pages/ConsultationPage';
import ClinicsPage from './pages/ClinicsPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';

import CategoryPage from './pages/CategoryPage';
import TeamPage from './pages/TeamPage';
import TeamMemberPage from './pages/TeamMemberPage';
import CareersPage from './pages/CareersPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

// Diseases Pages
import DiseasesPage from './Diseases/DiseasePage';
import HairCarePage from './Diseases/HairCarePage.tsx';
import HairFallMalePage from './Diseases/HairFallMalePage';
import HairFallFemalePage from './Diseases/HairFallFemalePage';
import RespiratoryHealthPage from './Diseases/RespiratoryHealthPage';
import AsthmaPage from './Diseases/AsthmaPage';
import BronchitisPage from './Diseases/BronchitisPage';
import ChronicCoughPage from './Diseases/ChronicCoughPage.tsx';
import PneumoniaPage from './Diseases/PneumoniaPage.tsx';
import PulmonaryFibrosisPage from './Diseases/PulmonaryFibrosisPage.tsx';
import SkinCarePage from './Diseases/SkinCarePage.tsx';
import AcneTreatmentPage from './Diseases/AcneTreatment.tsx';
import LipomaTreatmentPage from './Diseases/LipomaTreatment.tsx';
import PsoriasisScalpTreatmentPage from './Diseases/PsoriasisScalpTreatment.tsx';
import UrticariaTreatmentPage from './Diseases/UrticariaTreatment.tsx';  
import UrinaryKidneyHealthPage from './Diseases/UrinaryKidneyHealthPage.tsx';
import KidneyStoneTreatmentPage from './Diseases/KidneyStoneTreatment.tsx';
import ChronicKidneyDiseasePage from './Diseases/ChronicKidneyDiseasePage.tsx';
import RenalCystTreatment from './Diseases/RenalCystTreatment.tsx';
import UrinaryTractInfectionPage from './Diseases/UrinaryTractInfectionPage';
import ProteinuriaPage from './Diseases/ProteinuriaPage.tsx';
import WomensHealthPage from './Diseases/WomensHealthPage.tsx';
import FemaleInfertilityPage from './Diseases/FemaleInfertilityPage.tsx';
import PCOSPCODPage from './Diseases/PCOSPCODPage.tsx';
import IrregularPeriodsPage from './Diseases/IrregularPeriodsPage.tsx';
import UterineFibroidsPage from './Diseases/UterineFibroidsPage';

import LiverHealthPage from './Diseases/LiverDiseases.tsx';
import FattyLiverPage from './Diseases/FattyLiver.tsx';
import LiverCirrhosisPage from './Diseases/LiverCirrhosis.tsx';
import LiverFibrosisPage from './Diseases/LiverFibrosis.tsx';
import LiverHepatitisPage from './Diseases/LiverHepatitis.tsx';
import MaleInfertilityPage from './Diseases/MaleInfertility.tsx';
import ParalysisPage from './Diseases/Paralysis.tsx';
import HeartDiseasePage from './Diseases/HeartDisease.tsx';
import DiabetesPage from './Diseases/Diabetes.tsx';
import MigrainePage from './Diseases/Migraine.tsx';
import PilesPage from './Diseases/Piles.tsx';
import RheumatoidArthritisPage from './Diseases/RheumatoidArthritis.tsx';
import VaricoseVeinsPage from './Diseases/VaricoseVeins.tsx';
import ParkinsonsDiseasePage from './Diseases/ParkinsonDisease.tsx';
import IBSPage from './Diseases/IrritableBowelSyndrome.tsx';
import AzoospermiaPage from './Diseases/Azoospermia.tsx';
import HydrocelePage from './Diseases/Hydrocele.tsx';
import OligospermiaPage from './Diseases/Oligospermia.tsx';

function App() {
  return (
    <AppProvider>
      <Router>
        {/* ScrollToTop component must be inside Router */}
        <ScrollToTop />
        
        <div className="min-h-screen bg-white">
          <Header />
        
          <main>
            <Routes>
             
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              
              {/* Auth Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              
              {/* User Routes */}
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              
              {/* Service Routes */}
              <Route path="/consultation" element={<ConsultationPage />} />
              <Route path="/clinics" element={<ClinicsPage />} />
              
              {/* ✅ FIXED DISEASES ROUTES - All lowercase with consistent paths */}
              <Route path="/diseases" element={<DiseasesPage />} />
              
              {/* Hair Care Routes */}
              <Route path="/diseases/hair-care" element={<HairCarePage />} />
              <Route path="/diseases/hair-care/hair-fall-in-male" element={<HairFallMalePage />} />
              <Route path="/diseases/hair-care/hair-fall-in-female" element={<HairFallFemalePage />} />
              
              {/* Respiratory Health Routes */}
              <Route path="/diseases/respiratory-health" element={<RespiratoryHealthPage />} />
              <Route path="/diseases/respiratory-health/asthma" element={<AsthmaPage />} />
              <Route path="/diseases/respiratory-health/bronchitis" element={<BronchitisPage />} />
              <Route path="/diseases/respiratory-health/chronic-cough" element={<ChronicCoughPage />} />
              <Route path="/diseases/respiratory-health/pneumonia" element={<PneumoniaPage />} />
              <Route path="/diseases/respiratory-health/pulmonary-fibrosis" element={<PulmonaryFibrosisPage />} />
              
              {/* Skin Care Routes */}
              <Route path="/diseases/skin-care" element={<SkinCarePage />} />
              <Route path="/diseases/skin-care/acne-treatment" element={<AcneTreatmentPage/>} />
              <Route path="/diseases/skin-care/lipoma-treatment" element={<LipomaTreatmentPage/>} />
              <Route path="/diseases/skin-care/psoriasis-scalp-treatment" element={<PsoriasisScalpTreatmentPage/>} />
              <Route path="/diseases/skin-care/urticaria-treatment" element={<UrticariaTreatmentPage/>} />
               
              {/* Urinary and Kidney Health Routes */}
              <Route path="/diseases/urinary-kidney-health" element={<UrinaryKidneyHealthPage />} />
              <Route path="/diseases/urinary-kidney-health/kidney-stone" element={<KidneyStoneTreatmentPage />} />
              <Route path="/diseases/urinary-kidney-health/chronic-kidney-disease" element={<ChronicKidneyDiseasePage />} />
              <Route path="/diseases/urinary-kidney-health/renal-cyst" element={<RenalCystTreatment />} />
              <Route path="/diseases/urinary-kidney-health/urinary-tract-infection" element={<UrinaryTractInfectionPage />} />
              <Route path="/diseases/urinary-kidney-health/proteinuria" element={<ProteinuriaPage />} />
              
              {/* Women's Health Routes */}
              <Route path="/diseases/womens-health" element={<WomensHealthPage />} />
              <Route path="/diseases/womens-health/female-infertility" element={<FemaleInfertilityPage />} />
              <Route path="/diseases/womens-health/pcos-pcod" element={<PCOSPCODPage />} />
              <Route path="/diseases/womens-health/irregular-periods" element={<IrregularPeriodsPage />} />
              <Route path="/diseases/womens-health/uterine-fibroids" element={<UterineFibroidsPage />} />

              {/* Liver Health Routes */}
              <Route path="/diseases/liver-health" element={<LiverHealthPage />} />
              <Route path="/diseases/liver-health/fatty-liver" element={<FattyLiverPage />} />
              <Route path="/diseases/liver-health/liver-cirrhosis" element={<LiverCirrhosisPage/>} />
              <Route path="/diseases/liver-health/liver-fibrosis" element={<LiverFibrosisPage/>} />
              <Route path="/diseases/liver-health/liver-hepatitis" element={<LiverHepatitisPage/>} />

              {/* Male Infertile */}
              <Route path='/diseases/male-infertility' element={<MaleInfertilityPage/>} />
              <Route path='/diseases/men-infertility/azoospermia' element={<AzoospermiaPage/>} />
              <Route path='/diseases/men-infertility/hydrocele' element={<HydrocelePage/>} />
              <Route path='/diseases/men-infertility/oligospermia' element={<OligospermiaPage/>}/>

              {/* Paralysis */}
              <Route path='/diseases/paralysis' element={<ParalysisPage/>} />

              {/* Heart Deasease */}
              <Route path='/diseases/heart-disease' element={<HeartDiseasePage/>} />

              {/* Diabetes */}
              <Route path='/diseases/diabetes' element={<DiabetesPage/>} />
              {/* Migrane */}
              <Route path='/diseases/migraine' element={<MigrainePage/>} />

              {/* Piles */}
              <Route path='/diseases/piles' element={<PilesPage/>} />

              {/* Rehumathoid Arthritis */}
              <Route path='/diseases/rheumatoid-arthritis' element={<RheumatoidArthritisPage/>} />

              {/* Varicose Veins */}
              <Route path='/diseases/varicose-veins' element={<VaricoseVeinsPage/>} />

              {/* parkinson-disease */}
              <Route path='/diseases/parkinson-disease' element={<ParkinsonsDiseasePage/>} />
              
              {/*  irritable-bowel-syndrome*/}
              <Route path='/diseases/irritable-bowel-syndrome' element={<IBSPage/>} />

              {/* Content Routes */}
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
            
              <Route path="/category/:category" element={<CategoryPage />} />
              
              {/* Team Routes */}
              <Route path="/team" element={<TeamPage />} />
              <Route path="/team/:id" element={<TeamMemberPage />} />
              
              {/* Static Pages */}
              <Route path="/about/" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;