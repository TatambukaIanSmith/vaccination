
import React, { useState, useEffect } from 'react';
import { DoseStatus, Child } from '../types';

interface TimelineProps {
  children: Child[];
  initialChildId: string | null;
}

const Timeline: React.FC<TimelineProps> = ({ children, initialChildId }) => {
  const [selectedChild, setSelectedChild] = useState<Child | null>(
    children.find(c => c.id === (initialChildId || children[0]?.id)) || null
  );
  const [showSymptomForm, setShowSymptomForm] = useState<string | null>(null);

  useEffect(() => {
    if (initialChildId) {
      const child = children.find(c => c.id === initialChildId);
      if (child) setSelectedChild(child);
    }
  }, [initialChildId, children]);

  if (!selectedChild) return <div>Select a child.</div>;

  return (
    <div className="animate-fade-in space-y-4 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="text-lg sm:text-2xl font-black text-gray-800 tracking-tight">Immunization Journey</h2>
        <select 
          value={selectedChild.id}
          onChange={(e) => setSelectedChild(children.find(c => c.id === e.target.value) || null)}
          className="w-full sm:w-auto bg-white border rounded-xl px-3 py-2 font-bold shadow-sm focus:ring-2 focus:ring-vax-primary outline-none text-xs sm:text-sm"
        >
          {children.map(child => <option key={child.id} value={child.id}>{child.name}</option>)}
        </select>
      </div>

      <div className="space-y-5 relative before:absolute before:inset-0 before:ml-[10px] sm:before:ml-5 before:h-full before:w-0.5 before:bg-gray-100">
        {selectedChild.timeline.map((item, idx) => {
          const isCompleted = item.status === DoseStatus.Completed;
          const isOverdue = item.status === DoseStatus.Overdue;
          
          return (
            <div key={idx} className="relative flex items-start space-x-3 sm:space-x-6 pl-0 group">
              <div className={`mt-1.5 flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full border-[2px] sm:border-4 border-white shadow-md z-10 transition-colors shrink-0 ${
                isCompleted ? 'bg-vax-success' : isOverdue ? 'bg-red-500' : 'bg-gray-200'
              }`}>
                {isCompleted && <i className="fas fa-check text-[6px] sm:text-[8px] text-white"></i>}
              </div>
              
              <div className="flex-1 bg-white p-3 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group-hover:border-vax-primary/20">
                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-1 mb-3 sm:mb-4">
                  <div>
                    <h4 className="font-black text-gray-800 text-sm sm:text-lg uppercase tracking-tight">{item.dose}</h4>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 font-bold uppercase mt-0.5">DUE: {item.due}</p>
                  </div>
                  <span className={`text-[8px] sm:text-[10px] font-black uppercase px-2 py-0.5 sm:py-1 rounded-lg self-start ${
                    isCompleted ? 'bg-vax-success/10 text-vax-success' :
                    isOverdue ? 'bg-red-50/10 text-red-500' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <div className="bg-gray-50 p-2 sm:p-4 rounded-xl mb-3 sm:mb-4">
                  <p className="text-[10px] sm:text-xs text-gray-600 leading-relaxed font-medium italic">"{item.notes}"</p>
                </div>

                {isCompleted ? (
                  <div className="space-y-2 sm:space-y-4">
                    {item.symptoms?.map((log, lIdx) => (
                      <div key={lIdx} className="bg-vax-secondary/5 border border-vax-secondary/20 p-2 rounded-xl flex items-center justify-between">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <i className="fas fa-thermometer-half text-vax-secondary text-xs shrink-0"></i>
                          <div>
                            <p className="text-[10px] sm:text-xs font-black text-gray-800">{log.symptom}</p>
                            <p className="text-[8px] sm:text-[10px] text-gray-400">{log.date} • Sev: {log.severity}</p>
                          </div>
                        </div>
                        {log.severity === 'High' && <span className="text-[7px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-black shrink-0">RISK</span>}
                      </div>
                    ))}
                    <button 
                      onClick={() => setShowSymptomForm(item.dose)}
                      className="w-full py-2 rounded-xl border border-dashed border-gray-300 text-[9px] sm:text-xs font-bold text-gray-400 hover:border-vax-primary hover:text-vax-primary transition-all"
                    >
                      <i className="fas fa-plus-circle mr-1 sm:mr-2"></i> Log Side Effects
                    </button>
                  </div>
                ) : (
                  <button className="w-full bg-vax-primary text-white py-2 sm:py-3 rounded-xl font-bold text-[9px] sm:text-xs shadow-md">
                    Schedule This Dose
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showSymptomForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl animate-fade-in mx-2">
            <div className="p-4 sm:p-6 bg-vax-primary text-white flex justify-between items-center">
              <h3 className="font-black tracking-tight text-xs sm:text-base">Log Symptoms</h3>
              <button onClick={() => setShowSymptomForm(null)} className="hover:bg-white/10 p-2 rounded-xl"><i className="fas fa-times"></i></button>
            </div>
            <form className="p-4 sm:p-8 space-y-4" onSubmit={(e) => { e.preventDefault(); setShowSymptomForm(null); alert('Symptom Logged. AI is analyzing logs...'); }}>
              <div>
                <label className="text-[8px] sm:text-[10px] font-black text-gray-400 uppercase mb-1 block">Common Symptom</label>
                <select className="w-full bg-gray-50 border-none rounded-xl px-3 py-2 outline-none text-[11px] sm:text-sm font-bold">
                  <option>Mild Fever</option>
                  <option>Swelling at Injection Site</option>
                  <option>Continuous Crying</option>
                  <option>Rash / Allergic Reaction</option>
                </select>
              </div>
              <div>
                <label className="text-[8px] sm:text-[10px] font-black text-gray-400 uppercase mb-1 block">Severity</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Low', 'Medium', 'High'].map(s => (
                    <button key={s} type="button" className={`py-1.5 rounded-lg text-[8px] sm:text-[10px] font-black border transition-colors ${s === 'Low' ? 'bg-vax-primary text-white border-vax-primary' : 'border-gray-100 text-gray-500 bg-white'}`}>
                      {s.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <textarea placeholder="Any additional notes?" className="w-full bg-gray-50 p-2 sm:p-4 rounded-xl text-[11px] sm:text-sm outline-none resize-none h-16 sm:h-24 font-medium"></textarea>
              <button type="submit" className="w-full bg-vax-secondary text-white py-3 rounded-xl font-black shadow-lg text-xs sm:text-sm">Submit Log</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Timeline;
