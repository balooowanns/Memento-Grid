import React, { memo } from 'react';
import { WeekNote } from '../types';
import { translations, Language } from '../utils/translations';

interface GridCellProps {
  index: number;
  status: 'lived' | 'current' | 'future';
  note?: WeekNote;
  lang: Language;
  onClick: (index: number) => void;
}

// Memoized to prevent re-rendering 4000+ items unnecessarily
export const GridCell: React.FC<GridCellProps> = memo(({ index, status, note, lang, onClick }) => {
  
  let baseClasses = "w-full h-full border transition-all duration-300 cursor-pointer";
  let style: React.CSSProperties = {};
  
  // Animation settings
  const ANIMATION_DELAY_MS = 0.8; 

  // Visual logic
  if (status === 'lived') {
    baseClasses += ` bg-stone-900 border-stone-900 animate-rush ${note ? 'border-b-stone-500' : ''}`;
    style.animationDelay = `${index * ANIMATION_DELAY_MS}ms`;
    
  } else if (status === 'current') {
    baseClasses += " bg-red-600 border-red-600 animate-blink-urgent z-10 shadow-[0_0_10px_rgba(220,38,38,0.7)]";
    style.animationDelay = `${index * ANIMATION_DELAY_MS}ms`;

  } else {
    baseClasses += ` bg-transparent border-stone-200 md:hover:bg-stone-100 md:hover:border-stone-400`;
  }

  const hasNoteIndicator = note && status !== 'lived';

  // Tooltip calculation using translations
  const years = Math.floor(index / 52);
  const weeks = index % 52;
  const t = translations[lang];
  
  const title = note 
    ? `${t.tooltipNote}: ${note.text.substring(0, 20)}... (${t.tooltipWeek(years, weeks)})` 
    : t.tooltipWeek(years, weeks);

  return (
    <div 
      onClick={() => onClick(index)}
      className="
        relative 
        w-[12px] h-[12px] 
        md:w-auto md:h-auto md:aspect-square
        md:hover:scale-150 md:hover:z-10 md:hover:shadow-lg transition-transform
      "
      title={title}
      style={style}
    >
      <div className={baseClasses}>
        {hasNoteIndicator && (
          <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-blue-500 rounded-full" />
        )}
      </div>
    </div>
  );
}, (prev, next) => {
  return prev.status === next.status && prev.note === next.note && prev.lang === next.lang;
});
