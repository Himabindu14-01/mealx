import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Upload, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Verification: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  const { currentUser, updateUserStatus } = useApp();
  const [submitted, setSubmitted] = useState(false);

  if (!currentUser) return null;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserStatus(currentUser.id, 'PENDING');
    setSubmitted(true);
  };

  if (submitted || currentUser.verificationStatus === 'PENDING') {
    return (
      <div className="min-h-[60vh] bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-slate-100 text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Verification Pending</h3>
            <p className="text-slate-600 mb-6">Our admin team is currently reviewing your documents. You will receive an email notification once your status is updated.</p>
            <button onClick={() => setPage('home')} className="text-green-600 font-bold hover:underline">Return to Home</button>
        </div>
      </div>
    );
  }

  if (currentUser.verificationStatus === 'VERIFIED') {
     return (
      <div className="min-h-[60vh] bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-slate-100 text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">You are Verified!</h3>
            <p className="text-slate-600 mb-6">You have full access to all MealX pilot features. Thank you for being a trusted partner.</p>
            <button onClick={() => setPage('home')} className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700">Go to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-xl mx-auto px-4">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Partner Verification</h2>
                    <p className="text-slate-600 text-sm">To ensure the safety of food distribution, we require valid documentation from all partners.</p>
                </div>
                
                <form onSubmit={handleVerify} className="space-y-6">
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Organization Name</label>
                    <input required className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" placeholder="e.g. Community Kitchen" />
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Registration / License Number</label>
                    <input required className="w-full bg-slate-50 border border-slate-200 text-slate-900 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" placeholder="Govt. Reg. Number" />
                </div>
                
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center bg-slate-50 hover:bg-white transition-colors cursor-pointer group">
                    <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-slate-100 text-slate-500">
                        <Upload size={20} />
                    </div>
                    <p className="text-sm font-bold text-slate-700">Upload Business License / NGO Cert</p>
                    <p className="text-xs text-slate-400 mt-1">PDF, JPG or PNG</p>
                    <input type="file" className="hidden" />
                </div>

                <button type="submit" className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg">
                    Submit for Verification
                    </button>
                </form>
            </div>
        </div>
    </div>
  );
};

export default Verification;