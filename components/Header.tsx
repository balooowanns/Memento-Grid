import React from 'react';
import { formatNumber } from '../utils/time';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  secondsRemaining: number;
  weeksLived: number;
  totalWeeks: number;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ secondsRemaining, weeksLived, totalWeeks, onReset }) => {
  const { t } = useLanguage();
  const percentUsed = ((weeksLived / totalWeeks) * 100).toFixed(4);
  
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200 h-16 flex items-center justify-between px-4 md:px-6 shadow-sm font-sans">
      <div className="flex items-center gap-4">
        <h1 className="font-bold text-lg tracking-tight text-stone-900 hidden sm:block">{t.appTitle}</h1>
        <div className="flex flex-col">
          <span className="text-[10px] md:text-xs font-bold text-stone-500 uppercase tracking-widest">{t.headerUsage}</span>
          <span className="font-mono font-bold text-stone-900 text-sm md:text-base">{percentUsed}%</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
           <span className="text-[10px] md:text-xs font-bold text-red-500 uppercase tracking-widest animate-pulse">{t.headerRemaining}</span>
           <span className="font-mono text-lg sm:text-2xl font-bold text-stone-900 tracking-tighter tabular-nums">
             {formatNumber(secondsRemaining)}
           </span>
        </div>
        <LanguageSwitcher />
      </div>
      
      {/* Hidden Reset Button trigger */}
      <button 
        onClick={() => { if(confirm(t.resetConfirm)) onReset() }}
        className="absolute top-0 left-0 w-6 h-6 opacity-0 z-50"
        title="Reset"
      />
    </header>
  );
};
