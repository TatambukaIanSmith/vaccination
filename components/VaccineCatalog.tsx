
import React from 'react';
import { VACCINE_CATALOG } from '../constants';

interface VaccineCatalogProps {
  onNavigate: (section: string) => void;
}

const VaccineCatalog: React.FC<VaccineCatalogProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Uganda National Vaccine Guide</h2>
          <p className="text-gray-500">Standard Expanded Programme on Immunisation (EPI) Schedule.</p>
        </div>
        <button 
          onClick={() => onNavigate('hospitals')}
          className="bg-vax-primary text-white px-6 py-2.5 rounded-xl font-bold shadow-md hover:bg-vax-primary/90 transition-all"
        >
          Find Nearby Health Centers
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {VACCINE_CATALOG.map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-vax-primary/5 px-6 py-3 border-b border-gray-100">
              <h3 className="font-bold text-vax-primary">{item.age}</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {item.vaccines.map((vax, vIdx) => (
                <div key={vIdx} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{vax.name}</h4>
                    <p className="text-sm text-gray-500">Prevents: {vax.prevents}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => onNavigate('hospitals')}
                      className="text-vax-accent text-sm font-bold bg-vax-accent/10 px-4 py-2 rounded-lg hover:bg-vax-accent hover:text-white transition-all"
                    >
                      Book Dose
                    </button>
                    <button className="text-gray-400 hover:text-vax-primary p-2">
                      <i className="far fa-bell"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-vax-info/10 p-6 rounded-2xl border border-vax-info/20">
        <h4 className="font-bold text-vax-primary flex items-center mb-2">
          <i className="fas fa-info-circle mr-2"></i> Mother's Note
        </h4>
        <p className="text-sm text-gray-600">
          Timely vaccination is crucial for your child's survival and growth. Please visit your nearest health facility at the recommended age. Remember to bring your child's immunization card.
        </p>
      </div>
    </div>
  );
};

export default VaccineCatalog;
