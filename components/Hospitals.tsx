
import React, { useState } from 'react';
import { MOCK_HOSPITALS } from '../constants';
import { Hospital } from '../types';

const Hospitals: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [bookingHospital, setBookingHospital] = useState<Hospital | null>(null);

  const filteredHospitals = MOCK_HOSPITALS.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDirections = (hospital: Hospital) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${hospital.coordinates.lat},${hospital.coordinates.lng}`;
    window.open(url, '_blank');
  };

  const getHospitalIcon = (type: string) => {
    switch (type) {
      case 'National':
      case 'Regional':
        return 'fa-hospital';
      case 'Private':
        return 'fa-building-medical';
      case 'HC IV':
      case 'Clinic':
        return 'fa-clinic-medical';
      default:
        return 'fa-hospital-user';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'National': return 'bg-purple-500/10 text-purple-600 ring-purple-500/20';
      case 'Regional': return 'bg-blue-500/10 text-blue-600 ring-blue-500/20';
      case 'Private': return 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20';
      case 'HC IV': return 'bg-amber-500/10 text-amber-600 ring-amber-500/20';
      default: return 'bg-gray-500/10 text-gray-600 ring-gray-500/20';
    }
  };

  return (
    <div className="animate-fade-in space-y-6 sm:space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-3xl font-black text-gray-900 tracking-tight">Health Facilities</h2>
          <p className="text-gray-500 font-medium">Find vaccination points and schedule appointments across Uganda.</p>
        </div>
      </div>

      <div className="relative group">
        <input 
          type="text" 
          placeholder="Search by hospital name, area or district..." 
          className="w-full pl-14 pr-6 py-4 sm:py-5 bg-white border border-gray-100 rounded-2xl sm:rounded-[2rem] shadow-sm group-hover:shadow-md focus:ring-4 focus:ring-vax-primary/5 outline-none transition-all font-medium text-gray-700"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="absolute left-5 top-1/2 -translate-y-1/2 w-7 h-7 bg-vax-primary/10 text-vax-primary rounded-lg flex items-center justify-center">
          <i className="fas fa-search text-xs"></i>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {filteredHospitals.map((hospital) => (
          <div 
            key={hospital.id} 
            className="bg-white/80 backdrop-blur-sm rounded-[2rem] p-5 sm:p-7 shadow-sm border border-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
          >
            {/* Header: Type & Distance */}
            <div className="flex justify-between items-center mb-5">
              <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ring-1 ${getTypeColor(hospital.type)}`}>
                <i className={`fas ${getHospitalIcon(hospital.type)} mr-1.5`}></i>
                {hospital.type} FACILITY
              </span>
              <div className="flex flex-col items-end">
                <span className="text-xs font-black text-vax-primary flex items-center">
                   <i className="fas fa-location-arrow mr-1.5 text-[10px]"></i>
                   {hospital.distance}
                </span>
                <p className="text-[8px] text-gray-400 font-black uppercase tracking-tighter">Nearby</p>
              </div>
            </div>

            {/* Content: Name & Details */}
            <div className="flex-1 space-y-4">
              <h3 className="text-lg sm:text-xl font-black text-gray-900 leading-tight group-hover:text-vax-primary transition-colors">
                {hospital.name}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3 group/item">
                  <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 group-hover/item:bg-vax-danger/10 transition-colors">
                    <i className="fas fa-map-location-dot text-gray-400 group-hover/item:text-vax-danger text-xs"></i>
                  </div>
                  <p className="text-sm font-medium text-gray-600 pt-1.5">{hospital.location}</p>
                </div>

                <div className="flex items-start space-x-3 group/item">
                  <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 group-hover/item:bg-vax-primary/10 transition-colors">
                    <i className="fas fa-phone-volume text-gray-400 group-hover/item:text-vax-primary text-xs"></i>
                  </div>
                  <div className="pt-1.5">
                    <p className="text-sm font-black text-gray-800">{hospital.contact}</p>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Contact Support</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-6 mt-6 border-t border-gray-100/50">
              <button 
                onClick={() => setBookingHospital(hospital)}
                className="group/btn relative overflow-hidden bg-vax-primary text-white py-3 sm:py-4 rounded-xl sm:rounded-2xl text-xs font-black shadow-lg shadow-vax-primary/20 hover:shadow-vax-primary/40 transition-all active:scale-[0.98]"
              >
                <span className="relative z-10">BOOK DOSE</span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform"></div>
              </button>
              <button 
                onClick={() => handleDirections(hospital)}
                className="bg-gray-100/50 text-gray-700 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-xs font-black border border-white hover:bg-white hover:shadow-md transition-all flex items-center justify-center active:scale-[0.98]"
              >
                <i className="fas fa-directions mr-2 text-vax-primary"></i>
                NAVIGATE
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {bookingHospital && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl animate-fade-in mx-2 border border-white/20">
            <div className="p-6 sm:p-8 bg-vax-primary text-white relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -mr-10 -mt-10"></div>
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-2 block">Appointment Request</span>
                  <h3 className="text-xl font-black">{bookingHospital.name}</h3>
                </div>
                <button onClick={() => setBookingHospital(null)} className="bg-white/10 hover:bg-white/20 p-2.5 rounded-xl transition-colors">
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
            
            <form className="p-6 sm:p-8 space-y-5" onSubmit={(e) => { e.preventDefault(); setBookingHospital(null); alert('Appointment Scheduled Successfully!'); }}>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 block">Select Child</label>
                <select className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 outline-none font-bold text-gray-700 focus:ring-2 focus:ring-vax-primary/20 transition-all cursor-pointer">
                  <option>Maria Auma</option>
                  <option>Michael Kato</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 block">Vaccine Dose</label>
                <select className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 outline-none font-bold text-gray-700 focus:ring-2 focus:ring-vax-primary/20 transition-all cursor-pointer">
                  <option>Pentavalent 1</option>
                  <option>PCV 1</option>
                  <option>Other / General Check-up</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 block">Preferred Date</label>
                  <input type="date" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 outline-none font-bold text-gray-700 focus:ring-2 focus:ring-vax-primary/20 transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 block">Time Slot</label>
                  <input type="time" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 outline-none font-bold text-gray-700 focus:ring-2 focus:ring-vax-primary/20 transition-all" />
                </div>
              </div>

              <div className="pt-6">
                 <button type="submit" className="w-full bg-vax-secondary text-white py-4 sm:py-5 rounded-2xl font-black shadow-xl shadow-vax-secondary/20 hover:shadow-vax-secondary/40 transition-all hover:scale-[1.02] active:scale-100 tracking-widest">
                    CONFIRM APPOINTMENT
                 </button>
                 <p className="text-center text-[10px] text-gray-400 font-medium mt-4">A confirmation SMS will be sent to your registered number.</p>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hospitals;
