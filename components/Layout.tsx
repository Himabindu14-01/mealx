import React from 'react';
import { useApp } from '../context/AppContext';
import { Menu, X, Leaf, LogOut, User, ChevronDown } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode, setPage: (page: string) => void, currentPage: string }> = ({ children, setPage, currentPage }) => {
  const { currentUser, logout, isPilotMode } = useApp();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home', roles: ['GUEST', 'DONOR', 'RECEIVER', 'ADMIN'] },
    { id: 'donate', label: 'Donate', roles: ['GUEST', 'DONOR', 'ADMIN'] },
    { id: 'find-food', label: 'Find Food', roles: ['GUEST', 'RECEIVER', 'ADMIN'] },
    { id: 'impact', label: 'History', roles: ['DONOR', 'RECEIVER', 'ADMIN'] },
    { id: 'about', label: 'About', roles: ['GUEST', 'DONOR', 'RECEIVER', 'ADMIN'] },
    { id: 'contact', label: 'Contact', roles: ['GUEST', 'DONOR', 'RECEIVER', 'ADMIN'] },
  ];

  const filteredNav = navItems.filter(item => item.roles.includes(currentUser?.role || 'GUEST'));

  return (
    <div 
      className="min-h-screen font-sans text-slate-900 flex flex-col bg-fixed bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(248, 250, 252, 0.95), rgba(241, 245, 249, 0.95)), url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2070&auto=format&fit=crop')`,
      }}
    >
      {/* Pilot Mode Banner */}
      {isPilotMode && (
        <div className="bg-amber-100 text-amber-900 text-xs font-bold text-center py-2 px-4 border-b border-amber-200">
          🚧 MEALX PILOT MODE: Data is simulated for demonstration purposes.
        </div>
      )}

      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
              <div className="flex-shrink-0 flex items-center">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center mr-2 shadow-sm">
                  <Leaf className="text-white h-5 w-5" />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900">MealX</span>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {filteredNav.map(item => (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id)}
                  className={`text-sm font-medium transition-colors ${currentPage === item.id ? 'text-green-600' : 'text-slate-500 hover:text-slate-900'}`}
                >
                  {item.label}
                </button>
              ))}
              
              {currentUser ? (
                <div className="flex items-center ml-4 pl-4 border-l border-slate-200">
                  <button 
                    onClick={() => setPage('profile')}
                    className="flex items-center group hover:bg-slate-50 p-1.5 rounded-lg transition-colors mr-2"
                  >
                     <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-xs mr-2 border border-green-200">
                        {currentUser.name.charAt(0)}
                     </div>
                     <div className="text-right mr-1">
                        <div className="text-sm font-bold text-slate-900 group-hover:text-green-700">{currentUser.name}</div>
                        <div className="text-[10px] text-slate-500 uppercase leading-none">{currentUser.role}</div>
                     </div>
                  </button>
                  <button onClick={logout} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Logout">
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setPage('login')}
                  className="ml-4 px-5 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Login
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {filteredNav.map(item => (
                <button
                  key={item.id}
                  onClick={() => { setPage(item.id); setIsMenuOpen(false); }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${currentPage === item.id ? 'bg-green-50 text-green-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  {item.label}
                </button>
              ))}
              {currentUser ? (
                <div className="border-t border-slate-100 mt-4 pt-4 pb-2">
                   <div className="px-3 flex items-center justify-between" onClick={() => { setPage('profile'); setIsMenuOpen(false); }}>
                      <div className="flex items-center">
                         <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-xs mr-3">
                            {currentUser.name.charAt(0)}
                         </div>
                         <div>
                            <div className="text-base font-medium text-slate-800">{currentUser.name}</div>
                            <div className="text-sm font-medium text-slate-500">{currentUser.role}</div>
                         </div>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); logout(); }} className="text-red-500 font-medium text-sm">Logout</button>
                   </div>
                </div>
              ) : (
                <button 
                  onClick={() => { setPage('login'); setIsMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  Login / Sign Up
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow fade-in">
        {children}
      </main>

       {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center mb-4 md:mb-0">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center mr-2 shadow-sm">
                    <Leaf className="text-white h-5 w-5" />
                  </div>
                  <span className="font-bold text-xl tracking-tight text-slate-900">MealX</span>
              </div>
              <div className="flex space-x-6 text-sm text-slate-500">
                 <button onClick={() => setPage('about')} className="hover:text-slate-900">About</button>
                 <button onClick={() => setPage('contact')} className="hover:text-slate-900">Contact</button>
                 <button className="hover:text-slate-900">Privacy</button>
                 <button className="hover:text-slate-900">Terms</button>
              </div>
           </div>
           <div className="mt-8 text-center text-xs text-slate-400">
              &copy; {new Date().getFullYear()} MealX Platform. All rights reserved.
           </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;