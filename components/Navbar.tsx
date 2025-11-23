import React from 'react';
import { ShieldCheck, LogOut, LayoutDashboard, Video, Globe, Shield, Menu, X } from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  role: UserRole;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ role, onLogout, onNavigate, currentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const getDashboardLink = () => {
    switch (role) {
      case 'admin': return 'admin-dashboard';
      case 'investor': return 'investor-dashboard';
      case 'startup': return 'startup-dashboard';
      default: return 'home';
    }
  };

  return (
    <nav className="bg-gradient-to-r from-purple-700 via-purple-800 to-blue-900 border-b border-white/10 sticky top-0 z-50 shadow-xl backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Branding */}
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-300 to-amber-500 rounded-xl flex items-center justify-center text-purple-900 font-bold shadow-lg group-hover:scale-105 transition-transform duration-300 ring-2 ring-white/20">
                IT
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white group-hover:text-amber-300 transition-colors">InvestorTank</span>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {role && (
              <div className="flex bg-white/10 rounded-full p-1 border border-white/10 backdrop-blur-md">
                <button 
                  onClick={() => onNavigate(getDashboardLink())}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${currentPage.includes('dashboard') ? 'bg-amber-400 text-purple-900 shadow-md' : 'text-gray-200 hover:text-white hover:bg-white/10'}`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  {role === 'admin' ? 'Admin Panel' : 'Dashboard'}
                </button>
                {role !== 'admin' && (
                  <button 
                    onClick={() => onNavigate('pitch-room')}
                    className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${currentPage === 'pitch-room' ? 'bg-amber-400 text-purple-900 shadow-md' : 'text-gray-200 hover:text-white hover:bg-white/10'}`}
                  >
                    <Video className="w-4 h-4" />
                    Pitch Room
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
               <div className="hidden lg:flex flex-col items-end mr-2">
                 <span className="text-[10px] text-green-300 font-bold uppercase tracking-wider flex items-center gap-1 bg-green-900/40 px-2 py-1 rounded backdrop-blur-sm border border-green-400/30">
                   <ShieldCheck className="w-3 h-3" /> Secure AES-256
                 </span>
               </div>
               
               <button className="p-2 text-gray-300 hover:text-white transition-colors hover:bg-white/10 rounded-full">
                 <Globe className="w-5 h-5" />
               </button>
              
              {role ? (
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300 shadow-lg"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <div className="flex gap-3">
                    <button onClick={() => onNavigate('auth')} className="text-sm font-bold text-white hover:text-amber-300 transition-colors px-4 py-2">Log In</button>
                    <button onClick={() => onNavigate('auth')} className="text-sm font-bold bg-amber-400 text-purple-900 px-6 py-2.5 rounded-full hover:bg-amber-300 transition-all shadow-lg hover:shadow-amber-400/20">Get Started</button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-200 hover:text-white p-2"
            >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;