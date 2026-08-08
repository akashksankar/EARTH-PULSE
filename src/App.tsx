import React, { useState } from 'react';
import { UserRole, EnvironmentalEvent, NewsArticle, ResearchPaper } from './types';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { LandingHero } from './components/LandingHero';
import { EarthMap } from './components/EarthMap';
import { CountryExplorer } from './components/CountryExplorer';
import { LiveEarthFeed } from './components/LiveEarthFeed';
import { NewsEngine } from './components/NewsEngine';
import { ResearchPlatform } from './components/ResearchPlatform';
import { CommunityLayer } from './components/CommunityLayer';
import { ObservationSubmitter } from './components/ObservationSubmitter';
import { AlertsCenter } from './components/AlertsCenter';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminPanel } from './components/AdminPanel';
import { AskEarthAI } from './components/AskEarthAI';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { MOCK_EVENTS, MOCK_NEWS, MOCK_RESEARCH, MOCK_ALERTS } from './data/mockData';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('explore');
  const [userRole, setUserRole] = useState<UserRole>('visitor');

  // Modal states
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Cross-navigation selection states
  const [selectedCountryCode, setSelectedCountryCode] = useState<string | undefined>(undefined);
  const [savedPapers, setSavedPapers] = useState<ResearchPaper[]>([]);
  const [savedArticles, setSavedArticles] = useState<NewsArticle[]>([]);

  const handleSavePaper = (paper: ResearchPaper) => {
    if (!savedPapers.some((p) => p.id === paper.id)) {
      setSavedPapers((prev) => [...prev, paper]);
    }
  };

  const handleSelectCountry = (code: string) => {
    setSelectedCountryCode(code);
    setActiveTab('countries');
  };

  const handleSelectSearchResult = (type: string, id: string) => {
    if (type === 'country') {
      setSelectedCountryCode(id);
      setActiveTab('countries');
    } else if (type === 'news') {
      setActiveTab('news');
    } else if (type === 'research') {
      setActiveTab('research');
    } else if (type === 'event') {
      setActiveTab('live');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-100 font-sans flex flex-col antialiased selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Global Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
        openSearch={() => setSearchOpen(true)}
        openAskEarth={() => setActiveTab('ask-earth')}
        savedCount={savedPapers.length + savedArticles.length}
        activeAlertsCount={MOCK_ALERTS.length}
        openMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16 lg:pb-0">
        {activeTab === 'explore' && (
          <div className="space-y-8">
            <LandingHero
              onExplore={() => setActiveTab('map')}
              onViewLive={() => setActiveTab('live')}
              onAskEarth={() => setActiveTab('ask-earth')}
              activeEventsCount={MOCK_EVENTS.length}
              newsCount={MOCK_NEWS.length}
              researchCount={MOCK_RESEARCH.length}
            />

            {/* Earth Map Showcase */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono">
                <h3 className="font-bold text-lg text-slate-100 uppercase flex items-center gap-2">
                  <span>GLOBAL MAP & TELEMETRY OBSERVATORY</span>
                </h3>
                <button
                  onClick={() => setActiveTab('map')}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-bold"
                >
                  Expand Full Map →
                </button>
              </div>

              <div className="h-[550px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
                <EarthMap onSelectCountry={handleSelectCountry} />
              </div>
            </div>

            {/* Live Feed Stream Highlights */}
            <LiveEarthFeed onJumpToMap={() => setActiveTab('map')} />
          </div>
        )}

        {activeTab === 'map' && (
          <div className="w-full h-full">
            <EarthMap onSelectCountry={handleSelectCountry} />
          </div>
        )}

        {activeTab === 'countries' && (
          <CountryExplorer
            initialCountryCode={selectedCountryCode}
            onSelectEvent={() => setActiveTab('live')}
            onSelectNews={() => setActiveTab('news')}
            onSelectResearch={() => setActiveTab('research')}
          />
        )}

        {activeTab === 'live' && (
          <LiveEarthFeed onJumpToMap={() => setActiveTab('map')} />
        )}

        {activeTab === 'news' && <NewsEngine />}

        {activeTab === 'research' && (
          <ResearchPlatform
            userRole={userRole}
            onSavePaper={handleSavePaper}
            savedPaperIds={savedPapers.map((p) => p.id)}
          />
        )}

        {activeTab === 'community' && <CommunityLayer userRole={userRole} />}

        {activeTab === 'observations' && <ObservationSubmitter userRole={userRole} />}

        {activeTab === 'alerts' && <AlertsCenter />}

        {activeTab === 'my-earth' && (
          <StudentDashboard savedPapers={savedPapers} savedArticles={savedArticles} />
        )}

        {activeTab === 'admin' && <AdminPanel />}

        {activeTab === 'ask-earth' && <AskEarthAI />}
      </main>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />

      {/* Mobile Drawer & Bottom Navigation Bar */}
      <MobileNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
        openSearch={() => setSearchOpen(true)}
        openAskEarth={() => setActiveTab('ask-earth')}
        mobileMenuOpen={mobileMenuOpen}
        closeMobileMenu={() => setMobileMenuOpen(false)}
        savedCount={savedPapers.length + savedArticles.length}
        activeAlertsCount={MOCK_ALERTS.length}
      />

    </div>
  );
}

export default App;
