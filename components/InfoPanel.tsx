import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const InfoPanel = () => {
    const { t } = useLanguage();
    return (
        <div className="fixed bottom-6 right-6 hidden lg:block space-y-2 pointer-events-none opacity-60 hover:opacity-100 transition-opacity bg-stone-50/80 p-3 rounded-lg backdrop-blur-sm border border-stone-200">
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-stone-900 border border-stone-900"></div>
                <span className="text-xs text-stone-600 font-medium">{t.legendPast}</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-600 border border-red-600 animate-pulse"></div>
                <span className="text-xs text-stone-600 font-medium">{t.legendCurrent}</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white border border-stone-300"></div>
                <span className="text-xs text-stone-600 font-medium">{t.legendFuture}</span>
            </div>
        </div>
    )
}
