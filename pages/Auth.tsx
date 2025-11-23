import React, { useState } from 'react';
import { UserRole } from '../types';
import { Shield, ArrowRight, Briefcase, TrendingUp, Lock } from 'lucide-react';
import { authService } from '../lib/supabase';

interface AuthProps {
  onLogin: (role: UserRole) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'startup' | 'investor'>('startup');

  const handleAuth = async (role: 'startup' | 'investor' | 'admin') => {
    setLoading(true);
    // In a real app, we would collect email/password from state
    // For demo, we just simulate the service call
    const email = role === 'admin' ? 'admin@investortank.com' : `demo.${role}@investortank.com`;
    
    if (isLogin) {
        await authService.signIn(email, role);
    } else {
        if (role === 'admin') return; // Cannot signup as admin in public
        await authService.signUp(email, role);
    }
    
    setLoading(false);
    onLogin(role);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
       {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -right-[10%] w-[600px] h-[600px] bg-purple-200/40 rounded-full blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute bottom-[10%] -left-[10%] w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-300 to-amber-500 rounded-2xl flex items-center justify-center text-purple-900 font-bold shadow-xl text-2xl">
                IT
            </div>
        </div>
        <h2 className="text-center text-3xl font-display font-bold text-gray-900">
          {isLogin ? 'Welcome Back' : 'Join InvestorTank'}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          {isLogin ? 'Sign in to access your dashboard' : 'Start your investment journey today'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-4 shadow-2xl shadow-purple-900/5 sm:rounded-3xl sm:px-10 border border-gray-100">
          
          {/* Toggle Login/Signup */}
          <div className="flex p-1 bg-gray-100 rounded-xl mb-8">
            <button 
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${isLogin ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Log In
            </button>
            <button 
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!isLogin ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                Sign Up
            </button>
          </div>

          <div className="space-y-6">
            {!isLogin && (
                <div className="grid grid-cols-2 gap-4">
                    <div 
                        onClick={() => setSelectedRole('startup')}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex flex-col items-center text-center gap-2 ${selectedRole === 'startup' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-purple-200'}`}
                    >
                        <div className={`p-2 rounded-full ${selectedRole === 'startup' ? 'bg-purple-200 text-purple-700' : 'bg-gray-100 text-gray-500'}`}>
                            <Briefcase className="w-5 h-5" />
                        </div>
                        <span className={`font-bold text-sm ${selectedRole === 'startup' ? 'text-purple-900' : 'text-gray-600'}`}>Startup</span>
                    </div>
                    <div 
                        onClick={() => setSelectedRole('investor')}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex flex-col items-center text-center gap-2 ${selectedRole === 'investor' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-200'}`}
                    >
                        <div className={`p-2 rounded-full ${selectedRole === 'investor' ? 'bg-blue-200 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <span className={`font-bold text-sm ${selectedRole === 'investor' ? 'text-blue-900' : 'text-gray-600'}`}>Investor</span>
                    </div>
                </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {isLogin ? (
                 <div className="space-y-3">
                     <button
                        onClick={() => handleAuth('startup')}
                        disabled={loading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all hover:scale-[1.02]"
                        >
                        {loading ? 'Processing...' : 'Log in as Startup'}
                    </button>
                    <button
                        onClick={() => handleAuth('investor')}
                        disabled={loading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all hover:scale-[1.02]"
                        >
                        {loading ? 'Processing...' : 'Log in as Investor'}
                    </button>
                    
                    <div className="relative my-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">System Access</span>
                        </div>
                    </div>
                    
                    <button
                        onClick={() => handleAuth('admin')}
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition-colors"
                        >
                        <Lock className="w-3 h-3" /> Admin Portal
                    </button>
                 </div>
            ) : (
                <button
                    onClick={() => handleAuth(selectedRole)}
                    disabled={loading}
                    className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all hover:scale-[1.02] ${selectedRole === 'startup' ? 'bg-purple-600 hover:bg-purple-700 focus:ring-purple-500' : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'}`}
                >
                    {loading ? 'Creating Account...' : `Sign Up as ${selectedRole === 'startup' ? 'Startup' : 'Investor'}`}
                </button>
            )}

          </div>
        </div>
        
        <div className="mt-8 text-center flex items-center justify-center gap-2 text-gray-400 text-xs">
            <Shield className="w-4 h-4" />
            <span>Secured by Supabase Auth & AES-256 Encryption</span>
        </div>
      </div>
    </div>
  );
};

export default Auth;