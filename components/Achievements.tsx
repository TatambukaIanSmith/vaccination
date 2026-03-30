
import React from 'react';
import { Child } from '../types';

interface AchievementsProps {
  children: Child[];
}

const Achievements: React.FC<AchievementsProps> = ({ children }) => {
  const child = children[0];

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Health Milestones</h2>
        <div className="bg-vax-primary/10 px-4 py-2 rounded-xl">
          <span className="text-vax-primary font-bold">2500 XP</span>
        </div>
      </div>

      {child && (
        <div className="bg-vax-primary rounded-3xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Keep it up, Grace!</h3>
            <p className="text-white/80 text-sm mb-6">{child.name} is one dose away from the "Consistency Pro" badge.</p>
            <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
              <div className="bg-vax-secondary h-full" style={{ width: '75%' }}></div>
            </div>
            <div className="flex justify-between mt-2 text-xs font-bold">
              <span>Progress to Next Badge</span>
              <span>75%</span>
            </div>
          </div>
          <i className="fas fa-trophy absolute -right-4 -bottom-4 text-9xl text-white/10"></i>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {child?.achievements?.map(badge => (
          <div key={badge.id} className={`p-6 rounded-3xl border flex flex-col items-center text-center space-y-3 transition-all ${badge.unlocked ? 'bg-white border-transparent shadow-sm' : 'bg-gray-50 border-gray-100 grayscale'}`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl ${badge.unlocked ? 'bg-vax-secondary/10 text-vax-secondary' : 'bg-gray-200 text-gray-400'}`}>
              <i className={`fas ${badge.icon}`}></i>
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">{badge.title}</p>
              <p className="text-[10px] text-gray-400 mt-1">{badge.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="font-bold mb-4">Mother Support Leaderboard (Regional)</h3>
        <div className="space-y-4">
          {[
            { rank: 1, name: 'Sarah N.', points: 12500, current: false },
            { rank: 2, name: 'Grace N. (You)', points: 2500, current: true },
            { rank: 3, name: 'Esther O.', points: 2400, current: false }
          ].map(row => (
            <div key={row.rank} className={`flex items-center justify-between p-3 rounded-2xl ${row.current ? 'bg-vax-primary/5 border border-vax-primary/20' : ''}`}>
              <div className="flex items-center space-x-4">
                <span className="font-black text-gray-300">#0{row.rank}</span>
                <span className={`font-bold ${row.current ? 'text-vax-primary' : 'text-gray-700'}`}>{row.name}</span>
              </div>
              <span className="text-sm font-bold text-gray-400">{row.points} XP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Achievements;
