/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { NavigationDrawer } from './components/NavigationDrawer';
import { BottomNavBar } from './components/BottomNavBar';
import { MinistriesView } from './components/MinistriesView';
import { CalendarView } from './components/CalendarView';
import { NotesView } from './components/NotesView';
import { BibleView } from './components/BibleView';
import { ChurchMoreView } from './components/ChurchMoreView';
import { QuickSearchAssistant } from './components/QuickSearchAssistant';
import { AuthModal } from './components/AuthModal';
import { 
  INITIAL_MINISTRIES, 
  INITIAL_EVENTS, 
  INITIAL_NOTES, 
  INITIAL_USER 
} from './data/initialData';
import { CalendarEvent, Ministry, Note, UserProfile } from './types/church';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<string>('ministerios');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Theme: default dark mode matching screenshots
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('mad_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mad_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mad_theme', 'light');
    }
  }, [darkMode]);

  // User Profile
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('mad_current_user');
      return saved ? JSON.parse(saved) : INITIAL_USER;
    } catch {
      return INITIAL_USER;
    }
  });

  useEffect(() => {
    localStorage.setItem('mad_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  // Ministries Data
  const [ministries, setMinistries] = useState<Ministry[]>(() => {
    try {
      const saved = localStorage.getItem('mad_ministries');
      return saved ? JSON.parse(saved) : INITIAL_MINISTRIES;
    } catch {
      return INITIAL_MINISTRIES;
    }
  });

  useEffect(() => {
    localStorage.setItem('mad_ministries', JSON.stringify(ministries));
  }, [ministries]);

  // Events & Calendar Data
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const saved = localStorage.getItem('mad_events');
      return saved ? JSON.parse(saved) : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  });

  useEffect(() => {
    localStorage.setItem('mad_events', JSON.stringify(events));
  }, [events]);

  // Notes Data
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const saved = localStorage.getItem('mad_notes');
      return saved ? JSON.parse(saved) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  useEffect(() => {
    localStorage.setItem('mad_notes', JSON.stringify(notes));
  }, [notes]);

  const handleSelectTab = (tab: string) => {
    // Map drawer shortcuts to main views
    if (tab === 'oracao' || tab === 'culto-online' || tab === 'dizimos') {
      setActiveTab('igreja');
    } else {
      setActiveTab(tab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      
      {/* Top Header matching screenshots */}
      <Header
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        currentUser={currentUser}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5">
        {activeTab === 'ministerios' && (
          <MinistriesView
            ministries={ministries}
            onUpdateMinistries={setMinistries}
            currentUser={currentUser}
          />
        )}

        {activeTab === 'agenda' && (
          <CalendarView
            events={events}
            onUpdateEvents={setEvents}
            currentUser={currentUser}
          />
        )}

        {activeTab === 'anotacoes' && (
          <NotesView
            notes={notes}
            onUpdateNotes={setNotes}
            currentUser={currentUser}
          />
        )}

        {activeTab === 'biblia' && (
          <BibleView />
        )}

        {activeTab === 'igreja' && (
          <ChurchMoreView
            currentUser={currentUser}
          />
        )}
      </main>

      {/* Quick Search & Assistant bar like "+ Pergunte ao ChatGPT" in the screenshots */}
      <QuickSearchAssistant
        onNavigateTab={handleSelectTab}
      />

      {/* Bottom Touch Navigation Bar */}
      <BottomNavBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      {/* Slide-out Menu Drawer */}
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Authentication and Role Switcher Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
        onUpdateUser={setCurrentUser}
      />

    </div>
  );
}
