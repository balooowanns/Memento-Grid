import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface OnboardingProps {
  onComplete: (dob: string) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [dob, setDob] = useState('');
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dob) {
      onComplete(dob);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900 text-stone-50 p-4 font-sans">
      {/* Language Switcher Top Right */}
      <div className="absolute top-4 right-4">
        <LanguageSwitcher variant="dark" />
      </div>

      <div className="max-w-md w-full space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">{t.appTitle}</h1>
          <p className="text-stone-400 text-base md:text-lg">{t.appSubtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-stone-800 p-6 md:p-8 rounded-2xl shadow-2xl border border-stone-700">
          <label className="block text-sm font-medium text-stone-300 mb-2">
            {t.dobLabel}
          </label>
          <input
            type="date"
            required
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-stone-900 border border-stone-600 text-white focus:ring-2 focus:ring-white focus:outline-none mb-6"
          />
          
          <button
            type="submit"
            className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-stone-200 transition-colors tracking-wide text-sm"
          >
            {t.submitBtn}
          </button>
          
          <p className="mt-4 text-xs text-stone-500 text-center">
            {t.privacyMsg}
          </p>
        </form>

        <div className="text-center space-y-4">
          <blockquote className="italic text-stone-500 border-l-2 border-stone-700 pl-4 text-left text-sm leading-relaxed">
            {t.quote}
          </blockquote>
          <cite className="block text-stone-600 font-mono text-sm">{t.quoteAuthor}</cite>
        </div>
      </div>
    </div>
  );
};