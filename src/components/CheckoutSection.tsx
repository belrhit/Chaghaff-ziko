import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { isPreOnDemandSize } from '../data/productData';
import { CheckCircle, User, Phone, MapPin, AlertCircle } from 'lucide-react';

interface CheckoutSectionProps {
  product: Product;
  selectedSize: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
}

export const CheckoutSection: React.FC<CheckoutSectionProps> = ({
  product,
  selectedSize,
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
    selectedSize: selectedSize || 'M',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSending, setIsSending] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const sendingRef = useRef(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, selectedSize: selectedSize || 'M' }));
  }, [selectedSize]);

  const activeSize = formData.selectedSize;
  const preOnDemand = isPreOnDemandSize(activeSize);
  const unitPrice = 300;
  const totalAmount = unitPrice + product.shippingCost;

  const validateFullName = (rawName: string): string | undefined => {
    const cleaned = rawName.trim().replace(/\s+/g, ' ');

    if (!cleaned) {
      return 'Veuillez entrer votre nom complet.';
    }

    const validCharsRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\u0600-\u06FF\s'-]+$/;
    if (!validCharsRegex.test(cleaned)) {
      return 'Le nom doit contenir uniquement des lettres (pas de chiffres ni de symboles).';
    }

    const mashRegex = /(asdf|qwer|zxcv|hjkl|aaaa|bbbb|cccc|xxxx|zzzz)/i;
    if (mashRegex.test(cleaned.replace(/\s+/g, ''))) {
      return 'Veuillez entrer un nom valide.';
    }

    const parts = cleaned.split(' ');
    if (parts.length < 2 || parts.some((part) => part.replace(/['-]/g, '').length < 2)) {
      return 'Veuillez entrer votre prénom et votre nom (au moins 2 lettres chacun).';
    }

    if (parts.some((part) => /^(.)\1+$/i.test(part.replace(/['-]/g, '')))) {
      return 'Veuillez entrer un nom réel, pas une répétition de lettres.';
    }

    return undefined;
  };

  const validatePhone = (rawPhone: string): string | undefined => {
    const digitsOnly = rawPhone.replace(/[\s\-().+]/g, '');

    if (!/^\d+$/.test(digitsOnly)) {
      return 'Le numéro de téléphone doit contenir uniquement des chiffres.';
    }

    const isValidLocal = /^0[567]\d{8}$/.test(digitsOnly);
    const isValidIntl = /^212[567]\d{8}$/.test(digitsOnly);

    if (!isValidLocal && !isValidIntl) {
      return 'Numéro invalide : entrez un numéro marocain à 10 chiffres (ex: 06 12 34 56 78).';
    }

    const subscriber = isValidIntl ? digitsOnly.slice(3) : digitsOnly.slice(1);
    if (/^(\d)\1{7}$/.test(subscriber)) {
      return 'Veuillez entrer un numéro de téléphone valide.';
    }

    return undefined;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'fullName' && errors.fullName) {
      setErrors((prev) => ({ ...prev, fullName: undefined }));
    }
    if (name === 'phone' && errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current) return;
    setSubmissionError('');

    const nameError = validateFullName(formData.fullName);
    const phoneError = validatePhone(formData.phone);

    if (nameError || phoneError) {
      setErrors({
        fullName: nameError,
        phone: phoneError,
      });
      setIsSubmitted(false);
      return;
    }

    setErrors({});

    const cleanName = formData.fullName.trim().replace(/\s+/g, ' ');
    const cleanPhone = formData.phone.replace(/[\s\-().+]/g, '');
    if (!formData.city.trim() || !formData.address.trim()) {
      setSubmissionError('Veuillez renseigner votre ville et votre adresse complète.');
      return;
    }

    sendingRef.current = true;
    setIsSending(true);

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/Chaghafforlife@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `Nouvelle commande CHAGHAF - ${product.title} (${activeSize}) - ${cleanName}`,
            _template: 'table',
            'Produit': product.title,
            'Taille': activeSize,
            'Pre on Demand': preOnDemand ? 'Oui - supplément XL à confirmer' : 'Non',
            'Nom complet': cleanName,
            'Téléphone': cleanPhone,
            'Ville': formData.city.trim(),
            'Adresse complète': formData.address.trim(),
            'Prix produit': `${unitPrice} ${product.currency}`,
            'Frais de livraison': `${product.shippingCost} ${product.currency}`,
            'Total à payer à la livraison': `${totalAmount} ${product.currency}${preOnDemand ? ' + supplément XL à confirmer' : ''}`,
            'Date': new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Casablanca' }),
          }),
        }
      );

      const result = await response.json();
      if (!response.ok || (result?.success !== true && result?.success !== 'true')) {
        throw new Error('Envoi non confirmé');
      }

      setIsSubmitted(true);
    } catch {
      setSubmissionError(
        "L’envoi de votre commande n’a pas pu être confirmé. Veuillez vérifier votre connexion ou contacter notre équipe avant de réessayer."
      );
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  };

  if (isSubmitted) {
    return (
      <section
        id="checkout-section"
        className="w-full py-16 px-4 bg-[#000000] text-[#FFFFFF] flex justify-center items-center"
      >
        <div className="w-full max-w-md mx-auto flex flex-col items-center text-center space-y-6">
          <CheckCircle className="w-10 h-10 text-white" />

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-white">
              Commande Enregistrée
            </h2>
            <p className="text-sm text-[#d4d4d8] leading-relaxed">
              Merci pour votre commande. Notre équipe vous contactera prochainement pour confirmer les détails de livraison.
            </p>
          </div>

          <div className="w-full p-5 bg-[#09090b] border border-[#27272a] text-left space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-[#1f1f23] pb-2.5">
              <span className="text-[#a1a1aa] uppercase tracking-wider">Produit</span>
              <span className="font-bold text-white uppercase">{product.title}</span>
            </div>

            <div className="flex items-center justify-between border-b border-[#1f1f23] pb-2.5">
              <span className="text-[#a1a1aa] uppercase tracking-wider">Taille</span>
              <span className="font-bold text-white flex items-center gap-2">
                <span>{activeSize}</span>
                {preOnDemand && (
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-white text-black font-bold">
                    Pre on Demand
                  </span>
                )}
              </span>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <span className="text-[#a1a1aa] uppercase tracking-wider">Total</span>
              <span className="text-sm font-extrabold text-white">
                {totalAmount} {product.currency}
                {preOnDemand && (
                  <span className="text-[11px] font-normal text-[#a1a1aa] ml-1.5">
                    + supplément XL
                  </span>
                )}
              </span>
            </div>

            {preOnDemand && (
              <div className="pt-2 border-t border-[#1f1f23]">
                <p className="text-[11px] text-[#e4e4e7] border-l-2 border-white pl-2.5 leading-relaxed">
                  Rappel : la taille <strong>XL (Pre on Demand)</strong> implique un montant supplémentaire qui vous sera confirmé par notre équipe.
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setFormData({
                fullName: '',
                phone: '',
                city: '',
                address: '',
                selectedSize: selectedSize || 'M',
              });
              setErrors({});
              setSubmissionError('');
              setIsSubmitted(false);
            }}
            className="text-xs uppercase tracking-widest text-[#a1a1aa] hover:text-white transition-colors cursor-pointer pt-1"
          >
            Passer une nouvelle commande
          </button>

          <p
            id="checkout-brand-tagline"
            className="text-xs font-medium tracking-[0.25em] text-[#71717a] uppercase select-none"
          >
            chaghaf for life
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="checkout-section"
      className="w-full py-16 px-4 bg-[#000000] text-[#FFFFFF] flex justify-center items-center"
    >
      <div className="w-full max-w-xl mx-auto flex flex-col items-center text-center">
        {/* Section Heading */}
        <div className="mb-8 space-y-2">
          <span className="text-xs font-mono tracking-[0.2em] text-[#a1a1aa] uppercase">
            Paiement Cash à la Livraison
          </span>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Commander Maintenant
          </h2>
          <p className="text-sm text-[#d4d4d8] max-w-md mx-auto">
            Remplissez vos informations pour finaliser votre commande de{' '}
            <strong className="text-white">{product.title}</strong>.
          </p>
        </div>

        {/* Pricing Summary Box */}
        <div className="w-full mb-8 p-5 sm:p-6 bg-[#09090b] border border-[#27272a] text-left space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-[#1f1f23]">
            <span className="text-sm text-[#d4d4d8]">
              {product.title} (Taille {activeSize})
            </span>
            <span className="font-mono text-sm font-bold text-white">
              {unitPrice} {product.currency}
            </span>
          </div>

          <div className="flex items-center justify-between pb-3 border-b border-[#1f1f23]">
            <span className="text-sm text-[#d4d4d8]">{product.shippingLabel}</span>
            <span className="font-mono text-sm font-bold text-[#e4e4e7]">
              {product.shippingCost} {product.currency}
            </span>
          </div>

          <div className="flex items-center justify-between pt-1 text-lg font-extrabold">
            <span className="text-white uppercase tracking-wider">Total à payer</span>
            <span className="text-black bg-white px-3 py-1 text-sm font-black">
              {totalAmount} {product.currency}
              {preOnDemand ? ' + supp. XL' : ''}
            </span>
          </div>

          {preOnDemand && (
            <p className="text-xs text-[#e4e4e7] border-l-2 border-white pl-3 pt-1">
              Taille <strong>{activeSize}</strong>: <strong>Pre on Demand</strong> — un montant supplémentaire est appliqué sur cette taille.
            </p>
          )}
        </div>

        {/* Order Form */}
        <form
          id="checkout-order-form"
          onSubmit={handleSubmit}
          noValidate
          aria-busy={isSending}
          className="w-full space-y-4"
        >
          {/* Nom Complet */}
          <div className="space-y-1.5 text-left">
            <label
              htmlFor="checkout-input-fullname"
              className="block text-xs font-bold uppercase tracking-[0.15em] text-[#e4e4e7]"
            >
              Nom Complet <span className="text-[#a1a1aa]">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717a]" />
              <input
                id="checkout-input-fullname"
                type="text"
                name="fullName"
                disabled={isSending}
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Ex: Amine Benali"
                className={`w-full pl-10 pr-4 py-3.5 bg-[#09090b] border text-white placeholder:text-[#71717a] focus:outline-none text-sm transition-colors ${
                  errors.fullName
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#27272a] focus:border-white'
                }`}
              />
            </div>
            {errors.fullName && (
              <p className="flex items-center gap-1.5 text-xs text-red-400 pt-0.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Numéro de Téléphone */}
          <div className="space-y-1.5 text-left">
            <label
              htmlFor="checkout-input-phone"
              className="block text-xs font-bold uppercase tracking-[0.15em] text-[#e4e4e7]"
            >
              Numéro de Téléphone <span className="text-[#a1a1aa]">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717a]" />
              <input
                id="checkout-input-phone"
                type="tel"
                name="phone"
                disabled={isSending}
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Ex: 06 12 34 56 78"
                className={`w-full pl-10 pr-4 py-3.5 bg-[#09090b] border text-white placeholder:text-[#71717a] focus:outline-none text-sm transition-colors ${
                  errors.phone
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#27272a] focus:border-white'
                }`}
              />
            </div>
            {errors.phone && (
              <p className="flex items-center gap-1.5 text-xs text-red-400 pt-0.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          {/* Ville */}
          <div className="space-y-1.5 text-left">
            <label
              htmlFor="checkout-input-city"
              className="block text-xs font-bold uppercase tracking-[0.15em] text-[#e4e4e7]"
            >
              Ville <span className="text-[#a1a1aa]">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717a]" />
              <input
                id="checkout-input-city"
                type="text"
                name="city"
                disabled={isSending}
                required
                value={formData.city}
                onChange={handleChange}
                placeholder="Ex: Casablanca, Rabat, Marrakech..."
                className="w-full pl-10 pr-4 py-3.5 bg-[#09090b] border border-[#27272a] text-white placeholder:text-[#71717a] focus:outline-none focus:border-white text-sm transition-colors"
              />
            </div>
          </div>

          {/* Adresse Complète */}
          <div className="space-y-1.5 text-left">
            <label
              htmlFor="checkout-input-address"
              className="block text-xs font-bold uppercase tracking-[0.15em] text-[#e4e4e7]"
            >
              Adresse Complète (Quartier, N°, Rue){' '}
              <span className="text-[#a1a1aa]">*</span>
            </label>
            <input
              id="checkout-input-address"
              type="text"
              name="address"
              disabled={isSending}
              required
              value={formData.address}
              onChange={handleChange}
              placeholder="Ex: N° 12, Rue Ibn Battouta, Quartier Maarif"
              className="w-full px-4 py-3.5 bg-[#09090b] border border-[#27272a] text-white placeholder:text-[#71717a] focus:outline-none focus:border-white text-sm transition-colors"
            />
          </div>

          {/* Selected Size */}
          <div className="space-y-1.5 text-left">
            <label className="block text-xs font-bold uppercase tracking-[0.15em] text-[#e4e4e7]">
              Taille Sélectionnée
            </label>
            <div className="flex items-center justify-between p-3.5 bg-[#09090b] border border-[#27272a]">
              <span className="text-base font-black text-white flex items-center gap-2.5">
                <span>Taille {activeSize}</span>
                {preOnDemand && (
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-white text-black font-bold">
                    Pre on Demand
                  </span>
                )}
              </span>
              <span className="text-xs text-[#a1a1aa]">
                (Sélectionnée dans la fiche produit)
              </span>
            </div>
          </div>

          {submissionError && (
            <p role="alert" className="flex items-start gap-2 text-left text-sm text-red-400">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{submissionError}</span>
            </p>
          )}

          <button
            id="checkout-submit-btn"
            type="submit"
            disabled={isSending}
            className="w-full py-4 px-6 bg-[#FFFFFF] text-[#000000] hover:bg-[#e4e4e7] text-base sm:text-lg font-black uppercase tracking-wider transition-colors cursor-pointer mt-6 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSending ? 'Envoi en cours...' : 'Confirmer la commande'}
          </button>
        </form>

        <p
          id="checkout-brand-tagline"
          className="mt-6 text-xs font-medium tracking-[0.25em] text-center text-[#71717a] uppercase select-none"
        >
          chaghaf for life
        </p>
      </div>
    </section>
  );
};
