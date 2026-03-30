
import React, { useState } from 'react';
import { Child } from '../types';

interface DigitalCardProps {
  children: Child[];
  initialChildId: string | null;
}

const DigitalCard: React.FC<DigitalCardProps> = ({ children, initialChildId }) => {
  const [selectedChildId, setSelectedChildId] = useState(initialChildId || children[0]?.id);
  const child = children.find(c => c.id === selectedChildId);

  if (!child) return null;

  return (
    <div className="animate-fade-in space-y-4 sm:space-y-6 flex flex-col items-center w-full">
      <div className="w-full flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <h2 className="text-lg sm:text-2xl font-black text-gray-800 tracking-tight">Digital Vaccination Card</h2>
        <select 
          value={selectedChildId}
          onChange={(e) => setSelectedChildId(e.target.value)}
          className="bg-white border p-2 rounded-xl text-[10px] sm:text-xs font-bold shadow-sm outline-none focus:ring-2 focus:ring-vax-primary w-full sm:w-auto"
        >
          {children.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div className="w-full max-w-sm bg-gradient-to-br from-vax-primary to-vax-accent p-0.5 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden mx-auto">
        <div className="bg-white p-4 sm:p-6 rounded-[calc(1rem-2px)] sm:rounded-[calc(1.5rem-2px)] relative">
          <div className="flex justify-between items-start mb-4 sm:mb-8">
            <div className="w-8 h-6 sm:w-12 sm:h-10 bg-gradient-to-tr from-yellow-300 to-yellow-600 rounded-md flex items-center justify-center shrink-0">
              <div className="grid grid-cols-2 gap-0.5">
                <div className="w-2 h-2 sm:w-3 sm:h-3 border border-black/20 rounded-sm"></div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 border border-black/20 rounded-sm"></div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 border border-black/20 rounded-sm"></div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 border border-black/20 rounded-sm"></div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[7px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Ministry of Health Uganda</p>
              <h1 className="text-sm sm:text-lg font-black text-vax-primary leading-tight">VaxApp<span className="text-vax-secondary">.UG</span></h1>
            </div>
          </div>

          <div className="flex flex-col items-center mb-4 sm:mb-8">
            <div className="w-28 h-28 sm:w-48 sm:h-48 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center p-2 sm:p-4">
              <svg viewBox="0 0 100 100" className="w-full h-full text-vax-primary">
                <path d="M0,0 h30 v10 h-20 v20 h-10 z M70,0 h30 v30 h-10 v-20 h-20 z M0,70 h10 v20 h20 v10 h-30 z M70,90 v10 h30 v-30 h-10 v20 z" fill="currentColor"/>
                <rect x="25" y="25" width="50" height="50" fill="currentColor" opacity="0.1"/>
                <text x="50" y="55" textAnchor="middle" fontSize="6" className="font-black">HEALTH SCAN QR</text>
              </svg>
            </div>
            <p className="mt-2 sm:mt-4 text-[7px] sm:text-[10px] text-gray-400 font-bold uppercase">ID: {child.id.toUpperCase()}-2025-VUG</p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <img src={child.photoUrl} alt={child.name} className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-vax-secondary object-cover" />
              <div className="flex-1 overflow-hidden">
                <h3 className="font-bold text-xs sm:text-base text-gray-800 leading-none truncate">{child.name}</h3>
                <p className="text-[8px] sm:text-xs text-gray-400 mt-1">Verified Holder</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-3 sm:pt-4 border-t border-gray-50">
              <div>
                <p className="text-[6px] sm:text-[8px] font-bold text-gray-400 uppercase">Status</p>
                <p className="text-[10px] sm:text-sm font-black text-vax-success">UP TO DATE</p>
              </div>
              <div className="text-right">
                <p className="text-[6px] sm:text-[8px] font-bold text-gray-400 uppercase">Coverage</p>
                <p className="text-[10px] sm:text-sm font-black text-gray-800">{child.progress}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
        <button className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between hover:bg-gray-50 group">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <i className="fas fa-file-pdf text-red-500 text-sm sm:text-lg"></i>
            <span className="font-black text-[10px] sm:text-sm text-gray-700">Download PDF Pass</span>
          </div>
          <i className="fas fa-chevron-right text-[10px] text-gray-300 group-hover:text-vax-primary transition-colors"></i>
        </button>
        <button className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-between hover:bg-gray-50 group">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <i className="fas fa-shield-virus text-vax-success text-sm sm:text-lg"></i>
            <span className="font-black text-[10px] sm:text-sm text-gray-700">Records History</span>
          </div>
          <i className="fas fa-chevron-right text-[10px] text-gray-300 group-hover:text-vax-primary transition-colors"></i>
        </button>
      </div>
    </div>
  );
};

export default DigitalCard;
