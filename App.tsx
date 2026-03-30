
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import Dashboard from './components/Dashboard';
import ChildrenList from './components/ChildrenList';
import Timeline from './components/Timeline';
import VaccineCatalog from './components/VaccineCatalog';
import Hospitals from './components/Hospitals';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Notifications from './components/Notifications';
import Community from './components/Community';
import Achievements from './components/Achievements';
import DigitalCard from './components/DigitalCard';
import Auth from './components/Auth';
import ChatAssistant from './components/ChatAssistant';
import { MOCK_MOTHER_DATA, MOCK_CHILDREN_DATA } from './constants';
import { AppTheme, Child } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [theme, setTheme] = useState<AppTheme>('default');
  const [children, setChildren] = useState<Child[]>(MOCK_CHILDREN_DATA);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('accessToken');
    if (token) {
      setIsLoggedIn(true);
      // Optionally fetch user data from API
    }
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleNavigate = (section: string, childId?: string) => {
    // Restrict certain sections for guests
    const restrictedSections = ['children', 'timeline', 'achievements', 'digital-card', 'profile', 'settings'];
    
    if (isGuest && restrictedSections.includes(section)) {
      alert('Please log in to access this feature');
      return;
    }

    setActiveSection(section);
    if (childId) setSelectedChildId(childId);
    setIsSidebarOpen(false);
    // Scroll to top of the main container when navigating
    const mainContainer = document.querySelector('main');
    if (mainContainer) mainContainer.scrollTop = 0;
  };

  const handleAddChild = (newChild: Child) => {
    setChildren(prev => [...prev, newChild]);
  };

  const handleLogin = (userData: any) => {
    setUser(userData);
    setIsLoggedIn(true);
    setIsGuest(false);
    setActiveSection('dashboard');
  };

  const handleGuestLogin = () => {
    setIsGuest(true);
    setIsLoggedIn(true);
    setActiveSection('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setIsLoggedIn(false);
    setIsGuest(false);
    setUser(null);
    setActiveSection('dashboard');
  };

  if (!isLoggedIn) {
    return <Auth onLogin={handleLogin} onGuestLogin={handleGuestLogin} />;
  }

  const renderSection = () => {
    // Guest-accessible sections
    const guestSections = ['dashboard', 'hospitals', 'community', 'catalog'];
    
    if (isGuest && !guestSections.includes(activeSection)) {
      return (
        <div className="text-center py-20">
          <i className="fas fa-lock text-6xl text-gray-300 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Feature Locked</h2>
          <p className="text-gray-500 mb-6">Please log in to access this feature</p>
          <button
            onClick={() => {
              handleLogout();
            }}
            className="bg-vax-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all"
          >
            Log In
          </button>
        </div>
      );
    }

    switch (activeSection) {
      case 'dashboard': return <Dashboard mother={MOCK_MOTHER_DATA} children={children} onNavigate={handleNavigate} />;
      case 'children': return <ChildrenList children={children} onAddChild={handleAddChild} onNavigate={handleNavigate} />;
      case 'timeline': return <Timeline children={children} initialChildId={selectedChildId} />;
      case 'catalog': return <VaccineCatalog onNavigate={handleNavigate} />;
      case 'hospitals': return <Hospitals />;
      case 'community': return <Community />;
      case 'achievements': return <Achievements children={children} />;
      case 'digital-card': return <DigitalCard children={children} initialChildId={selectedChildId} />;
      case 'profile': return <Profile mother={MOCK_MOTHER_DATA} />;
      case 'settings': return <Settings currentTheme={theme} onThemeChange={setTheme} />;
      case 'notifications': return <Notifications />;
      default: return <Dashboard mother={MOCK_MOTHER_DATA} children={children} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-vax-bg transition-colors duration-300">
      <Header 
        mother={isGuest ? { name: 'Guest User', age: 0, residence: '', contact: '', region: '', birthHospital: '', photoUrl: '' } : MOCK_MOTHER_DATA} 
        onToggleSidebar={toggleSidebar} 
        onNavigate={handleNavigate}
        isGuest={isGuest}
        onLogout={handleLogout}
      />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar 
          isOpen={isSidebarOpen} 
          activeSection={activeSection} 
          onNavigate={handleNavigate} 
          onClose={() => setIsSidebarOpen(false)}
          isGuest={isGuest}
        />
        <main className="flex-1 overflow-y-auto p-3 sm:p-5 md:p-8 pb-24 md:pb-12">
          <div className="max-w-7xl mx-auto glass p-4 sm:p-6 md:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-xl border-white/40 min-h-full">
            {isGuest && (
              <div className="mb-4 p-3 bg-blue-100 border border-blue-400 text-blue-700 rounded-lg flex items-center justify-between">
                <span><i className="fas fa-info-circle mr-2"></i>You are browsing as a guest. Log in to track vaccinations.</span>
                <button
                  onClick={handleLogout}
                  className="text-blue-700 font-bold hover:underline"
                >
                  Log In
                </button>
              </div>
            )}
            {renderSection()}
          </div>
        </main>
      </div>
      <MobileNav activeSection={activeSection} onNavigate={handleNavigate} isGuest={isGuest} />
      <ChatAssistant />
    </div>
  );
};

export default App;
