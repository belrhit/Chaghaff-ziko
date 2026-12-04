import React from 'react';
import chaghafLogo from '../assets/images/chaghaf-logo.png';

interface HeroSectionProps {
  onScrollDown: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollDown }) => {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen h-screen w-full flex items-center justify-center px-4 bg-[#000000] text-[#FFFFFF] overflow-hidden select-none"
    >
      <div className="flex items-center justify-center w-full max-w-4xl px-4">
        <button
          type="button"
          onClick={onScrollDown}
          className="cursor-pointer focus:outline-none group"
          aria-label="Enter CHAGHAF products page"
        >
          <img
            id="hero-brand-logo-img"
            src={chaghafLogo}
            alt="CHAGHAF Logo"
            className="w-64 md:w-80 lg:w-96 mx-auto object-contain select-none transition-transform duration-300 group-hover:scale-105"
          />
        </button>
      </div>
    </section>
  );
};
