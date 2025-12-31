import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Camera, Check, AlertTriangle, PackageCheck } from 'lucide-react';
import { HandoverLog } from '../types';

const Handover: React.FC = () => {
  const { donations, currentUser, createHandover } = useApp();
  const [selectedDonationId, setSelectedDonationId] = useState('');
  const [otp, setOtp] = useState('');
  const [condition, setCondition] = useState<HandoverLog['condition']>('ACCEPTABLE');
  const [step, setStep] = useState(1);

  // My active pickups
  const myPickups = donations.filter(d => d.receiverId === currentUser?.id && d.status === 'MATCHED');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDonationId || !currentUser) return;

    // Simulate OTP check (Mock: always "1234" or accept anything for demo)
    if (otp.length < 4) {
      alert("Invalid OTP");
      return;
    }

    const log: HandoverLog = {
      id: `h-${Date.now()}`,
      donationId: selectedDonationId,
      receiverId: currentUser.id,
      timestamp: new Date().toISOString(),
      condition,
      otpUsed: otp,
    };

    createHandover(log);
    setStep(2); // Success state
  };

  if (!currentUser) return null;

  if (step === 2) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 bg-slate-50">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 max-w-md w-full">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Handover Complete!</h2>
            <p className="text-slate-600 mb-8">The chain of custody has been updated securely. Thank you for ensuring this food reaches those in need.</p>
            <button onClick={() => setStep(1)} className="w-full px-6 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors">Verify Another Pickup</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-xl mx-auto px-4">
            <div className="text-center mb-8">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <PackageCheck />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">Secure Pickup Verification</h1>
                <p className="text-slate-600 mt-2">Ensure food safety and track chain of custody.</p>
            </div>
      
            {myPickups.length === 0 ? (
                <div className="p-8 bg-white border border-slate-200 rounded-xl text-center shadow-sm">
                    <div className="text-slate-400 mb-4">You have no pending pickups.</div>
                    <p className="text-sm text-slate-500">Go to "Find Food" to request a donation.</p>
                </div>
            ) : (
                <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100">
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Select Donation</label>
                    <select 
                        required
                        value={selectedDonationId}
                        onChange={(e) => setSelectedDonationId(e.target.value)}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-slate-50"
                    >
                        <option value="">-- Choose Pickup --</option>
                        {myPickups.map(d => (
                        <option key={d.id} value={d.id}>{d.foodType} from {d.donorName}</option>
                        ))}
                    </select>
                    </div>

                    <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Donor OTP Code</label>
                    <input 
                        required
                        type="text" 
                        placeholder="0000" 
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full p-4 border border-slate-300 rounded-lg font-mono tracking-[0.5em] text-center text-2xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        maxLength={4}
                    />
                    <p className="text-xs text-slate-500 mt-2 text-center">Ask the donor for the 4-digit code displayed on their device.</p>
                    </div>

                    <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Food Condition Check</label>
                    <div className="grid grid-cols-2 gap-3">
                        {['HOT', 'COLD', 'ACCEPTABLE', 'NOT_ACCEPTABLE'].map((c) => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => setCondition(c as any)}
                            className={`p-3 text-sm rounded-lg border font-medium transition-all ${condition === c ? 'bg-green-600 border-green-600 text-white shadow-md' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                        >
                            {c.replace('_', ' ')}
                        </button>
                        ))}
                    </div>
                    </div>

                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center cursor-pointer hover:bg-slate-50 hover:border-slate-400 transition-colors">
                        <Camera className="mx-auto h-10 w-10 text-slate-400 mb-2" />
                        <span className="text-sm font-medium text-slate-600">Upload Proof of Pickup</span>
                        <p className="text-xs text-slate-400">Optional but recommended</p>
                        <input type="file" className="hidden" />
                    </div>

                    <button type="submit" className="w-full py-4 bg-green-600 text-white font-bold rounded-xl shadow-lg hover:bg-green-700 transition-transform transform hover:-translate-y-0.5">
                    Verify & Complete Handover
                    </button>

                </form>
                </div>
            )}
        </div>
    </div>
  );
};

export default Handover;