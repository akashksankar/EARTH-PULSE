import React from 'react';
import { UserRole } from '../types';
import {
  Compass,
  Activity,
  Radio,
  Newspaper,
  Users,
  Globe,
  BookOpen,
  Eye,
  Bell,
  Search,
  Sparkles,
  Bookmark,
  ShieldAlert,
  X,
} from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  openSearch: () => void;
  openAskEarth: () => void;
  mobileMenuOpen: boolean;
  closeMobileMenu: () => void;
  savedCount: number;
  activeAlertsCount: number;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  openSearch,
  openAskEarth,
  mobileMenuOpen,
  closeMobileMenu,
  savedCount,
  activeAlertsCount,
}) => {
  const bottomTabs = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'map', label: 'Map', icon: Activity },
    { id: 'live', label: 'Live', icon: Radio },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'community', label: 'Community', icon: Users },
  ];

  const drawerLinks = [
    { id: 'countries', label: 'Countries & Regions', icon: Globe },
    { id: 'research', label: 'Research Library', icon: BookOpen },
    { id: 'observations', label: 'Field Observations', icon: Eye },
    { id: 'alerts', label: 'Alerts & Hazards', icon: Bell, badge: activeAlertsCount },
  ];

  if (userRole === 'student') {
    drawerLinks.push({ id: 'my-earth', label: 'My Earth Collections', icon: Bookmark, badge: savedCount });
  }

  if (userRole === 'admin') {
    drawerLinks.push({ id: 'admin', label: 'Platform Admin', icon: ShieldAlert, badge: undefined });
  }

  return (
    <>
      {/* Fixed Bottom Mobile Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0c0e12]/95 backdrop-blur-md border-t border-slate-800 text-slate-300">
        <div className="flex items-center justify-around h-14 px-2">
          {bottomTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  closeMobileMenu();
                }}
                className={`flex flex-col items-center justify-center w-full h-full text-[10px] font-mono transition-colors ${
                  isActive ? 'text-emerald-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Sheet */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-sm bg-[#12151c] h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between border-l border-slate-800">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <div className="font-mono font-extrabold text-base text-slate-100 flex items-center gap-1">
                  EARTH<span className="text-emerald-400">//</span>PULSE
                </div>
                <button
                  onClick={closeMobileMenu}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Persona Switcher in Mobile Sheet */}
              <div className="mb-6 p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="text-[11px] font-mono text-slate-400 mb-2 uppercase">Switch User Persona</div>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value as UserRole)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-xs font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
                >
                  <option value="visitor">Visitor (Public)</option>
                  <option value="student">Student (Academic)</option>
                  <option value="researcher">Professor / Researcher</option>
                  <option value="ecologist">Ecologist</option>
                  <option value="activist">Citizen Reporter</option>
                  <option value="admin">Platform Admin</option>
                </select>
              </div>

              {/* Quick AI & Search buttons */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                <button
                  onClick={() => {
                    openSearch();
                    closeMobileMenu();
                  }}
                  className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-mono"
                >
                  <Search className="w-4 h-4 text-slate-400" />
                  <span>Search</span>
                </button>
                <button
                  onClick={() => {
                    openAskEarth();
                    closeMobileMenu();
                  }}
                  className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-semibold"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Ask Earth AI</span>
                </button>
              </div>

              {/* Full Menu Links */}
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-slate-500 px-3 py-1 uppercase">Navigation</div>
                {drawerLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeTab === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => {
                        setActiveTab(link.id);
                        closeMobileMenu();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-mono transition-colors ${
                        isActive
                          ? 'bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20'
                          : 'text-slate-300 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-slate-400" />
                        <span>{link.label}</span>
                      </div>
                      {link.badge !== undefined && link.badge > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          {link.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 text-[11px] font-mono text-slate-500 text-center">
              EARTH//PULSE v2.6.4 • Environmental Intelligence
            </div>
          </div>
        </div>
      )}
    </>
  );
};
