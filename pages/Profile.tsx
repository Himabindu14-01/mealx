import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, MapPin, Phone, Mail, Briefcase, Award, Edit2, Save, LogOut, Package, CreditCard, HelpCircle, LayoutDashboard, ShieldCheck } from 'lucide-react';

const Profile: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  const { currentUser, logout, updateProfile } = useApp();
  const [activeSection, setActiveSection] = useState<'PROFILE' | 'ADDRESSES' | 'SETTINGS'>('PROFILE');
  const [isEditing, setIsEditing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    organization: currentUser?.organization || '',
    address: currentUser?.address || '',
    licenseNumber: currentUser?.licenseNumber || '',
    capacity: currentUser?.capacity || '',
    dailySurplus: currentUser?.dailySurplus || ''
  });

  if (!currentUser) {
     setPage('login');
     return null;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  const SidebarItem = ({ id, label, icon, onClick }: { id: string, label: string, icon: React.ReactNode, onClick: () => void }) => (
    <button 
      onClick={onClick}
      className={`w-full flex items-center px-6 py-4 text-left transition-colors border-l-4 ${activeSection === id ? 'bg-white border-green-600 text-slate-900 font-bold shadow-sm' : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
    >
      <div className={`mr-4 ${activeSection === id ? 'text-green-600' : 'text-slate-400'}`}>{icon}</div>
      <span>{label}</span>
    </button>
  );

  return (
    <div className="bg-slate-100 min-h-[calc(100vh-64px)] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header / Hero */}
        <div className="bg-slate-900 text-white rounded-t-2xl p-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
             {/* Abstract BG Pattern */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-green-500 opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
             
             <div className="flex items-center relative z-10">
                <div className="w-24 h-24 bg-white/10 backdrop-blur rounded-full flex items-center justify-center text-3xl font-bold border-4 border-white/20 mr-6">
                    {currentUser.name.charAt(0)}
                </div>
                <div>
                    <h1 className="text-3xl font-bold mb-1">{currentUser.name}</h1>
                    <div className="flex items-center text-slate-300 text-sm mb-2">
                        <Phone size={14} className="mr-2" /> {currentUser.phone || 'No phone added'}
                        <span className="mx-2">•</span>
                        <Mail size={14} className="mr-2" /> {currentUser.email || 'No email added'}
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${currentUser.verificationStatus === 'VERIFIED' ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'}`}>
                        {currentUser.verificationStatus}
                    </span>
                </div>
             </div>
             
             <div className="mt-6 md:mt-0 relative z-10">
                <button 
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-lg transition-colors font-medium text-sm"
                >
                    {isEditing ? <span className="flex items-center"><Package size={16} className="mr-2"/> Cancel Editing</span> : <span className="flex items-center"><Edit2 size={16} className="mr-2"/> Edit Profile</span>}
                </button>
             </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col md:flex-row bg-white rounded-b-2xl shadow-sm min-h-[500px]">
            
            {/* Left Sidebar */}
            <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 py-4">
                <SidebarItem 
                    id="PROFILE" 
                    label="Profile Details" 
                    icon={<User size={20} />} 
                    onClick={() => setActiveSection('PROFILE')} 
                />
                <SidebarItem 
                    id="ORDERS" 
                    label={currentUser.role === 'DONOR' ? 'My Donations' : 'My Requests'} 
                    icon={<Package size={20} />} 
                    onClick={() => setPage('impact')} 
                />
                 {currentUser.role === 'ADMIN' && (
                    <SidebarItem 
                        id="ADMIN" 
                        label="Admin Dashboard" 
                        icon={<LayoutDashboard size={20} />} 
                        onClick={() => setPage('admin')} 
                    />
                )}
                <SidebarItem 
                    id="ADDRESSES" 
                    label="Verification Info" 
                    icon={<ShieldCheck size={20} />} 
                    onClick={() => setActiveSection('ADDRESSES')} 
                />
                <div className="border-t border-slate-200 my-2 mx-6"></div>
                <button 
                    onClick={logout}
                    className="w-full flex items-center px-6 py-4 text-left text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                    <LogOut size={20} className="mr-4" />
                    <span>Logout</span>
                </button>
            </div>

            {/* Right Content Area */}
            <div className="flex-1 p-8">
                {activeSection === 'PROFILE' && (
                    <div className="animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900">Personal Information</h2>
                            {isEditing && (
                                <button 
                                    onClick={handleSave}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md hover:bg-green-700 flex items-center"
                                >
                                    <Save size={16} className="mr-2" /> Save Changes
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            <div className="group">
                                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Full Name</label>
                                {isEditing ? (
                                    <input name="name" value={formData.name} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-green-500" />
                                ) : (
                                    <div className="text-slate-800 font-medium text-lg border-b border-transparent pb-1">{currentUser.name}</div>
                                )}
                            </div>

                            <div className="group">
                                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Organization</label>
                                {isEditing ? (
                                    <input name="organization" value={formData.organization} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-green-500" />
                                ) : (
                                    <div className="flex items-center text-slate-800 font-medium text-lg border-b border-transparent pb-1">
                                        <Briefcase size={16} className="mr-2 text-slate-400" /> {currentUser.organization || 'Not set'}
                                    </div>
                                )}
                            </div>

                            <div className="group">
                                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Phone Number</label>
                                {isEditing ? (
                                    <input name="phone" value={formData.phone} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-green-500" />
                                ) : (
                                    <div className="text-slate-800 font-medium text-lg border-b border-transparent pb-1">{currentUser.phone || 'N/A'}</div>
                                )}
                            </div>

                            <div className="group">
                                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email Address</label>
                                {isEditing ? (
                                    <input name="email" value={formData.email} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-green-500" />
                                ) : (
                                    <div className="text-slate-800 font-medium text-lg border-b border-transparent pb-1">{currentUser.email || 'N/A'}</div>
                                )}
                            </div>
                             
                             <div className="group md:col-span-2">
                                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Primary Address</label>
                                {isEditing ? (
                                    <input name="address" value={formData.address} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-green-500" />
                                ) : (
                                    <div className="flex items-center text-slate-800 font-medium text-lg border-b border-transparent pb-1">
                                        <MapPin size={16} className="mr-2 text-slate-400" /> {currentUser.address || 'No address set'}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'ADDRESSES' && (
                    <div className="animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900">Organization & Verification</h2>
                            {isEditing && (
                                <button 
                                    onClick={handleSave}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md hover:bg-green-700 flex items-center"
                                >
                                    <Save size={16} className="mr-2" /> Save Changes
                                </button>
                            )}
                        </div>

                        <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                                        {currentUser.role === 'DONOR' ? 'FSSAI / Business License' : 'NGO Registration Number'}
                                    </label>
                                    {isEditing ? (
                                        <input name="licenseNumber" value={formData.licenseNumber} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded" />
                                    ) : (
                                        <div className="flex items-center bg-white p-3 rounded border border-slate-200">
                                            <Award className="text-amber-500 mr-2" />
                                            <span className="font-mono font-medium">{currentUser.licenseNumber || 'Not Provided'}</span>
                                        </div>
                                    )}
                                </div>
                                
                                <div>
                                     <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                                        {currentUser.role === 'DONOR' ? 'Avg. Daily Surplus' : 'Beneficiary Capacity'}
                                    </label>
                                    {isEditing ? (
                                        <input 
                                            name={currentUser.role === 'DONOR' ? 'dailySurplus' : 'capacity'} 
                                            value={currentUser.role === 'DONOR' ? formData.dailySurplus : formData.capacity} 
                                            onChange={handleInputChange} 
                                            className="w-full p-2 border border-slate-300 rounded" 
                                        />
                                    ) : (
                                        <div className="flex items-center bg-white p-3 rounded border border-slate-200">
                                            <CreditCard className="text-blue-500 mr-2" />
                                            <span className="font-medium">
                                                {currentUser.role === 'DONOR' 
                                                    ? (currentUser.dailySurplus || 'N/A') 
                                                    : (currentUser.capacity || 'N/A')}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            <div className="mt-6 flex items-start p-4 bg-blue-50 text-blue-800 rounded-lg text-sm">
                                <HelpCircle size={18} className="mr-2 mt-0.5 shrink-0" />
                                <p>To update your official verification documents, please contact support. Changing critical information here may require re-verification.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;