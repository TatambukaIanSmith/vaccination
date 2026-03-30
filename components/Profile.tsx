
import React from 'react';
import { Mother } from '../types';

interface ProfileProps {
  mother: Mother;
}

const Profile: React.FC<ProfileProps> = ({ mother }) => {
  return (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">My Profile</h2>

      <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
          <div className="relative">
            <img src={mother.photoUrl} alt={mother.name} className="w-32 h-32 rounded-3xl object-cover border-4 border-vax-secondary shadow-lg" />
            <button className="absolute -bottom-2 -right-2 bg-vax-primary text-white w-8 h-8 rounded-full flex items-center justify-center shadow-md">
              <i className="fas fa-camera text-xs"></i>
            </button>
          </div>
          
          <div className="flex-1 space-y-6 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
                <p className="text-lg font-bold text-gray-800">{mother.name}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Contact Number</label>
                <p className="text-lg font-bold text-gray-800">{mother.contact}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Age</label>
                <p className="text-lg font-bold text-gray-800">{mother.age} Years</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Region</label>
                <p className="text-lg font-bold text-gray-800">{mother.region}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Residence</label>
                <p className="text-lg font-bold text-gray-800">{mother.residence}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Birth Hospital</label>
                <p className="text-lg font-bold text-gray-800">{mother.birthHospital}</p>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-50 flex space-x-4">
              <button className="bg-vax-primary text-white px-8 py-2.5 rounded-xl font-bold hover:bg-vax-primary/90 transition-all">
                Edit Profile
              </button>
              <button className="bg-gray-100 text-gray-600 px-8 py-2.5 rounded-xl font-bold hover:bg-gray-200 transition-all">
                Security Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
         <h3 className="text-lg font-bold text-gray-800 mb-4">Account Documents</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 group hover:border-vax-primary transition-colors cursor-pointer">
               <div className="flex items-center space-x-3">
                  <i className="fas fa-file-pdf text-red-500 text-xl"></i>
                  <div>
                    <p className="font-bold text-sm">Health Card Summary</p>
                    <p className="text-xs text-gray-400">PDF • 2.4 MB</p>
                  </div>
               </div>
               <i className="fas fa-download text-gray-400 group-hover:text-vax-primary"></i>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 group hover:border-vax-primary transition-colors cursor-pointer">
               <div className="flex items-center space-x-3">
                  <i className="fas fa-file-image text-blue-500 text-xl"></i>
                  <div>
                    <p className="font-bold text-sm">Official ID Attachment</p>
                    <p className="text-xs text-gray-400">JPG • 1.1 MB</p>
                  </div>
               </div>
               <i className="fas fa-download text-gray-400 group-hover:text-vax-primary"></i>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Profile;
