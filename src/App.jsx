import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HeroStats from "./components/HeroStats";
import BoldApproaches from "./components/BoldApproaches";
import SustainingChange from "./components/SustainingChange";
import DigitSection from "./components/DigitSection";
import ProductsSection from "./components/ProductsSection";
import Supporters from "./components/Supporters";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&display=swap');
        *, *::before, *::after { font-family: 'DM Sans', sans-serif; box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { color: #1b2a3b; background: #fff; }

        @keyframes floatUp {
          from { transform: translateY(0); }
          to   { transform: translateY(-12px); }
        }
        @keyframes shimmer {
          0%   { background-color: #e9ecef; }
          50%  { background-color: #f3f5f7; }
          100% { background-color: #e9ecef; }
        }

        /* Responsive */
        .desktop-nav  { display: flex !important; }
        .mobile-toggle{ display: none !important; }

        @media (max-width: 991px) {
          .hero-grid    { grid-template-columns: 1fr !important; }
          .digit-grid   { grid-template-columns: 1fr !important; }
          .bold-grid    { grid-template-columns: 1fr !important; }
          .footer-grid  { grid-template-columns: 1fr 1fr !important; }
          .desktop-nav  { display: none !important; }
          .mobile-toggle{ display: block !important; }
          .products-grid{ grid-template-columns: repeat(2,1fr) !important; }
          .supporters-grid{ grid-template-columns: repeat(3,1fr) !important; }
        }
        @media (max-width: 600px) {
          .products-grid   { grid-template-columns: 1fr !important; }
          .impact-row      { flex-direction: column !important; }
          .supporters-grid { grid-template-columns: repeat(2,1fr) !important; }
          .footer-grid     { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <TopBar />
      <Navbar />
      <Hero />
      <HeroStats />
      <BoldApproaches />
      <SustainingChange />
      <DigitSection />
      <ProductsSection />
      <Supporters />
      <Footer />
    </>
  );
}
