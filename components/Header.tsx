
import React from 'react';
import { Mother } from '../types';

interface HeaderProps {
  mother: Mother;
  onToggleSidebar: () => void;
  onNavigate: (section: string) => void;
  isGuest?: boolean;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ mother, onToggleSidebar, onNavigate, isGuest, onLogout }) => {
  return (
    <header className="glass shadow-sm py-4 px-4 md:px-8 sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <button 
            onClick={onToggleSidebar} 
            className="mr-5 text-gray-800 md:hidden p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => onNavigate('dashboard')}
          >
            <div className="bg-vax-primary p-2 rounded-xl mr-3 shadow-lg group-hover:scale-105 transition-transform">
              <i className="fas fa-syringe text-white text-xl"></i>
            </div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tighter">
              VaxApp<span className="text-vax-secondary">.UG</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          {!isGuest && (
            <button 
              className="text-gray-700 hover:text-vax-primary transition-all relative p-2 hover:bg-black/5 rounded-full"
              onClick={() => onNavigate('notifications')}
            >
              <i className="fas fa-bell text-xl"></i>
              <span className="absolute top-1 right-1 bg-vax-danger text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center border-2 border-white shadow-sm">2</span>
            </button>
          )}
          {isGuest ? (
            <button
              onClick={onLogout}
              className="bg-vax-primary text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-blue-600 transition-all"
            >
              Log In
            </button>
          ) : (
            <div 
              className="flex items-center space-x-3 cursor-pointer group bg-black/5 hover:bg-black/10 px-3 py-1.5 rounded-full transition-all"
              onClick={() => onNavigate('profile')}
            >
              <img 
                src={mother.photoUrl} 
                alt="Profile" 
                className="w-8 h-8 rounded-full border border-white/50 object-cover shadow-sm group-hover:scale-110 transition-transform" 
              />
              <span className="font-bold text-sm text-gray-800 hidden md:block">{mother.name.split(' ')[0]}</span>
              <i className="fas fa-chevron-down text-[10px] text-gray-500 hidden md:block"></i>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
