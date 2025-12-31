import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, X, Shield, Lock, Unlock, FileText } from 'lucide-react';

const Admin: React.FC = () => {
  const { users, donations, logs, updateUserStatus, isPilotMode, togglePilotMode, currentUser } = useApp();

  if (!currentUser || currentUser.role !== 'ADMIN') {
    return <div className="p-8 text-center text-red-600 font-bold">UNAUTHORIZED</div>;
  }

  const pendingUsers = users.filter(u => u.verificationStatus === 'PENDING' || u.verificationStatus === 'UNVERIFIED');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <button 
          onClick={togglePilotMode}
          className={`flex items-center px-4 py-2 rounded-full font-medium ${isPilotMode ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}
        >
          {isPilotMode ? <Lock className="w-4 h-4 mr-2" /> : <Unlock className="w-4 h-4 mr-2" />}
          {isPilotMode ? 'Pilot Mode: ON' : 'Pilot Mode: OFF'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Verification Queue */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-blue-600" />
            Pending Verifications
          </h2>
          {pendingUsers.length === 0 ? (
            <p className="text-slate-500 text-sm italic">No pending verifications.</p>
          ) : (
            <div className="space-y-4">
              {pendingUsers.map(u => (
                <div key={u.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div>
                    <p className="font-medium text-slate-800">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.role} • {u.organization || 'No Org'}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => updateUserStatus(u.id, 'VERIFIED')} className="p-1.5 bg-green-100 text-green-600 rounded hover:bg-green-200">
                      <Check size={16} />
                    </button>
                    <button onClick={() => updateUserStatus(u.id, 'REJECTED')} className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200">
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Handover Logs */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-purple-600" />
            Recent Audit Logs
          </h2>
          <div className="overflow-y-auto max-h-64 space-y-3">
             {logs.length === 0 ? (
               <p className="text-slate-500 text-sm italic">No handovers recorded yet.</p>
             ) : (
               logs.map(log => (
                 <div key={log.id} className="text-sm p-3 border-l-4 border-green-500 bg-slate-50">
                    <div className="flex justify-between">
                      <span className="font-mono text-slate-500 text-xs">{new Date(log.timestamp).toLocaleDateString()}</span>
                      <span className={`text-xs font-bold ${log.condition === 'NOT_ACCEPTABLE' ? 'text-red-600' : 'text-green-600'}`}>{log.condition}</span>
                    </div>
                    <div className="mt-1 text-slate-800">
                      Receiver ID: {log.receiverId} confirmed receipt.
                    </div>
                 </div>
               ))
             )}
          </div>
        </div>

        {/* Global Stats */}
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:col-span-2">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Platform Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-slate-900">{donations.length}</div>
                <div className="text-xs text-slate-500 uppercase">Total Donations</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">{donations.filter(d => d.status === 'COMPLETED').length}</div>
                <div className="text-xs text-slate-500 uppercase">Meals Saved</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">{users.length}</div>
                <div className="text-xs text-slate-500 uppercase">Total Users</div>
              </div>
               <div className="p-4 bg-slate-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-amber-600">{users.filter(u => u.verificationStatus === 'VERIFIED').length}</div>
                <div className="text-xs text-slate-500 uppercase">Verified Partners</div>
              </div>
            </div>
         </div>

      </div>
    </div>
  );
};

export default Admin;
