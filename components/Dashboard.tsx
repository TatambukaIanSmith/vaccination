
import React, { useState, useEffect } from 'react';
import { Mother, DoseStatus, Child } from '../types';
import { MOCK_CAROUSEL_DATA, MOCK_NOTIFICATIONS } from '../constants';
import ProgressCircle from './ui/ProgressCircle';

interface DashboardProps {
  mother: Mother;
  children: Child[];
  onNavigate: (section: string, childId?: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ mother, children, onNavigate }) => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % MOCK_CAROUSEL_DATA.length);
    }, 7000); 
    return () => clearInterval(timer);
  }, []);

  const emergencyAlerts = MOCK_NOTIFICATIONS.filter(n => n.type === 'emergency');

  return (
    <div className="space-y-4 sm:space-y-6 animate-fade-in">
      {/* Emergency Outbreak Alerts */}
      {emergencyAlerts.map(alert => (
        <div 
          key={alert.id} 
          className="bg-red-500/90 backdrop-blur-md border border-white/20 p-3 sm:p-5 rounded-2xl sm:rounded-[1.5rem] flex items-start space-x-3 sm:space-x-4 shadow-xl animate-pulse cursor-pointer"
          onClick={() => onNavigate('notifications')}
        >
          <div className="bg-white/20 p-2 sm:p-3 rounded-xl shrink-0">
            <i className="fas fa-biohazard text-white text-base sm:text-2xl"></i>
          </div>
          <div className="flex-1">
            <h4 className="text-[9px] sm:text-sm font-black text-white uppercase tracking-widest">Emergency Health Alert</h4>
            <p className="text-[11px] sm:text-sm text-white/90 mt-1 font-medium line-clamp-2 sm:line-clamp-none">{alert.text}</p>
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); onNavigate('hospitals'); }} 
            className="hidden sm:block bg-white text-red-600 px-4 py-2 rounded-xl text-xs font-black shadow-md hover:bg-gray-50 transition-colors"
          >
            VIEW CLINICS
          </button>
        </div>
      ))}

      {/* Main Stats Summary */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div 
          className="bg-white/80 p-3 sm:p-5 rounded-2xl sm:rounded-[2rem] shadow-sm border border-white/50 flex items-center space-x-3 sm:space-x-4 cursor-pointer hover:bg-white transition-all group"
          onClick={() => onNavigate('children')}
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-vax-primary/10 text-vax-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
            <i className="fas fa-child text-base sm:text-xl"></i>
          </div>
          <div>
            <p className="text-[9px] sm:text-[10px] text-gray-400 font-black uppercase">Family</p>
            <p className="text-xs sm:text-base font-black text-gray-900">{children.length} Children</p>
          </div>
        </div>
        <div className="bg-white/80 p-3 sm:p-5 rounded-2xl sm:rounded-[2rem] shadow-sm border border-white/50 flex items-center space-x-3 sm:space-x-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-vax-success/10 text-vax-success rounded-xl flex items-center justify-center shrink-0">
            <i className="fas fa-check-double text-base sm:text-xl"></i>
          </div>
          <div>
            <p className="text-[9px] sm:text-[10px] text-gray-400 font-black uppercase">Success</p>
            <p className="text-xs sm:text-base font-black text-gray-900">85% Cover</p>
          </div>
        </div>
        <button 
          onClick={() => onNavigate('digital-card')} 
          className="bg-vax-primary p-3 sm:p-5 rounded-2xl sm:rounded-[2rem] shadow-lg flex items-center space-x-3 sm:space-x-4 text-white hover:scale-[1.02] transition-all active:scale-100"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
            <i className="fas fa-qrcode text-base sm:text-xl"></i>
          </div>
          <div className="text-left">
            <p className="text-[9px] sm:text-[10px] font-black uppercase text-white/70">ID Card</p>
            <p className="text-xs sm:text-base font-black">Digital Pass</p>
          </div>
        </button>
        <button 
          onClick={() => onNavigate('community')} 
          className="bg-vax-secondary p-3 sm:p-5 rounded-2xl sm:rounded-[2rem] shadow-lg flex items-center space-x-3 sm:space-x-4 text-white hover:scale-[1.02] transition-all active:scale-100"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
            <i className="fas fa-users text-base sm:text-xl"></i>
          </div>
          <div className="text-left">
            <p className="text-[9px] sm:text-[10px] font-black uppercase text-white/70">Forum</p>
            <p className="text-xs sm:text-base font-black">Community</p>
          </div>
        </button>
      </div>

      {/* Regional News Carousel */}
      <div className="group relative bg-white/20 rounded-2xl sm:rounded-[2.5rem] shadow-xl h-56 sm:h-72 md:h-80 overflow-hidden border border-white/30">
        <div 
          className="flex h-full transition-transform duration-[800ms] cubic-bezier(0.4, 0, 0.2, 1)" 
          style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
        >
          {MOCK_CAROUSEL_DATA.map((item, idx) => (
            <div key={idx} className="min-w-full h-full relative overflow-hidden">
              <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-[15s] linear scale-100 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5 sm:p-12">
                <div className="text-white max-w-xl animate-fade-in">
                  <span className="bg-vax-secondary text-white text-[9px] sm:text-[10px] font-black px-4 py-1.5 rounded-full uppercase mb-2 sm:mb-5 inline-block tracking-widest shadow-xl ring-1 ring-white/20">REGIONAL UPDATE</span>
                  <h3 className="text-lg sm:text-3xl md:text-4xl font-black mb-1 sm:mb-3 tracking-tight leading-none drop-shadow-md">{item.title}</h3>
                  <p className="text-[11px] sm:text-base md:text-lg opacity-90 font-medium line-clamp-2 text-gray-50 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Improved Navigation Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
          {MOCK_CAROUSEL_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCarouselIndex(idx)}
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 shadow-sm ${
                carouselIndex === idx ? 'bg-white w-8 sm:w-12 opacity-100' : 'bg-white/30 w-1.5 sm:w-2 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Children Overview Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4">
        <h2 className="text-lg sm:text-2xl font-black text-gray-900 flex items-center tracking-tight">
          <div className="bg-red-500 w-1 sm:w-2 h-5 sm:h-8 rounded-full mr-2 sm:mr-3"></div>
          Child Health Tracker
        </h2>
        <button 
          onClick={() => onNavigate('achievements')} 
          className="text-vax-primary text-[9px] sm:text-xs font-black bg-white/80 hover:bg-white px-3 sm:px-5 py-2 rounded-xl sm:rounded-2xl border border-white shadow-sm transition-all flex items-center self-start sm:self-auto"
        >
          <i className="fas fa-medal mr-2 text-vax-secondary"></i> My Milestones
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
        {children.map(child => (
          <div 
            key={child.id}
            className={`bg-white/90 backdrop-blur-sm p-4 sm:p-7 rounded-2xl sm:rounded-[2.5rem] shadow-sm border-l-4 sm:border-l-8 hover:shadow-2xl transition-all cursor-pointer group ${child.nextDose.status === DoseStatus.Overdue ? 'border-red-500' : 'border-vax-primary'}`}
            onClick={() => onNavigate('timeline', child.id)}
          >
            <div className="flex justify-between items-start mb-4 sm:mb-8">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="relative">
                  <img src={child.photoUrl} alt={child.name} className="w-10 h-10 sm:w-16 sm:h-16 rounded-xl border-2 border-white object-cover shadow-md group-hover:scale-105 transition-transform" />
                  <div className="absolute -bottom-1 -right-1 bg-vax-success w-2.5 h-2.5 sm:w-4 sm:h-4 rounded-full border-2 border-white shadow-sm"></div>
                </div>
                <div>
                  <h4 className="font-black text-sm sm:text-xl text-gray-900 line-clamp-1">{child.name}</h4>
                  <p className="text-[8px] sm:text-[10px] text-gray-400 font-black uppercase tracking-widest">6 MONTHS • {child.gender}</p>
                </div>
              </div>
              <div className="scale-75 sm:scale-100 origin-top-right">
                <ProgressCircle percentage={child.progress} isOverdue={child.nextDose.status === DoseStatus.Overdue} />
              </div>
            </div>
            
            <div className="bg-gray-100/50 p-3 sm:p-5 rounded-xl sm:rounded-[2rem] mb-4 sm:mb-6 border border-white/20">
              <p className="text-[8px] sm:text-[10px] text-gray-400 font-black uppercase mb-1 flex items-center">
                <i className="fas fa-hourglass-half mr-2 text-vax-secondary"></i> Upcoming Dose
              </p>
              <p className={`font-black text-xs sm:text-base ${child.nextDose.status === DoseStatus.Overdue ? 'text-red-500' : 'text-vax-primary'}`}>
                {child.nextDose.name} <span className="mx-1 opacity-10">|</span> <span className="text-gray-900">{child.nextDose.due}</span>
              </p>
            </div>

            <div className="flex space-x-2">
              <button 
                onClick={(e) => { e.stopPropagation(); onNavigate('hospitals'); }}
                className="flex-1 bg-vax-primary text-white py-2.5 sm:py-3.5 rounded-xl text-[9px] sm:text-xs font-black shadow-lg hover:shadow-vax-primary/40 transition-all hover:-translate-y-0.5"
              >
                RECORD DOSE
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onNavigate('digital-card', child.id); }} 
                className="px-3 sm:px-5 bg-white text-gray-700 py-2.5 sm:py-3.5 rounded-xl text-xs sm:text-sm font-black border border-gray-100 shadow-sm hover:bg-gray-50 transition-all active:scale-95"
              >
                <i className="fas fa-qrcode"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
