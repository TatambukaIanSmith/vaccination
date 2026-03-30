
import React from 'react';
import { MOCK_NOTIFICATIONS } from '../constants';

const Notifications: React.FC = () => {
  return (
    <div className="animate-fade-in space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Alerts & Reminders</h2>
        <button className="text-vax-primary text-sm font-bold hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {MOCK_NOTIFICATIONS.map((notif) => (
          <div 
            key={notif.id} 
            className={`bg-white p-5 rounded-2xl shadow-sm border-l-4 flex items-start space-x-4 group hover:shadow-md transition-all ${
              notif.status === 'danger' ? 'border-vax-danger' : 
              notif.status === 'warning' ? 'border-vax-warning' : 'border-vax-info'
            }`}
          >
            <div className={`p-3 rounded-xl shrink-0 ${
              notif.status === 'danger' ? 'bg-vax-danger/10 text-vax-danger' : 
              notif.status === 'warning' ? 'bg-vax-warning/10 text-vax-warning' : 'bg-vax-info/10 text-vax-info'
            }`}>
               <i className={`fas ${notif.status === 'danger' ? 'fa-exclamation-triangle' : 'fa-info-circle'} text-lg`}></i>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <p className="font-bold text-gray-800">{notif.type === 'urgent' ? 'URGENT ALERT' : 'System Update'}</p>
                <span className="text-[10px] text-gray-400 font-bold uppercase">{notif.timestamp}</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{notif.text}</p>
              <div className="mt-3 flex space-x-4">
                 <button className="text-vax-primary text-xs font-bold hover:underline">Take Action</button>
                 <button className="text-gray-400 text-xs font-bold hover:underline">Dismiss</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-100 p-8 rounded-2xl text-center">
         <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <i className="fas fa-check text-vax-success text-2xl"></i>
         </div>
         <h3 className="font-bold text-gray-800">You're all caught up!</h3>
         <p className="text-sm text-gray-500 max-w-xs mx-auto mt-2">No new general updates for your current region at this moment.</p>
      </div>
    </div>
  );
};

export default Notifications;
