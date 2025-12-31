import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Package, Heart, Clock, CheckCircle, MapPin, Calendar, ShoppingBag } from 'lucide-react';
import { Donation } from '../types';

const Impact: React.FC = () => {
  const { currentUser, donations } = useApp();
  const [activeTab, setActiveTab] = useState<'DONATIONS' | 'CLAIMS'>('DONATIONS');

  if (!currentUser) {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
            <div className="w-16 h-16 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center mb-4 shadow-sm">
                <Package className="text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Login Required</h2>
            <p className="text-slate-500 mb-6">Please sign in to view your contribution history.</p>
        </div>
    );
  }

  // Filter Data
  const myDonations = donations.filter(d => d.donorId === currentUser.id);
  const myClaims = donations.filter(d => d.receiverId === currentUser.id);

  const displayList = activeTab === 'DONATIONS' ? myDonations : myClaims;

  return (
    <div className="min-h-screen py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header / Profile Summary */}
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-sm border border-slate-200 p-8 mb-8 flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center mb-6 md:mb-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg mr-6">
                        {currentUser.name.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">{currentUser.name}</h1>
                        <p className="text-slate-500">{currentUser.organization || currentUser.role}</p>
                        
                        {/* Display Extra Info if available */}
                        {(currentUser.licenseNumber || currentUser.capacity || currentUser.dailySurplus) && (
                            <div className="mt-2 text-xs text-slate-500 flex flex-wrap gap-2">
                                {currentUser.licenseNumber && <span className="bg-slate-100 px-2 py-1 rounded">Lic: {currentUser.licenseNumber}</span>}
                                {currentUser.capacity && <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">Cap: {currentUser.capacity}</span>}
                                {currentUser.dailySurplus && <span className="bg-green-50 text-green-700 px-2 py-1 rounded">Surplus: {currentUser.dailySurplus}</span>}
                            </div>
                        )}

                        <div className="flex items-center mt-2 space-x-2">
                             <span className={`px-2 py-0.5 rounded text-xs font-bold ${currentUser.verificationStatus === 'VERIFIED' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                {currentUser.verificationStatus}
                             </span>
                             <span className="text-xs text-slate-400">Member since {new Date().getFullYear()}</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 w-full md:w-auto">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center flex-1 md:flex-none md:w-32">
                        <div className="text-2xl font-bold text-slate-900">{myDonations.length}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide">Donated</div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center flex-1 md:flex-none md:w-32">
                        <div className="text-2xl font-bold text-slate-900">{myClaims.length}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide">Received</div>
                    </div>
                </div>
            </div>

            {/* Content Tabs */}
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-sm border border-slate-200 overflow-hidden min-h-[500px]">
                <div className="border-b border-slate-200">
                    <div className="flex">
                        <button 
                            onClick={() => setActiveTab('DONATIONS')}
                            className={`flex-1 py-4 text-sm font-bold text-center border-b-2 transition-colors flex items-center justify-center ${activeTab === 'DONATIONS' ? 'border-green-600 text-green-600 bg-green-50/50' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                        >
                            <Heart className="w-4 h-4 mr-2" /> My Donations
                        </button>
                        <button 
                             onClick={() => setActiveTab('CLAIMS')}
                             className={`flex-1 py-4 text-sm font-bold text-center border-b-2 transition-colors flex items-center justify-center ${activeTab === 'CLAIMS' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                        >
                            <ShoppingBag className="w-4 h-4 mr-2" /> Food Received
                        </button>
                    </div>
                </div>

                <div className="p-6">
                    {displayList.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                                <Package size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">No activity yet</h3>
                            <p className="text-slate-500">You haven't {activeTab === 'DONATIONS' ? 'made any donations' : 'received any food'} yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {displayList.map((item) => (
                                <HistoryCard key={item.id} donation={item} type={activeTab} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};

const HistoryCard: React.FC<{ donation: Donation; type: 'DONATIONS' | 'CLAIMS' }> = ({ donation, type }) => {
    return (
        <div className="border border-slate-100 rounded-xl p-5 hover:border-green-300 hover:shadow-md transition-all bg-white group">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div className="flex items-start">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 mr-4 ${type === 'DONATIONS' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                        {type === 'DONATIONS' ? <Heart size={20} /> : <ShoppingBag size={20} />}
                    </div>
                    <div>
                        <div className="flex items-center mb-1">
                            <h3 className="font-bold text-slate-900 mr-2">{donation.foodType}</h3>
                            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded flex items-center">
                                <Package size={10} className="mr-1" /> {donation.quantity}
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 mb-2">
                            {type === 'DONATIONS' 
                                ? `To: ${donation.receiverId ? 'Matched Receiver' : 'Waiting for match...'}` 
                                : `From: ${donation.donorName}`
                            }
                        </p>
                        <div className="flex items-center gap-4 text-xs text-slate-400">
                            <div className="flex items-center"><Calendar size={12} className="mr-1" /> {new Date(donation.createdAt).toLocaleDateString()}</div>
                            <div className="flex items-center"><MapPin size={12} className="mr-1" /> {donation.location.lat.toFixed(2)}, {donation.location.lng.toFixed(2)}</div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between md:flex-col md:items-end md:justify-center border-t md:border-t-0 border-slate-50 pt-3 md:pt-0">
                     <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center ${
                         donation.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                         donation.status === 'MATCHED' ? 'bg-blue-100 text-blue-700' :
                         'bg-amber-100 text-amber-700'
                     }`}>
                         {donation.status === 'COMPLETED' && <CheckCircle size={12} className="mr-1" />}
                         {donation.status === 'MATCHED' && <Clock size={12} className="mr-1" />}
                         {donation.status}
                     </div>
                     {type === 'CLAIMS' && (
                         <div className="text-xs text-slate-400 mt-2 md:mt-1">
                             Est. Value: $15.00
                         </div>
                     )}
                </div>
            </div>
        </div>
    );
};

export default Impact;