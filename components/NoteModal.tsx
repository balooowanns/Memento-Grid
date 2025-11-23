import React, { useState, useEffect } from 'react';
import { WeekNote } from '../types';
import { getWeekId } from '../utils/time';
import { useLanguage } from '../contexts/LanguageContext';

interface NoteModalProps {
  weekIndex: number | null;
  initialNote?: WeekNote;
  isOpen: boolean;
  onClose: () => void;
  onSave: (weekIndex: number, text: string) => void;
}

export const NoteModal: React.FC<NoteModalProps> = ({ 
  weekIndex, 
  initialNote, 
  isOpen, 
  onClose, 
  onSave 
}) => {
  const [text, setText] = useState('');
  const { t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      setText(initialNote?.text || '');
    }
  }, [isOpen, initialNote]);

  if (!isOpen || weekIndex === null) return null;

  const id = getWeekId(weekIndex);
  
  // Calculate age roughly
  const years = Math.floor(weekIndex / 52);
  const weeks = weekIndex % 52;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200 font-sans">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-stone-50 px-6 py-4 border-b border-stone-100 flex justify-between items-center">
          <div>
             <h3 className="font-bold text-stone-800 text-lg">{t.modalAgeWeek(years, weeks)}</h3>
             <p className="text-xs text-stone-500 font-mono">{t.modalId}: {id}</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-800 p-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-sm text-stone-500 mb-2">{t.modalPrompt}</p>
          <textarea 
            className="w-full h-40 p-4 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-900 focus:border-stone-900 outline-none resize-none text-stone-700 leading-relaxed"
            placeholder={t.modalPlaceholder}
            value={text}
            onChange={(e) => setText(e.target.value)}
            autoFocus
          />
        </div>

        <div className="bg-stone-50 px-6 py-4 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-stone-600 hover:bg-stone-200 rounded-lg transition-colors font-medium text-sm"
          >
            {t.cancelBtn}
          </button>
          <button 
            onClick={() => onSave(weekIndex, text)}
            className="px-6 py-2 bg-stone-900 text-white hover:bg-black rounded-lg transition-colors font-bold text-sm shadow-lg"
          >
            {t.saveBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
