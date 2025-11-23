import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
  variant?: 'default' | 'dark';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ 
  className = '', 
  variant = 'default' 
}) => {
  const { language, setLanguage } = useLanguage();

  const containerClass = variant === 'dark' 
    ? 'bg-stone-800 border border-stone-700' 
    : 'bg-stone-200';

  const getButtonClass = (lang: 'ja' | 'en') => {
    const isActive = language === lang;
    
    if (variant === 'dark') {
      return isActive 
        ? 'bg-stone-600 text-stone-50 shadow-sm' 
        : 'text-stone-400 hover:text-stone-200';
    }
    
    // Default (Light)
    return isActive 
      ? 'bg-white text-stone-900 shadow-sm' 
      : 'text-stone-500 hover:text-stone-700';
  };

  return (
    <div className={`flex items-center rounded-lg p-1 gap-1 ${containerClass} ${className}`}>
      <button
        onClick={() => setLanguage('ja')}
        className={`px-2 py-1 text-xs font-bold rounded-md transition-all ${getButtonClass('ja')}`}
      >
        JP
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-2 py-1 text-xs font-bold rounded-md transition-all ${getButtonClass('en')}`}
      >
        EN
      </button>
    </div>
  );
};