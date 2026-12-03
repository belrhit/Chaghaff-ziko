import React, { useState } from 'react';
import { Header } from './components/Header';
import { AnnouncementBar } from './components/AnnouncementBar';
import { HeroSection } from './components/HeroSection';
import { ProductSection } from './components/ProductSection';
import { CheckoutSection } from './components/CheckoutSection';
import { Footer } from './components/Footer';
import { HelpModal } from './components/HelpModal';
import { CHAGHAF_PRODUCT } from './data/productData';

type AppView = 'landing' | 'store' | 'checkout';

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);

  const openLanding = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openStore = (sectionId?: string) => {
    setView('store');
    setTimeout(() => {
      if (sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const openCheckout = () => {
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'hero-section' || sectionId === 'landing-section') {
      openLanding();
      return;
    }
    if (sectionId === 'checkout-section') {
      openCheckout();
      return;
    }
    openStore(sectionId);
  };

  // PAGE 1: Simple landing view with only the centered logo
  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-[#000000] text-[#FFFFFF] flex flex-col selection:bg-[#FFFFFF] selection:text-[#000000]">
        <main className="flex-1 flex flex-col">
          <HeroSection onScrollDown={() => openStore()} />
        </main>
      </div>
    );
  }

  // PAGE 3: Dedicated Checkout / Order Form Page
  if (view === 'checkout') {
    return (
      <div className="min-h-screen bg-[#000000] text-[#FFFFFF] flex flex-col selection:bg-[#FFFFFF] selection:text-[#000000]">
        <Header
          onNavigate={handleNavigate}
          onOpenHelp={() => setIsHelpOpen(true)}
        />
        <AnnouncementBar />

        <main className="flex-1 flex flex-col pt-20">
          <div className="max-w-4xl w-full mx-auto px-4 md:px-8 pt-4">
            <button
              type="button"
              onClick={() => openStore('product-section')}
              className="text-xs uppercase tracking-widest text-[#a1a1aa] hover:text-white transition-colors cursor-pointer"
            >
              ← Retour au produit
            </button>
          </div>

          <CheckoutSection
            product={CHAGHAF_PRODUCT}
            selectedSize={selectedSize}
          />
        </main>

        <Footer onOpenHelp={() => setIsHelpOpen(true)} />
        <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
      </div>
    );
  }

  // PAGE 2: Store view with product section
  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF] flex flex-col selection:bg-[#FFFFFF] selection:text-[#000000]">
      <Header
        onNavigate={handleNavigate}
        onOpenHelp={() => setIsHelpOpen(true)}
      />
      <AnnouncementBar />

      <main className="flex-1 flex flex-col pt-16">
        <ProductSection
          product={CHAGHAF_PRODUCT}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          onGoToOrder={openCheckout}
        />
      </main>

      <Footer onOpenHelp={() => setIsHelpOpen(true)} />
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}