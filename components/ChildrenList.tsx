
import React, { useState } from 'react';
import ProgressCircle from './ui/ProgressCircle';
import { DoseStatus, Child } from '../types';

interface ChildrenListProps {
  children: Child[];
  onAddChild: (child: Child) => void;
  onNavigate: (section: string, childId?: string) => void;
}

const ChildrenList: React.FC<ChildrenListProps> = ({ children, onAddChild, onNavigate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    gender: 'Female' as 'Male' | 'Female',
    photoUrl: ''
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Calculate household stats
  const totalProgress = children.length > 0 
    ? Math.round(children.reduce((acc, curr) => acc + curr.progress, 0) / children.length) 
    : 0;
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setFormData(prev => ({ ...prev, photoUrl: url }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.dob) return;

    const newChild: Child = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      dob: formData.dob,
      gender: formData.gender,
      photoUrl: formData.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=random`,
      progress: 0,
      achievements: [],
      nextDose: {
        name: 'BCG',
        due: formData.dob,
        status: DoseStatus.Pending
      },
      timeline: [
        { 
          dose: 'BCG', 
          due: formData.dob, 
          administered: null, 
          status: DoseStatus.Pending, 
          notes: 'Prevents severe forms of Tuberculosis.' 
        },
        { 
          dose: 'OPV 0', 
          due: formData.dob, 
          administered: null, 
          status: DoseStatus.Pending, 
          notes: 'Oral Polio Vaccine given at birth.' 
        }
      ]
    };

    onAddChild(newChild);
    setIsModalOpen(false);
    setFormData({ name: '', dob: '', gender: 'Female', photoUrl: '' });
    setPreviewUrl(null);
  };

  return (
    <div className="animate-fade-in space-y-6 sm:space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Family Health Records</h2>
          <p className="text-gray-500 font-medium">Monitoring {children.length} {children.length === 1 ? 'child' : 'children'} for a healthier tomorrow.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-vax-primary text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-vax-primary/20 hover:scale-[1.05] transition-all flex items-center justify-center space-x-3 active:scale-100 group self-start sm:self-auto"
        >
          <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center group-hover:rotate-90 transition-transform">
             <i className="fas fa-plus"></i>
          </div>
          <span>REGISTER CHILD</span>
        </button>
      </div>

      {/* NEW: Appealing Family Visualization Widget */}
      <div className="relative overflow-hidden bg-gradient-to-r from-vax-primary via-vax-accent to-vax-primary bg-[length:200%_auto] animate-[gradient_15s_linear_infinite] p-6 sm:p-8 rounded-[2.5rem] text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl rounded-full -mr-20 -mt-20"></div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/20 flex items-center space-x-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl shrink-0">
               <i className="fas fa-shield-virus text-vax-secondary"></i>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/70">Family Coverage</p>
              <h3 className="text-2xl font-black">{totalProgress}%</h3>
              <div className="w-24 h-1 bg-white/20 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-vax-secondary rounded-full" style={{ width: `${totalProgress}%` }}></div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/20 flex items-center space-x-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl shrink-0">
               <i className="fas fa-medal text-yellow-400"></i>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/70">Community Rank</p>
              <h3 className="text-2xl font-black">Top 12%</h3>
              <p className="text-[10px] font-medium text-white/60 mt-1">Wakiso District Leaderboard</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/20 flex items-center space-x-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl shrink-0">
               <i className="fas fa-calendar-check text-green-400"></i>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/70">Next Event</p>
              <h3 className="text-lg font-black leading-tight">Nov 20, 2024</h3>
              <p className="text-[10px] font-medium text-white/60 mt-1">Pentavalent 1 • Maria</p>
            </div>
          </div>

        </div>
      </div>

      {/* Grid of Children */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-4">
        {children.map(child => (
          <div key={child.id} className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] shadow-sm overflow-hidden hover:shadow-2xl transition-all group border border-white/50 cursor-pointer" onClick={() => onNavigate('timeline', child.id)}>
            <div className="relative h-40 overflow-hidden">
               <img src={child.photoUrl} alt={child.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
               <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform">
                  <ProgressCircle percentage={child.progress} isOverdue={child.nextDose.status === DoseStatus.Overdue} />
               </div>
            </div>
            <div className="p-7 pt-0 -mt-6 relative z-10">
               <div className="mb-6">
                  <h3 className="text-2xl font-black text-gray-900 leading-tight">{child.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-[9px] font-black px-2 py-0.5 bg-vax-primary/10 text-vax-primary rounded-md uppercase tracking-tighter">{child.gender}</span>
                    <span className="text-[9px] font-black px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md uppercase tracking-tighter">Born {child.dob}</span>
                  </div>
               </div>
               
               <div className="space-y-4 bg-gray-50/50 p-5 rounded-3xl border border-gray-100/50 mb-6 group-hover:bg-white transition-colors">
                  <div className="flex justify-between items-center">
                     <span className="text-gray-400 font-black uppercase text-[9px] tracking-widest">Upcoming Dose</span>
                     <span className={`text-xs font-black ${child.nextDose.status === DoseStatus.Overdue ? 'text-red-500' : 'text-vax-primary'}`}>{child.nextDose.name}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                     <span className="text-gray-400 font-black uppercase text-[9px] tracking-widest">Scheduled For</span>
                     <span className="text-xs font-black text-gray-700">{child.nextDose.due}</span>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onNavigate('timeline', child.id); }}
                    className="bg-vax-primary text-white py-4 rounded-2xl text-xs font-black shadow-xl shadow-vax-primary/10 hover:shadow-vax-primary/40 transition-all active:scale-95"
                  >
                    VIEW HISTORY
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onNavigate('digital-card', child.id); }}
                    className="bg-gray-100 text-gray-700 py-4 rounded-2xl text-xs font-black hover:bg-gray-200 transition-all active:scale-95 flex items-center justify-center space-x-2"
                  >
                    <i className="fas fa-qrcode"></i>
                    <span>E-CARD</span>
                  </button>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Child Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl animate-fade-in border border-white/20">
            <div className="p-6 sm:p-8 bg-vax-primary text-white relative">
              <div className="relative z-10 flex justify-between items-center">
                <h3 className="text-xl font-black tracking-tight">Register New Child</h3>
                <button onClick={() => setIsModalOpen(false)} className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-colors">
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-col items-center mb-4">
                <div className="relative group cursor-pointer">
                  <div className="w-24 h-24 rounded-3xl bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                    {previewUrl ? (
                      <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <i className="fas fa-camera text-gray-400 text-2xl"></i>
                    )}
                  </div>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handlePhotoChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-vax-secondary text-white p-2 rounded-full shadow-lg">
                    <i className="fas fa-plus text-[10px]"></i>
                  </div>
                </div>
                <p className="text-[10px] text-gray-400 font-bold uppercase mt-3 tracking-widest">Child's Photo</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter name as per birth certificate"
                  className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 outline-none font-bold text-gray-700 focus:ring-2 focus:ring-vax-primary/20"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Date of Birth</label>
                  <input 
                    type="date" 
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 outline-none font-bold text-gray-700 focus:ring-2 focus:ring-vax-primary/20"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Gender</label>
                  <select 
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 outline-none font-bold text-gray-700 focus:ring-2 focus:ring-vax-primary/20 cursor-pointer"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  className="w-full bg-vax-secondary text-white py-4 rounded-2xl font-black shadow-xl shadow-vax-secondary/20 hover:scale-[1.02] transition-all active:scale-100"
                >
                  SAVE CHILD RECORD
                </button>
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full mt-3 text-gray-400 font-bold text-xs hover:text-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
};

export default ChildrenList;
