
import React, { useState } from 'react';

const HealthWorkerDashboard: React.FC = () => {
  const [scanMode, setScanMode] = useState(false);

  const stats = [
    { label: 'Vaccinations Today', value: '42', icon: 'fa-syringe', color: 'bg-blue-500' },
    { label: 'Pending Appointments', value: '18', icon: 'fa-clock', color: 'bg-orange-500' },
    { label: 'Critical Stock Alerts', value: '2', icon: 'fa-exclamation-triangle', color: 'bg-red-500' },
    { label: 'Regional Rank', value: '#4', icon: 'fa-award', color: 'bg-green-500' },
  ];

  const patientQueue = [
    { id: 1, name: 'Maria Auma', age: '6 Months', dose: 'Pentavalent 1', status: 'In Facility' },
    { id: 2, name: 'Juma Kato', age: '1 Year', dose: 'Measles-Rubella 1', status: 'Waiting' },
    { id: 3, name: 'Esther Nakato', age: 'Birth', dose: 'BCG', status: 'Expected' },
  ];

  const inventory = [
    { name: 'BCG', level: 85, status: 'Healthy' },
    { name: 'Polio (OPV)', level: 12, status: 'Critical' },
    { name: 'Pentavalent', level: 45, status: 'Moderate' },
    { name: 'PCV', level: 60, status: 'Healthy' },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Health Worker Portal</h2>
          <p className="text-gray-500 font-medium">Mulago National Referral Hospital - Station B</p>
        </div>
        <button 
          onClick={() => setScanMode(true)}
          className="bg-vax-primary text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-transform flex items-center space-x-3 active:scale-100"
        >
          <i className="fas fa-qrcode text-xl"></i>
          <span>SCAN VAX-CARD</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white/80 p-6 rounded-[2rem] shadow-sm border border-white/50">
            <div className={`${stat.color} w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-black text-gray-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Patient Queue */}
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-[2.5rem] shadow-sm border border-white/30">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-gray-900 flex items-center">
              <div className="w-2 h-6 bg-vax-primary rounded-full mr-3"></div>
              Active Patient Queue
            </h3>
            <span className="bg-gray-100 px-4 py-1 rounded-full text-[10px] font-black text-gray-400 uppercase">Live Update</span>
          </div>
          <div className="space-y-4">
            {patientQueue.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-5 bg-gray-50 rounded-[1.5rem] border border-white group hover:bg-white hover:shadow-md transition-all">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-vax-primary/10 rounded-2xl flex items-center justify-center font-black text-vax-primary">
                    {p.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-gray-800">{p.name}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{p.age} • {p.dose}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`text-[9px] font-black px-3 py-1 rounded-lg uppercase ${
                    p.status === 'In Facility' ? 'bg-vax-success/10 text-vax-success' :
                    p.status === 'Waiting' ? 'bg-orange-100 text-orange-600' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {p.status}
                  </span>
                  <button className="text-vax-primary text-[10px] font-black mt-2 hover:underline">RECORD</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Management */}
        <div className="bg-black/90 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 w-48 h-48 bg-vax-secondary/10 blur-[80px] rounded-full"></div>
          <div className="relative z-10">
            <h3 className="text-xl font-black mb-8 flex items-center">
              <div className="w-2 h-6 bg-vax-secondary rounded-full mr-3"></div>
              Vaccine Inventory
            </h3>
            <div className="space-y-6">
              {inventory.map((inv, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-black tracking-tight">{inv.name}</span>
                    <span className={`text-[10px] font-black uppercase ${
                      inv.status === 'Critical' ? 'text-red-500 animate-pulse' : 
                      inv.status === 'Moderate' ? 'text-vax-secondary' : 'text-vax-success'
                    }`}>
                      {inv.level}% - {inv.status}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        inv.status === 'Critical' ? 'bg-red-500' : 
                        inv.status === 'Moderate' ? 'bg-vax-secondary' : 'bg-vax-success'
                      }`}
                      style={{ width: `${inv.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 bg-white/10 hover:bg-white/20 py-4 rounded-2xl text-xs font-black tracking-widest transition-all">
              REQUEST RESTOCK
            </button>
          </div>
        </div>
      </div>

      {/* QR Scanner Modal */}
      {scanMode && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-6">
          <div className="w-full max-w-lg space-y-8 text-center animate-fade-in">
            <div className="relative mx-auto w-64 h-64 border-4 border-vax-primary rounded-[2rem] p-4 flex items-center justify-center overflow-hidden bg-black shadow-[0_0_50px_rgba(30,64,175,0.4)]">
              <i className="fas fa-qrcode text-9xl text-vax-primary opacity-20"></i>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vax-primary/20 to-transparent h-12 top-0 animate-[scan_2s_ease-in-out_infinite]"></div>
              <p className="absolute inset-0 flex items-center justify-center text-white font-black text-sm tracking-widest">CAMERA ACTIVE</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-white">Position QR Code</h3>
              <p className="text-white/50 text-sm font-medium">Scanning the digital vaccination pass for instant verification.</p>
            </div>
            <div className="flex space-x-4">
              <button 
                onClick={() => { setScanMode(false); alert('Record Verified: Maria Auma (DOB: 15/08/2024). All doses confirmed.'); }}
                className="flex-1 bg-white text-gray-900 py-4 rounded-2xl font-black shadow-xl"
              >
                SIMULATE SCAN
              </button>
              <button 
                onClick={() => setScanMode(false)}
                className="px-8 bg-red-500 text-white py-4 rounded-2xl font-black shadow-xl"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: -10%; }
          100% { top: 90%; }
        }
      `}</style>
    </div>
  );
};

export default HealthWorkerDashboard;
