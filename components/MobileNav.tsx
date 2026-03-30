
import React from 'react';

interface MobileNavProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ activeSection, onNavigate }) => {
  const items = [
    { id: 'dashboard', label: 'Home', icon: 'fa-home' },
    { id: 'children', label: 'Children', icon: 'fa-child' },
    { id: 'timeline', label: 'Schedule', icon: 'fa-calendar-alt' },
    { id: 'profile', label: 'Profile', icon: 'fa-user-circle' },
    { id: 'settings', label: 'Settings', icon: 'fa-cog' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-20 md:hidden border-t border-gray-100 px-2">
      <div className="flex justify-around items-center h-16">
        {items.map((item) => (
          <button 
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center space-y-1 w-full h-full transition-colors ${
              activeSection === item.id ? 'text-vax-primary' : 'text-gray-400'
            }`}
          >
            <i className={`fas ${item.icon} text-lg`}></i>
            <span className={`text-[10px] font-bold ${activeSection === item.id ? 'opacity-100' : 'opacity-70'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default MobileNav;
