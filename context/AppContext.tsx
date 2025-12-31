import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Donation, HandoverLog, UserRole } from '../types';

interface AppState {
  currentUser: User | null;
  users: User[];
  donations: Donation[];
  logs: HandoverLog[];
  isPilotMode: boolean;
  login: (role: UserRole, details?: Partial<User>) => void;
  logout: () => void;
  addDonation: (donation: Donation) => void;
  updateUserStatus: (userId: string, status: User['verificationStatus']) => void;
  togglePilotMode: () => void;
  createHandover: (log: HandoverLog) => void;
  assignReceiver: (donationId: string, receiverId: string) => void;
  updateProfile: (updatedData: Partial<User>) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

// Mock Data - Mumbai Context
const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Spice Box Bistro', role: 'DONOR', verificationStatus: 'VERIFIED', organization: 'Spice Box Pvt Ltd', phone: '+91 98765 43210', email: 'manager@spicebox.com', address: 'Bandra West, Mumbai', licenseNumber: 'FSSAI-21456', dailySurplus: '8kg' },
  { id: 'u2', name: 'Juhu Community Shelter', role: 'RECEIVER', verificationStatus: 'VERIFIED', organization: 'Mumbai Cares', phone: '+91 98989 12345', email: 'help@juhushelter.org', address: 'Juhu Tara Rd, Mumbai', licenseNumber: 'NGO-MH-9988', capacity: '150' },
  { id: 'u3', name: 'Royal Banquet Hall', role: 'DONOR', verificationStatus: 'PENDING', organization: 'Royal Events', phone: '+91 99887 77665' },
  { id: 'u4', name: 'Andheri Youth Center', role: 'RECEIVER', verificationStatus: 'UNVERIFIED', organization: 'Helping Hands Mumbai', phone: '+91 88776 65544' },
  { id: 'admin', name: 'System Admin', role: 'ADMIN', verificationStatus: 'VERIFIED' },
];

const MOCK_DONATIONS: Donation[] = [
  {
    id: 'd1', donorId: 'u1', donorName: 'Spice Box Bistro', foodType: 'Meals', quantity: '10kg Biryani',
    address: 'Hill Road, Bandra West, Mumbai',
    safetyData: { cookedTime: new Date().toISOString(), temperature: 65, storageMethod: 'HOT_BOX', allergens: ['Spices', 'Dairy'], packaging: 'Aluminum Containers', pickupWindow: '2 hours' },
    status: 'AVAILABLE', createdAt: new Date().toISOString(), location: { lat: 19.0596, lng: 72.8295 }
  },
  {
    id: 'd2', donorId: 'u1', donorName: 'Spice Box Bistro', foodType: 'Produce', quantity: '5kg Fresh Veggies',
    address: 'Linking Road, Khar West, Mumbai',
    safetyData: { cookedTime: new Date(Date.now() - 3600000).toISOString(), temperature: 4, storageMethod: 'REFRIGERATED', allergens: [], packaging: 'Crates', pickupWindow: '4 hours' },
    status: 'MATCHED', receiverId: 'u2', createdAt: new Date().toISOString(), location: { lat: 19.0700, lng: 72.8330 }
  },
  {
    id: 'd3', donorId: 'u3', donorName: 'Royal Banquet Hall', foodType: 'Bakery', quantity: '50 Naan Breads',
    address: 'Colaba Causeway, Mumbai',
    safetyData: { cookedTime: new Date().toISOString(), temperature: 20, storageMethod: 'ROOM_TEMP', allergens: ['Gluten'], packaging: 'Box', pickupWindow: '5 hours' },
    status: 'AVAILABLE', createdAt: new Date().toISOString(), location: { lat: 18.9220, lng: 72.8347 }
  },
  {
    id: 'd4', donorId: 'u1', donorName: 'Powai Eats', foodType: 'Meals', quantity: '15 Thalis',
    address: 'Hiranandani Gardens, Powai, Mumbai',
    safetyData: { cookedTime: new Date().toISOString(), temperature: 60, storageMethod: 'HOT_BOX', allergens: ['Dairy', 'Gluten'], packaging: 'Wrapped', pickupWindow: '1 hour' },
    status: 'AVAILABLE', createdAt: new Date().toISOString(), location: { lat: 19.1176, lng: 72.9060 }
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [donations, setDonations] = useState<Donation[]>(MOCK_DONATIONS);
  const [logs, setLogs] = useState<HandoverLog[]>([]);
  const [isPilotMode, setIsPilotMode] = useState<boolean>(true);

  const login = (role: UserRole, details?: Partial<User>) => {
    // If details are provided, create a new user on the fly
    if (details) {
      const newUser: User = {
        id: `u-${Date.now()}`,
        name: details.name || `New ${role}`,
        role,
        verificationStatus: 'PENDING', // Default to pending for new signups
        organization: details.organization,
        phone: details.phone,
        email: details.email,
        address: details.address,
        licenseNumber: details.licenseNumber,
        capacity: details.capacity,
        dailySurplus: details.dailySurplus
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
    } else {
      // Fallback: finding the first user of that role or creating a dummy one
      const user = users.find(u => u.role === role) || {
        id: `new-${role}`, name: `Demo ${role}`, role, verificationStatus: 'VERIFIED'
      };
      setCurrentUser(user);
    }
  };

  const logout = () => setCurrentUser(null);

  const addDonation = (donation: Donation) => {
    setDonations(prev => [donation, ...prev]);
  };

  const updateUserStatus = (userId: string, status: User['verificationStatus']) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, verificationStatus: status } : u));
    // Also update current user if it matches
    if (currentUser?.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, verificationStatus: status } : null);
    }
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedData };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
  };

  const togglePilotMode = () => setIsPilotMode(prev => !prev);

  const createHandover = (log: HandoverLog) => {
    setLogs(prev => [log, ...prev]);
    setDonations(prev => prev.map(d => d.id === log.donationId ? { ...d, status: 'COMPLETED' } : d));
  };

  const assignReceiver = (donationId: string, receiverId: string) => {
    setDonations(prev => prev.map(d => d.id === donationId ? { ...d, status: 'MATCHED', receiverId } : d));
  };

  return (
    <AppContext.Provider value={{
      currentUser, users, donations, logs, isPilotMode,
      login, logout, addDonation, updateUserStatus, togglePilotMode, createHandover, assignReceiver, updateProfile
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};