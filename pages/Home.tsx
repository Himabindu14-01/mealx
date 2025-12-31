import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Leaf, Users, Truck, Heart } from 'lucide-react';

const Home: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  const { currentUser } = useApp();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0">
           {/* Darker overlay for better text contrast */}
           <div className="absolute inset-0 bg-black/60 z-10"></div>
           <img 
            src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover" 
            alt="Volunteers sharing food" 
           />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-48 md:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-green-500/20 border border-green-500/30 rounded-full px-3 py-1 mb-6 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-green-400"></span>
                <span className="text-green-100 text-xs font-medium uppercase tracking-wider">Pilot Phase v1.0</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
              Saving Food,<br/>
              <span className="text-green-400">Feeding Lives</span><br/>
              — Instantly
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl">
              Connect surplus food from restaurants, events, and households directly to orphanages, shelters, and food banks. Together, we can eliminate food waste while feeding communities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <button 
                onClick={() => setPage('donate')}
                className="w-full sm:w-auto px-8 py-4 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-500 transition-all flex items-center justify-center text-lg"
              >
                Donate Food Now <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <div className="hidden sm:block w-px h-12 bg-white/20 mx-2"></div>
              {/* Simple Input/Action for show */}
              <div className="relative w-full sm:w-80">
                  <input type="text" placeholder="Enter zip code to find food" className="w-full px-4 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-green-500 backdrop-blur-sm" />
                  <button className="absolute right-2 top-2 bottom-2 bg-white text-green-700 px-4 rounded font-bold text-sm hover:bg-slate-100" onClick={() => setPage('find-food')}>Search</button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Stats Bar */}
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mb-16">
          <div className="bg-white rounded-xl shadow-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-8">
            <div className="flex items-center space-x-4 p-4">
               <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                 <Heart size={24} fill="currentColor" />
               </div>
               <div>
                 <div className="text-3xl font-bold text-slate-900">0</div>
                 <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Meals Donated</div>
               </div>
            </div>
            <div className="flex items-center space-x-4 p-4">
               <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                 <Users size={24} />
               </div>
               <div>
                 <div className="text-3xl font-bold text-slate-900">0</div>
                 <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Partner Organizations</div>
               </div>
            </div>
            <div className="flex items-center space-x-4 p-4">
               <div className="h-12 w-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                 <Leaf size={24} />
               </div>
               <div>
                 <div className="text-3xl font-bold text-slate-900">0</div>
                 <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Food Waste Prevented</div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white/80 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">From surplus to sustenance in three simple steps. Join the movement today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
             {/* Line */}
             <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 -z-0"></div>

            {[
              { 
                title: 'List Surplus Food', 
                desc: 'Restaurants, events, and households upload photos and details of available food with location and pickup times.', 
                icon: <div className="bg-white p-4 rounded-full shadow-md border border-slate-100"><Truck className="w-8 h-8 text-green-600" /></div> 
              },
              { 
                title: 'Smart Matching', 
                desc: 'Our platform instantly connects donors with nearby NGOs, shelters, and food banks based on location and food type.', 
                icon: <div className="bg-white p-4 rounded-full shadow-md border border-slate-100"><Leaf className="w-8 h-8 text-green-600" /></div> 
              },
              { 
                title: 'Direct Impact', 
                desc: 'Food reaches those in need within hours. Track your impact and see how many lives you\'ve helped feed.', 
                icon: <div className="bg-white p-4 rounded-full shadow-md border border-slate-100"><Users className="w-8 h-8 text-green-600" /></div> 
              },
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-6 transform transition-transform hover:scale-110 duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button onClick={() => setPage('donate')} className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 transition-colors">
              Get Started Today <ArrowRight className="inline ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Impact Stats Grid - RESET FOR PILOT */}
      <div className="bg-white/90 py-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Starting Impact</h2>
               <p className="text-xl text-slate-600 max-w-2xl mx-auto">We are currently in the deployment phase. Be the first to make a donation and start the counter!</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                 { label: 'Meals Donated', val: '0', icon: <Heart className="text-red-500" /> },
                 { label: 'People Fed', val: '0', icon: <Users className="text-blue-500" /> },
                 { label: 'Food Waste Prevented', val: '0 kg', icon: <Leaf className="text-green-500" /> },
                 { label: 'Partner Organizations', val: '5', desc: 'Initial Pilot Partners', icon: <Truck className="text-amber-500" /> }
               ].map((stat, idx) => (
                 <div key={idx} className="p-8 border border-slate-100 rounded-2xl shadow-sm hover:shadow-lg transition-shadow bg-slate-50/50">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-white rounded-lg shadow-sm">{stat.icon}</div>
                    </div>
                    <div className="text-3xl font-bold text-slate-900 mb-1">{stat.val}</div>
                    <div className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-2">{stat.label}</div>
                    {stat.desc && <p className="text-xs text-slate-400 mt-2">{stat.desc}</p>}
                    <div className="text-xs text-green-600 font-medium mt-1">Pilot Phase Live</div>
                 </div>
               ))}
            </div>
            
            <div className="text-center mt-10">
               <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium">
                 <ArrowRight className="w-4 h-4 mr-2 transform -rotate-45" /> Deployment in Progress
               </span>
            </div>
         </div>
      </div>

      {/* CTA Section */}
      <div className="bg-green-600 py-24">
        <div className="max-w-4xl mx-auto text-center px-4">
           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Make a Difference?</h2>
           <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
             Join the first wave of restaurants, organizations, and volunteers fighting food waste and hunger.
           </p>
           <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button onClick={() => setPage('donate')} className="px-8 py-4 bg-white text-green-700 font-bold rounded-lg shadow-lg hover:bg-slate-100 transition-colors text-lg">
               Start Donating Food <ArrowRight className="inline ml-2" />
             </button>
             <div className="relative">
                <input type="email" placeholder="Enter your email" className="w-full sm:w-80 px-6 py-4 rounded-lg border-2 border-green-500 focus:outline-none focus:border-green-300 text-slate-900 placeholder-slate-500" />
                <button className="absolute right-2 top-2 bottom-2 bg-green-700 text-white px-4 rounded font-bold text-sm hover:bg-green-800">
                  Join
                </button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Home;