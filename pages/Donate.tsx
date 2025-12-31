import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Donation } from '../types';
import { checkFoodSafety } from '../services/geminiService';
import { AlertTriangle, CheckCircle, Camera, Loader2, Info, ShieldCheck, UploadCloud, Clock, MapPin, ChevronDown, Heart, Map } from 'lucide-react';

const Donate: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  const { currentUser, addDonation } = useApp();
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    orgType: 'Restaurant',
    foodType: '',
    quantity: '',
    cookedTime: '',
    temperature: '',
    storageMethod: 'REFRIGERATED',
    allergens: '',
    packaging: '',
    pickupWindow: '',
    locationAddr: '',
    description: '',
    confirmed: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, confirmed: e.target.checked }));
  };

  const handleAISafetyCheck = async () => {
    if (!formData.foodType || !formData.temperature) {
      alert("Please enter Food Type and Temperature first.");
      return;
    }
    setAnalyzing(true);
    const assessment = await checkFoodSafety(formData.foodType, {
      cookedTime: formData.cookedTime || new Date().toISOString(),
      temperature: Number(formData.temperature),
      storageMethod: formData.storageMethod as any,
      allergens: [],
      packaging: '',
      pickupWindow: ''
    });
    setAiAnalysis(assessment);
    setAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setLoading(true);
    setTimeout(() => {
        const newDonation: Donation = {
        id: `d-${Date.now()}`,
        donorId: currentUser.id,
        donorName: currentUser.name,
        foodType: formData.foodType,
        quantity: formData.quantity,
        address: formData.locationAddr, // Save the address
        safetyData: {
            cookedTime: formData.cookedTime ? new Date(formData.cookedTime).toISOString() : new Date().toISOString(),
            temperature: Number(formData.temperature),
            storageMethod: formData.storageMethod as any,
            allergens: formData.allergens.split(',').map(s => s.trim()),
            packaging: formData.packaging,
            pickupWindow: formData.pickupWindow
        },
        status: 'AVAILABLE',
        createdAt: new Date().toISOString(),
        location: { lat: 40.7128, lng: -74.0060 } // Mock GPS
        };
        addDonation(newDonation);
        setLoading(false);
        alert("Donation posted successfully! Thank you for reducing waste.");
        setPage('home');
    }, 1500);
  };

  if (!currentUser) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Please Sign In to Donate</h2>
            <p className="text-slate-600 mb-8 max-w-md">Join our network of verified donors to start making a difference today.</p>
            <button onClick={() => setPage('login')} className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700">Login / Sign Up</button>
        </div>
    )
  }

  return (
    <div>
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 py-12">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h1 className="text-3xl font-bold text-slate-900 mb-3">Donate Surplus Food</h1>
                <p className="text-slate-600">Transform your surplus food into hope. Connect directly with organizations that need it most.</p>
                
                {/* Benefits Pills */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex items-center">
                        <div className="bg-green-100 p-2 rounded-full mr-3"><Clock size={20} className="text-green-600"/></div>
                        <div className="text-left">
                            <div className="font-bold text-sm text-slate-900">Quick Process</div>
                            <div className="text-xs text-slate-500">Submit in under 5 minutes</div>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex items-center">
                        <div className="bg-blue-100 p-2 rounded-full mr-3"><Map size={20} className="text-blue-600"/></div>
                        <div className="text-left">
                            <div className="font-bold text-sm text-slate-900">Route Optimization</div>
                            <div className="text-xs text-slate-500">Visible on road maps instantly</div>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex items-center">
                        <div className="bg-amber-100 p-2 rounded-full mr-3"><CheckCircle size={20} className="text-amber-600"/></div>
                         <div className="text-left">
                            <div className="font-bold text-sm text-slate-900">Direct Connection</div>
                            <div className="text-xs text-slate-500">Straight to those in need</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Form Section */}
        <div className="max-w-3xl mx-auto px-4 py-12">
            <form onSubmit={handleSubmit} className="space-y-8 bg-white md:p-8 rounded-xl md:shadow-lg md:border border-slate-100">
                
                {/* Section 1: Basics */}
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Organization Type</label>
                            <div className="relative">
                                <select name="orgType" value={formData.orgType} onChange={handleChange} className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-3 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-green-500">
                                    <option>Restaurant</option>
                                    <option>Catering Company</option>
                                    <option>Event Organizer</option>
                                    <option>Grocery Store</option>
                                    <option>Household</option>
                                    <option>Other</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                        </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Food Type</label>
                            <div className="relative">
                                <select name="foodType" value={formData.foodType} onChange={handleChange} className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-3 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-green-500">
                                    <option value="" disabled>Select food type</option>
                                    <option>Cooked Meals</option>
                                    <option>Fresh Produce</option>
                                    <option>Packaged Food</option>
                                    <option>Baked Goods</option>
                                    <option>Beverages</option>
                                    <option>Mixed Items</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Estimated Quantity</label>
                            <input required name="quantity" value={formData.quantity} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-3 px-4 rounded-lg focus:outline-none focus:bg-white focus:border-green-500" placeholder="e.g. 50 meals, 20kg" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Available Until</label>
                            <input required type="datetime-local" name="pickupWindow" value={formData.pickupWindow} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-3 px-4 rounded-lg focus:outline-none focus:bg-white focus:border-green-500" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Pickup Address for Road Map</label>
                        <input required name="locationAddr" value={formData.locationAddr} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-3 px-4 rounded-lg focus:outline-none focus:bg-white focus:border-green-500" placeholder="Enter full address to generate route map" />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Food Description & Notes</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-3 px-4 rounded-lg focus:outline-none focus:bg-white focus:border-green-500 h-24" placeholder="Describe the food, any special handling requirements, allergen information, etc."></textarea>
                    </div>
                </div>

                {/* Section 2: Safety */}
                <div className="border-t border-slate-200 pt-8">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                        <ShieldCheck className="mr-2 text-green-600" /> Food Safety Check
                    </h3>
                    <div className="bg-amber-50 border border-amber-100 rounded-lg p-6 space-y-4">
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Temperature (°C)</label>
                                <input required type="number" name="temperature" value={formData.temperature} onChange={handleChange} className="w-full bg-white border border-slate-200 text-slate-700 py-2 px-3 rounded-md" placeholder="e.g. 65" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Cooked At</label>
                                <input required type="datetime-local" name="cookedTime" value={formData.cookedTime} onChange={handleChange} className="w-full bg-white border border-slate-200 text-slate-700 py-2 px-3 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Storage</label>
                                <select name="storageMethod" value={formData.storageMethod} onChange={handleChange} className="w-full bg-white border border-slate-200 text-slate-700 py-2 px-3 rounded-md">
                                    <option value="REFRIGERATED">Refrigerated</option>
                                    <option value="HOT_BOX">Hot Holding</option>
                                    <option value="ROOM_TEMP">Room Temp</option>
                                </select>
                            </div>
                         </div>
                         
                         <div className="flex items-center justify-between mt-2">
                             <div className="text-sm text-slate-600">AI Safety Assistant</div>
                             <button type="button" onClick={handleAISafetyCheck} disabled={analyzing} className="text-xs bg-white border border-amber-200 text-amber-800 px-3 py-1.5 rounded-md font-bold hover:bg-amber-50 flex items-center transition-colors">
                                {analyzing ? <Loader2 className="animate-spin w-3 h-3 mr-1" /> : <Info className="w-3 h-3 mr-1" />}
                                Verify Safety
                             </button>
                         </div>
                         {aiAnalysis && (
                            <div className={`text-sm p-3 rounded-md font-medium ${aiAnalysis.includes("SAFE:") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                {aiAnalysis}
                            </div>
                         )}
                    </div>
                </div>

                {/* Section 3: Photos */}
                <div>
                     <label className="block text-sm font-semibold text-slate-700 mb-2">Food Photos (Optional)</label>
                     <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-white group-hover:shadow-sm">
                            <UploadCloud className="text-slate-400" />
                        </div>
                        <p className="text-sm text-slate-600 font-medium">Click to upload or drag and drop</p>
                        <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 10MB</p>
                     </div>
                </div>

                {/* Section 4: Contact & Submit */}
                <div className="border-t border-slate-200 pt-8">
                     <h3 className="text-lg font-bold text-slate-900 mb-4">Contact Information</h3>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Contact Name</label>
                            <input className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2 px-3 rounded-md" placeholder="Your name" defaultValue={currentUser?.name} />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                            <input className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2 px-3 rounded-md" placeholder="+1 (555) 123-4567" defaultValue={currentUser?.phone} />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email Address</label>
                            <input className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2 px-3 rounded-md" placeholder="your@email.com" />
                        </div>
                     </div>

                     <div className="flex items-start mb-6">
                        <input id="confirmed" type="checkbox" checked={formData.confirmed} onChange={handleCheckbox} className="mt-1 mr-3 h-5 w-5 text-green-600 focus:ring-green-500 border-slate-300 rounded" />
                        <label htmlFor="confirmed" className="text-sm text-slate-600">
                            I certify that this food has been handled safely and adheres to local food safety regulations. I understand that I am liable for the quality of the donated food.
                        </label>
                     </div>

                     <button 
                        type="submit" 
                        disabled={!formData.confirmed || loading}
                        className="w-full py-4 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                     >
                        {loading ? <Loader2 className="animate-spin mr-2" /> : <Heart className="mr-2 h-5 w-5" />}
                        Submit Donation
                     </button>
                </div>

            </form>
        </div>
    </div>
  );
};

export default Donate;