import React, { useState } from 'react';
import { Product } from '../types';
import { isPreOnDemandSize } from '../data/productData';

interface ProductSectionProps {
  product: Product;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  onGoToOrder: () => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  product,
  selectedSize,
  onSelectSize,
  onGoToOrder,
}) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const selectedIsPreOnDemand = isPreOnDemandSize(selectedSize);
  const visibleSizes = product.sizes.filter((size) => size !== 'XXL');

  const specs = [
    'Hoodie — Broderie',
    'Tissu: 330 GSM Heavyweight',
    'XL: Pre on Demand (montant supplémentaire à prévoir)',
  ];

  const prevImage = () => {
    setActiveImgIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveImgIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="product-section"
      className="w-full bg-[#000000] text-[#FFFFFF] py-16 px-4 md:px-8 max-w-6xl mx-auto select-none"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
        {/* LEFT COLUMN: Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square w-full bg-[#121212] flex items-center justify-center overflow-hidden border border-[#27272a]">
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-3 z-10 w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-black text-white border border-white/15 cursor-pointer transition-colors"
              aria-label="Previous image"
            >
              ←
            </button>

            <img
              src={product.images[activeImgIndex].src}
              alt={product.images[activeImgIndex].alt}
              className="object-contain w-full h-full p-4 transition-transform duration-300 hover:scale-105"
            />

            <button
              type="button"
              onClick={nextImage}
              className="absolute right-3 z-10 w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-black text-white border border-white/15 cursor-pointer transition-colors"
              aria-label="Next image"
            >
              →
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2.5 justify-center">
            {product.images.map((img, index) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveImgIndex(index)}
                className={`w-20 h-20 bg-[#121212] border transition-all cursor-pointer overflow-hidden ${
                  activeImgIndex === index
                    ? 'border-white'
                    : 'border-[#27272a] hover:border-white/50'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="object-cover w-full h-full"
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Product details */}
        <div className="flex flex-col gap-5 text-left">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide uppercase">
              {product.title}
            </h1>
            <p className="text-[#a1a1aa] text-xs sm:text-sm mt-1 uppercase tracking-widest">
              HOODIE BRODERIE — 330 GSM
            </p>
          </div>

          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-bold">
              300 {product.currency}
            </span>
            <span className="text-xs text-[#a1a1aa]">
              +{product.shippingCost} {product.currency} {product.shippingLabel}
            </span>
          </div>

          <p className="text-sm text-[#d4d4d8] leading-relaxed">
            {product.description}
          </p>

          {/* Sizes selector: M, L, XL */}
          <div className="border-t border-[#1f1f23] pt-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-widest text-[#a1a1aa]">
                Size: <strong className="text-white">{selectedSize}</strong>
              </span>
              <span className="text-[11px] uppercase tracking-wider text-[#e4e4e7] border border-[#27272a] px-2.5 py-0.5">
                XL: Pre on Demand
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {visibleSizes.map((size) => {
                const preOrder = isPreOnDemandSize(size);
                const active = selectedSize === size;

                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onSelectSize(size)}
                    className={`relative py-3 px-2 border transition-all cursor-pointer flex flex-col items-center justify-center ${
                      active
                        ? 'bg-white text-black border-white'
                        : 'bg-[#09090b] text-white border-[#27272a] hover:border-white'
                    }`}
                  >
                    {preOrder && (
                      <span
                        className={`text-[8px] uppercase font-bold tracking-wider px-1.5 py-0.5 mb-1 ${
                          active
                            ? 'bg-black text-white'
                            : 'bg-white/10 text-[#e4e4e7]'
                        }`}
                      >
                        Pre on Demand
                      </span>
                    )}
                    <span className="text-sm font-bold">{size}</span>
                  </button>
                );
              })}
            </div>

            {selectedIsPreOnDemand && (
              <div className="bg-[#111113] border-l-2 border-white p-3 text-xs text-[#e4e4e7]">
                Taille <strong>{selectedSize}</strong>: <strong>Pre on Demand</strong> — un montant supplémentaire est appliqué sur cette taille.
              </div>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="border-t border-[#1f1f23] pt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={onGoToOrder}
              className="w-full bg-white text-black font-extrabold uppercase py-4 text-xs sm:text-sm tracking-widest hover:bg-[#e4e4e7] cursor-pointer transition-colors"
            >
              Acheter maintenant
            </button>
            <button
              type="button"
              onClick={onGoToOrder}
              className="w-full bg-transparent border border-[#27272a] hover:border-white font-extrabold uppercase py-4 text-xs sm:text-sm tracking-widest cursor-pointer transition-all"
            >
              Ajouter au panier
            </button>
          </div>

          {/* Specs */}
          <div className="border-t border-[#1f1f23] pt-5">
            <h2 className="text-xs uppercase font-extrabold tracking-widest text-[#a1a1aa] mb-3">
              Détails &amp; Specs
            </h2>
            <ul className="text-xs text-[#d4d4d8] space-y-1.5 list-disc list-inside">
              {specs.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};