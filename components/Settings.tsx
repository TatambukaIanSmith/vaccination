
import React, { useState } from 'react';
import { AppTheme } from '../types';

interface SettingsProps {
  currentTheme: AppTheme;
  onThemeChange: (theme: AppTheme) => void;
}

const Settings: React.FC<SettingsProps> = ({ currentTheme, onThemeChange }) => {
  const [frequency, setFrequency] = useState('3');
  const [notificationTime, setNotificationTime] = useState('09:00');

  const themes: { id: AppTheme; name: string; primary: string; secondary: string }[] = [
    { id: 'default', name: 'Sky Blue', primary: '#1E40AF', secondary: '#F68B1E' },
    { id: 'midnight', name: 'Midnight', primary: '#6366f1', secondary: '#f43f5e' },
    { id: 'nature', name: 'Nature', primary: '#059669', secondary: '#fbbf24' },
    { id: 'sunset', name: 'Sunset', primary: '#be185d', secondary: '#0ea5e9' },
  ];

  return (
    <div className="animate-fade-in space-y-6 pb-20">
      <h2 className="text-2xl font-bold text-gray-800">App Settings</h2>

      <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 space-y-10">
        
        {/* Theme Preference */}
        <section>
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-vax-primary/10 text-vax-primary rounded-lg flex items-center justify-center">
              <i className="fas fa-palette text-sm"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Theme Preference</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => onThemeChange(t.id)}
                className={`relative group flex flex-col items-center p-4 rounded-2xl border-2 transition-all ${
                  currentTheme === t.id 
                    ? 'border-vax-primary bg-vax-primary/5 shadow-md' 
                    : 'border-gray-100 hover:border-vax-primary/30'
                }`}
              >
                <div className="flex space-x-1 mb-3">
                  <div className="w-6 h-6 rounded-full shadow-sm" style={{ backgroundColor: t.primary }}></div>
                  <div className="w-6 h-6 rounded-full shadow-sm" style={{ backgroundColor: t.secondary }}></div>
                </div>
                <span className={`text-xs font-black uppercase tracking-tight ${currentTheme === t.id ? 'text-vax-primary' : 'text-gray-400'}`}>
                  {t.name}
                </span>
                {currentTheme === t.id && (
                  <div className="absolute -top-2 -right-2 bg-vax-primary text-white w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                    <i className="fas fa-check text-[10px]"></i>
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Notification Delivery Channels */}
        <section className="pt-8 border-t border-gray-100">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-vax-primary/10 text-vax-primary rounded-lg flex items-center justify-center">
              <i className="fas fa-bullhorn text-sm"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Notification Channels</h3>
          </div>
          
          <div className="space-y-4">
            {[
              { id: 'sms', label: 'SMS Reminders', desc: 'Receive instant text alerts to your registered mobile number.' },
              { id: 'push', label: 'Push Notifications', desc: 'App notifications delivered directly to your device.' },
              { id: 'email', label: 'Email Updates', desc: 'Detailed vaccination reports and health tips via email.' }
            ].map(item => (
              <div key={item.id} className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl border border-transparent hover:border-gray-100 transition-all">
                <div className="flex-1 pr-4">
                  <p className="font-bold text-gray-700">{item.label}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={item.id !== 'email'} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vax-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </section>

        {/* Reminder Configuration */}
        <section className="pt-8 border-t border-gray-100">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-vax-secondary/10 text-vax-secondary rounded-lg flex items-center justify-center">
              <i className="fas fa-stopwatch text-sm"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Reminder Schedule</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Reminder Frequency</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: '1', label: '1 Day Before' },
                  { value: '3', label: '3 Days Before' },
                  { value: '7', label: '1 Week Before' }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setFrequency(opt.value)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
                      frequency === opt.value
                        ? 'bg-vax-primary border-vax-primary text-white shadow-md'
                        : 'bg-white border-gray-200 text-gray-500 hover:border-vax-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400">Choose how far in advance you want to be notified of a due dose.</p>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Preferred Alert Time</label>
              <div className="relative">
                <input
                  type="time"
                  value={notificationTime}
                  onChange={(e) => setNotificationTime(e.target.value)}
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-vax-primary outline-none transition-all"
                />
                <i className="far fa-clock absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"></i>
              </div>
              <p className="text-xs text-gray-400">Your notifications will arrive at this time on the scheduled days.</p>
            </div>
          </div>
        </section>

        {/* Language & Region */}
        <section className="pt-8 border-t border-gray-100">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-vax-accent/10 text-vax-accent rounded-lg flex items-center justify-center">
              <i className="fas fa-globe text-sm"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Language & Region</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-2">Display Language</label>
              <select className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold text-gray-700 outline-none focus:ring-2 focus:ring-vax-primary transition-all">
                <option>English</option>
                <option>Luganda</option>
                <option>Kiswahili</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-2">Primary Region</label>
              <select className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold text-gray-700 outline-none focus:ring-2 focus:ring-vax-primary transition-all">
                <option>Central Uganda</option>
                <option>Eastern Uganda</option>
                <option>Northern Uganda</option>
                <option>Western Uganda</option>
              </select>
            </div>
          </div>
        </section>

        <div className="pt-4 flex justify-end">
           <button 
             onClick={() => alert('Settings Saved Successfully!')}
             className="bg-vax-primary text-white px-10 py-3 rounded-xl font-bold shadow-lg hover:bg-vax-primary/90 transition-all active:scale-[0.98]"
           >
              Save Changes
           </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
