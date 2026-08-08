import React from 'react';
import { UserRole } from '../types';
import {
  Globe,
  Compass,
  Radio,
  Newspaper,
  BookOpen,
  Users,
  Eye,
  Bell,
  Search,
  Sparkles,
  Bookmark,
  ShieldAlert,
  ChevronDown,
  Menu,
  Activity,
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  openSearch: () => void;
  openAskEarth: () => void;
  savedCount: number;
  activeAlertsCount: number;
  openMobileMenu: () => void;
}

const ROLES: Array<{ role: UserRole; label: string; badge: string }> = [
  { role: 'visitor', label: 'Visitor', badge: 'PUBLIC' },
  { role: 'student', label: 'Student', badge: 'ACADEMIC' },
  { role: 'researcher', label: 'Professor / Researcher', badge: 'FACULTY' },
  { role: 'ecologist', label: 'Ecologist', badge: 'PRO' },
  { role: 'activist', label: 'Citizen Reporter', badge: 'FIELD' },
  { role: 'admin', label: 'Platform Admin', badge: 'MODERATOR' },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  openSearch,
  openAskEarth,
  savedCount,
  activeAlertsCount,
  openMobileMenu,
}) => {
  const [roleDropdownOpen, setRoleDropdownOpen] = React.useState(false);

  const navItems = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'live', label: 'Live Feed', icon: Radio },
    { id: 'countries', label: 'Countries', icon: Globe },
    { id: 'map', label: 'Earth Map', icon: Activity },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'research', label: 'Research', icon: BookOpen },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'observations', label: 'Observations', icon: Eye },
    { id: 'alerts', label: 'Alerts', icon: Bell, badge: activeAlertsCount },
  ];

  if (userRole === 'student') {
    navItems.push({ id: 'my-earth', label: 'My Earth', icon: Bookmark, badge: savedCount });
  }

  if (userRole === 'admin') {
    navItems.push({ id: 'admin', label: 'Admin Panel', icon: ShieldAlert, badge: undefined });
  }

  const currentRoleObj = ROLES.find((r) => r.role === userRole) || ROLES[0];

  return (
    <header className="sticky top-0 z-40 bg-[#0c0e12]/95 backdrop-blur-md border-b border-slate-800/80 text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('explore')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:border-emerald-400 transition-colors">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
              </div>
              <div>
                <div className="font-mono font-extrabold tracking-wider text-lg text-slate-100 flex items-center gap-1">
                  EARTH<span className="text-emerald-400">//</span>PULSE
                </div>
                <div className="hidden xl:block text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                  Living Intelligence Layer
                </div>
              </div>
            </button>

            {/* Persona/Role Selector Switcher */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-mono transition-colors"
                title="Switch platform view role"
              >
                <span className="text-slate-400">Role:</span>
                <span className="text-emerald-300 font-semibold">{currentRoleObj.label}</span>
                <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                  {currentRoleObj.badge}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-[#12151c] border border-slate-800 rounded-lg shadow-xl py-1 z-50">
                  <div className="px-3 py-1.5 text-[11px] font-mono text-slate-400 border-b border-slate-800/80">
                    SELECT USER PERSPECTIVE
                  </div>
                  {ROLES.map((r) => (
                    <button
                      key={r.role}
                      onClick={() => {
                        setUserRole(r.role);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-mono flex items-center justify-between hover:bg-slate-800/60 transition-colors ${
                        userRole === r.role ? 'bg-emerald-500/10 text-emerald-400 font-semibold' : 'text-slate-300'
                      }`}
                    >
                      <span>{r.label}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                        {r.badge}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20'
                      : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-mono font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            
            {/* Global Search Button */}
            <button
              onClick={openSearch}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 text-xs font-mono transition-colors"
              title="Search EARTH//PULSE (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">Search Earth...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-slate-800 text-slate-400 rounded border border-slate-700">
                ⌘K
              </kbd>
            </button>

            {/* ASK EARTH AI Assistant */}
            <button
              onClick={openAskEarth}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 text-emerald-300 hover:text-emerald-200 hover:border-emerald-400/50 text-xs font-mono font-semibold shadow-sm transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="hidden sm:inline">ASK EARTH AI</span>
              <span className="sm:hidden">AI</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={openMobileMenu}
              className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Open mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
