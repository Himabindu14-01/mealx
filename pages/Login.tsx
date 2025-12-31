import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { User, Shield, Lock, Leaf, ArrowLeft, Building2, Phone, Mail, MapPin, BadgeCheck, Users, TrendingUp, ArrowRight } from 'lucide-react';

const Login: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  const { login } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  
  // Extended Registration Form States
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    address: '',
    licenseNumber: '', // Added
    capacity: '',      // Added for Receiver
    dailySurplus: ''   // Added for Donor
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    
    // Simulate creating a user with the collected info
    login(selectedRole, {
        name: formData.name || undefined,
        organization: formData.organization || undefined,
        phone: formData.phone || undefined,
        email: formData.email || undefined,
        address: formData.address || undefined,
        licenseNumber: formData.licenseNumber || undefined,
        capacity: formData.capacity || undefined,
        dailySurplus: formData.dailySurplus || undefined
    });
    setPage('home');
  };

  const handleAdminQuickLogin = () => {
    login('ADMIN');
    setPage('home');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 md:p-8">
      
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
        
        {/* Left Side: Brand & Visuals (Visible on desktop) */}
        <div className="hidden md:flex flex-col justify-between bg-slate-900 p-12 text-white relative overflow-hidden">
            <img 
                src="https://images.unsplash.com/photo-1594708767771-a7502209ff51?q=80&w=2070&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
                alt="Community Food Sharing"
            />
            <div className="relative z-10">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-green-500/30">
                    <Leaf className="text-white h-8 w-8" />
                </div>
                <h2 className="text-4xl font-bold leading-tight mb-4">Connect. Share.<br/>Feed.</h2>
                <p className="text-slate-300 text-lg">Join thousands of verified partners making a difference every single day.</p>
            </div>
            
            <div className="relative z-10 space-y-4">
                <div className="flex items-center space-x-3 text-sm font-medium text-slate-300">
                    <div className="p-2 bg-white/10 rounded-lg"><User size={16} /></div>
                    <span>Join 50K+ Active Users</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-medium text-slate-300">
                    <div className="p-2 bg-white/10 rounded-lg"><Shield size={16} /></div>
                    <span>Secure & Verified Platform</span>
                </div>
            </div>
        </div>

        {/* Right Side: Forms */}
        <div className="p-8 md:p-12 overflow-y-auto max-h-[85vh]">
            {!selectedRole ? (
                // Role Selection View
                <div className="animate-fade-in space-y-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
                        <p className="text-slate-500">Choose your role to continue.</p>
                    </div>

                    <div className="grid gap-4">
                        <button
                            onClick={() => setSelectedRole('DONOR')}
                            className="group relative p-6 border-2 border-slate-100 rounded-2xl hover:border-green-500 hover:bg-green-50/30 transition-all text-left"
                        >
                            <div className="absolute top-6 right-6 text-slate-300 group-hover:text-green-500 transition-colors">
                                <ArrowRight size={20} />
                            </div>
                            <div className="h-14 w-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Leaf size={28} />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 mb-1">I want to Donate Food</h3>
                            <p className="text-sm text-slate-500">Restaurants, Hotels, Caterers & Individuals</p>
                        </button>

                        <button
                            onClick={() => setSelectedRole('RECEIVER')}
                            className="group relative p-6 border-2 border-slate-100 rounded-2xl hover:border-blue-500 hover:bg-blue-50/30 transition-all text-left"
                        >
                            <div className="absolute top-6 right-6 text-slate-300 group-hover:text-blue-500 transition-colors">
                                <ArrowRight size={20} />
                            </div>
                            <div className="h-14 w-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Shield size={28} />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 mb-1">I want to Receive Food</h3>
                            <p className="text-sm text-slate-500">NGOs, Charities, Shelters & Food Banks</p>
                        </button>
                    </div>

                    <div className="pt-6 border-t border-slate-100 text-center">
                        <button onClick={handleAdminQuickLogin} className="text-xs font-bold text-slate-400 hover:text-slate-600 flex items-center justify-center mx-auto transition-colors">
                            <Lock size={12} className="mr-1" /> Admin Access
                        </button>
                    </div>
                </div>
            ) : (
                // Detailed Registration Form
                <div className="animate-fade-in">
                    <button 
                        onClick={() => setSelectedRole(null)}
                        className="mb-6 text-sm text-slate-500 hover:text-slate-800 flex items-center font-bold transition-colors"
                    >
                        <ArrowRight size={16} className="mr-2 rotate-180" /> Back to Role Selection
                    </button>

                    <div className="mb-8">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${selectedRole === 'DONOR' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                            {selectedRole === 'DONOR' ? 'DONOR REGISTRATION' : 'PARTNER REGISTRATION'}
                        </span>
                        <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
                        <p className="text-slate-500 text-sm">Please provide your details for verification.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-600 uppercase">Contact Name</label>
                                <input required name="name" onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="Full Name" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-600 uppercase">Phone</label>
                                <input required name="phone" onChange={handleInputChange} type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="Mobile Number" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600 uppercase">Organization Email</label>
                            <input required name="email" onChange={handleInputChange} type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="email@organization.com" />
                        </div>

                        <div className="space-y-1">
                             <label className="text-xs font-bold text-slate-600 uppercase">Organization Name</label>
                             <input required name="organization" onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder={selectedRole === 'DONOR' ? "Restaurant Name" : "NGO Name"} />
                        </div>

                        {/* Role Specific Extra Fields */}
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-600 uppercase">
                                    {selectedRole === 'DONOR' ? 'License No. (FSSAI)' : 'Reg. Number (NGO)'}
                                </label>
                                <input required name="licenseNumber" onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="License / Reg #" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-600 uppercase">
                                    {selectedRole === 'DONOR' ? 'Avg Daily Surplus' : 'Beneficiaries Served'}
                                </label>
                                {selectedRole === 'DONOR' ? (
                                    <input required name="dailySurplus" onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="e.g. 10-15 kg" />
                                ) : (
                                    <input required name="capacity" onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="e.g. 150 people" />
                                )}
                            </div>
                        </div>

                        <div className="space-y-1">
                             <label className="text-xs font-bold text-slate-600 uppercase">Full Address</label>
                             <input required name="address" onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="Street, City, Zip Code" />
                        </div>

                        <button 
                            type="submit"
                            className={`w-full py-3.5 mt-2 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 ${selectedRole === 'DONOR' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {selectedRole === 'DONOR' ? 'Complete Registration' : 'Register Partner Account'}
                        </button>
                        <p className="text-center text-xs text-slate-400 mt-4">
                            By continuing, you agree to MealX's Terms and Privacy Policy.
                        </p>
                    </form>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Login;