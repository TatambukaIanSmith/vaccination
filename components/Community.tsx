
import React from 'react';
import { MOCK_COMMUNITY_POSTS } from '../constants';

const Community: React.FC = () => {
  return (
    <div className="animate-fade-in space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Mother Support Forum</h2>
        <button className="bg-vax-primary text-white p-3 rounded-2xl shadow-lg">
          <i className="fas fa-plus"></i>
        </button>
      </div>

      <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
        {['All Topics', 'Vaccine Tips', 'Nutrition', 'Side Effects', 'Health Centers'].map(tab => (
          <button key={tab} className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${tab === 'All Topics' ? 'bg-vax-primary text-white' : 'bg-white text-gray-500 border border-gray-100'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {MOCK_COMMUNITY_POSTS.map(post => (
          <div key={post.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-4">
              <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full border border-gray-100" />
              <div>
                <h4 className="font-bold text-gray-800 text-sm">{post.author}</h4>
                <p className="text-[10px] text-gray-400">{post.time}</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {post.content}
            </p>
            <div className="flex items-center space-x-6 pt-4 border-t border-gray-50">
              <button className="flex items-center space-x-2 text-gray-400 hover:text-vax-primary transition-colors">
                <i className="far fa-heart"></i>
                <span className="text-xs font-bold">{post.likes}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-400 hover:text-vax-primary transition-colors">
                <i className="far fa-comment"></i>
                <span className="text-xs font-bold">{post.comments}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-400 hover:text-vax-primary transition-colors">
                <i className="far fa-share-square"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-vax-secondary/10 p-6 rounded-3xl border border-vax-secondary/20">
        <h4 className="font-bold text-vax-secondary flex items-center mb-2">
          <i className="fas fa-user-nurse mr-2"></i> Verified Nurse Available
        </h4>
        <p className="text-xs text-gray-600">
          Nurse Joy is online! Ask any clinical questions and get a response within 1 hour.
        </p>
      </div>
    </div>
  );
};

export default Community;
