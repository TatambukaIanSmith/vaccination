
import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  activeSection: string;
  onNavigate: (section: string) => void;
  onClose: () => void;
  isGuest?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeSection, onNavigate, onClose, isGuest }) => {
  const allNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-line' },
    { id: 'children', label: 'My Children', icon: 'fa-child' },
    { id: 'digital-card', label: 'Digital Card', icon: 'fa-id-card' },
    { id: 'timeline', label: 'Schedule', icon: 'fa-calendar-alt' },
    { id: 'achievements', label: 'Achievements', icon: 'fa-trophy' },
    { id: 'community', label: 'Community', icon: 'fa-users' },
    { id: 'catalog', label: 'Vaccine Guide', icon: 'fa-book-medical' },
    { id: 'hospitals', label: 'Health Centers', icon: 'fa-hospital' },
    { id: 'notifications', label: 'Alerts', icon: 'fa-bell' },
    { id: 'settings', label: 'Settings', icon: 'fa-cog' },
  ];

  // Guest can only see: dashboard, community, catalog, hospitals
  const guestNavItems = allNavItems.filter(item => 
    ['dashboard', 'community', 'catalog', 'hospitals'].includes(item.id)
  );

  const navItems = isGuest ? guestNavItems : allNavItems;

  const sidebarClasses = `
    fixed md:sticky top-0 md:top-[72px] left-0 h-full md:h-[calc(100vh-72px)] 
    w-64 glass-dark z-40 transition-all duration-500 ease-in-out border-r border-gray-200/50
    ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    flex flex-col
  `;

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/10 backdrop-blur-sm z-30 md:hidden" 
          onClick={onClose}
        ></div>
      )}
      <aside className={sidebarClasses}>
        <div className="p-6 border-b border-gray-200/50 md:hidden flex justify-between items-center">
           <h2 className="text-xl font-bold text-gray-800">Menu</h2>
           <button onClick={onClose} className="text-gray-500 hover:text-gray-800 p-2">
             <i className="fas fa-times"></i>
           </button>
        </div>
        
        {isGuest && (
          <div className="p-3 m-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-700">
            <i className="fas fa-info-circle mr-2"></i>
            Guest mode - Limited access
          </div>
        )}

        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                w-full text-left py-2.5 px-4 rounded-xl flex items-center space-x-3 transition-all duration-200 group
                ${activeSection === item.id 
                  ? 'bg-vax-primary text-white shadow-lg shadow-vax-primary/20 ring-1 ring-vax-primary/10' 
                  : 'text-gray-600 hover:bg-white/60 hover:text-vax-primary'}
              `}
            >
              <i className={`fas ${item.icon} text-lg w-7 transition-transform group-hover:scale-110 ${activeSection === item.id ? 'text-white' : 'text-gray-400 group-hover:text-vax-primary'}`}></i>
              <span className={`text-sm tracking-tight ${activeSection === item.id ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200/50">
          <button 
            onClick={onClose}
            className="w-full text-left py-2.5 px-4 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 flex items-center space-x-3 transition-all group"
          >
            <i className="fas fa-sign-out-alt text-lg w-7 text-gray-400 group-hover:text-red-500"></i>
            <span className="text-sm font-medium">Log Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
