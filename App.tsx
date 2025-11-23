import React, { useState, useEffect, useMemo } from 'react';
import { Onboarding } from './components/Onboarding';
import { GridCell } from './components/GridCell';
import { NoteModal } from './components/NoteModal';
import { Header } from './components/Header';
import { InfoPanel } from './components/InfoPanel';
import { useTicker } from './hooks/useTicker';
import { LS_KEY_SETTINGS, LS_KEY_NOTES, TOTAL_WEEKS } from './constants';
import { UserSettings, NoteMap, WeekNote } from './types';
import { getWeekId } from './utils/time';
import { useLanguage } from './contexts/LanguageContext';

function App() {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [notes, setNotes] = useState<NoteMap>({});
  const { language } = useLanguage();
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);

  // Load data on mount
  useEffect(() => {
    const storedSettings = localStorage.getItem(LS_KEY_SETTINGS);
    const storedNotes = localStorage.getItem(LS_KEY_NOTES);

    if (storedSettings) {
      setSettings(JSON.parse(storedSettings));
    }

    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  const handleOnboardingComplete = (dob: string) => {
    const newSettings: UserSettings = { dob, isSetup: true };
    localStorage.setItem(LS_KEY_SETTINGS, JSON.stringify(newSettings));
    setSettings(newSettings);
  };

  const handleReset = () => {
    localStorage.removeItem(LS_KEY_SETTINGS);
    localStorage.removeItem(LS_KEY_NOTES);
    setSettings(null);
    setNotes({});
  };

  // Ticker for live updates
  const { weeksLived, secondsRemaining } = useTicker(settings?.dob || null);

  const handleCellClick = (index: number) => {
    setSelectedWeek(index);
    setIsModalOpen(true);
  };

  const handleSaveNote = (weekIndex: number, text: string) => {
    const id = getWeekId(weekIndex);
    const newNote: WeekNote = {
      id,
      text,
      timestamp: Date.now()
    };

    const updatedNotes = { ...notes, [id]: newNote };
    setNotes(updatedNotes);
    localStorage.setItem(LS_KEY_NOTES, JSON.stringify(updatedNotes));
    setIsModalOpen(false);
  };

  // --- Render Optimization ---
  const gridIndices = useMemo(() => Array.from({ length: TOTAL_WEEKS }, (_, i) => i), []);

  if (!settings || !settings.isSetup) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col pt-16 font-sans">
      <Header 
        secondsRemaining={secondsRemaining} 
        weeksLived={weeksLived} 
        totalWeeks={TOTAL_WEEKS} 
        onReset={handleReset}
      />

      {/* Main Grid Container */}
      {/* animate-vast-fade-in: Slowly reveals the sheer size of the grid */}
      <main className="flex-1 w-full p-2 md:p-6 flex justify-center animate-vast-fade-in">
        <div 
          className="
            w-full max-w-[1400px] mx-auto
            flex flex-wrap content-start justify-center gap-[1px]
            md:grid md:gap-[2px] md:grid-cols-[repeat(52,minmax(0,1fr))]
          "
        >
          {gridIndices.map((index) => {
             // Determine status
             let status: 'lived' | 'current' | 'future' = 'future';
             if (index < weeksLived) status = 'lived';
             if (index === weeksLived) status = 'current';

             const noteId = getWeekId(index);
             
             return (
               <GridCell 
                 key={index}
                 index={index}
                 status={status}
                 note={notes[noteId]}
                 lang={language}
                 onClick={handleCellClick}
               />
             );
          })}
        </div>
      </main>

      <InfoPanel />

      <NoteModal 
        isOpen={isModalOpen}
        weekIndex={selectedWeek}
        initialNote={selectedWeek !== null ? notes[getWeekId(selectedWeek)] : undefined}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
      />
    </div>
  );
}

export default App;
