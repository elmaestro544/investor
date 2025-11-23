import React from 'react';
import { ArrowRight, CheckCircle, TrendingUp, Shield, Users, Zap, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-700 via-purple-800 to-blue-900 pt-32 pb-48 overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-blue-500/30 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] bg-purple-400/20 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-sm font-semibold mb-8 shadow-lg">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
                </span>
                Connecting Series A Rounds
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 font-display leading-[1.1]">
                Where Ideas Meet <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">Smart Capital</span>
              </h1>
              <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-lg">
                InvestorTank connects visionary startups with world-class investors in a secure, compliant environment designed for deal flow and rapid growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/auth')}
                  className="px-8 py-4 bg-gradient-to-r from-amber-300 to-amber-500 text-purple-900 font-bold rounded-full shadow-xl shadow-amber-500/20 hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Start Fundraising
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => navigate('/auth')}
                  className="px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Join as Investor
                </button>
              </div>

              {/* Hero Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
                <div>
                    <div className="text-3xl font-bold text-white font-display">2.5B+</div>
                    <div className="text-sm text-blue-200">Capital Deployed</div>
                </div>
                <div>
                    <div className="text-3xl font-bold text-white font-display">450+</div>
                    <div className="text-sm text-blue-200">Active Startups</div>
                </div>
                <div>
                    <div className="text-3xl font-bold text-white font-display">120+</div>
                    <div className="text-sm text-blue-200">Global Firms</div>
                </div>
              </div>
            </div>
            
            {/* Abstract Image/Graphic Representation */}
            <div className="relative hidden lg:block perspective-1000">
                <div className="relative w-full h-[600px] bg-gradient-to-b from-white/10 to-white/5 rounded-[2rem] border border-white/20 backdrop-blur-lg shadow-2xl overflow-hidden p-8 transform rotate-y-12 transition-transform duration-500 hover:rotate-y-6">
                    {/* Mock UI inside Hero */}
                    <div className="absolute top-8 left-8 right-8 bottom-0 bg-white rounded-t-2xl shadow-2xl overflow-hidden opacity-95">
                        <div className="bg-gray-50 border-b border-gray-200 p-4 flex items-center justify-between">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="text-xs text-gray-400 font-semibold flex items-center gap-1">
                                <Shield className="w-3 h-3" /> SECURE DASHBOARD
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex justify-between items-center">
                                <div className="h-8 w-32 bg-gray-100 rounded animate-pulse"></div>
                                <div className="h-8 w-24 bg-purple-50 rounded-full"></div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="h-32 bg-gray-50 rounded-2xl border border-gray-100 p-4">
                                    <div className="h-8 w-8 bg-blue-100 rounded-lg mb-2"></div>
                                    <div className="h-4 w-16 bg-gray-200 rounded mb-1"></div>
                                    <div className="h-6 w-12 bg-gray-800 rounded"></div>
                                </div>
                                <div className="h-32 bg-gray-50 rounded-2xl border border-gray-100 p-4">
                                    <div className="h-8 w-8 bg-purple-100 rounded-lg mb-2"></div>
                                    <div className="h-4 w-16 bg-gray-200 rounded mb-1"></div>
                                    <div className="h-6 w-12 bg-gray-800 rounded"></div>
                                </div>
                                <div className="h-32 bg-gray-50 rounded-2xl border border-gray-100 p-4">
                                    <div className="h-8 w-8 bg-amber-100 rounded-lg mb-2"></div>
                                    <div className="h-4 w-16 bg-gray-200 rounded mb-1"></div>
                                    <div className="h-6 w-12 bg-gray-800 rounded"></div>
                                </div>
                            </div>
                            <div className="h-48 bg-gradient-to-br from-gray-50 to-blue-50/50 rounded-2xl border border-dashed border-gray-200 flex items-center justify-center">
                                <span className="text-gray-300 text-sm font-semibold">Deal Flow Visualization</span>
                            </div>
                        </div>
                    </div>
                    {/* Floating Badge */}
                    <div className="absolute bottom-20 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 animate-bounce duration-[3000ms]">
                        <div className="p-3 bg-green-100 rounded-full text-green-600">
                            <Zap className="w-6 h-6 fill-current" />
                        </div>
                        <div>
                            <div className="text-sm text-gray-500 font-medium">Deal Speed</div>
                            <div className="text-lg font-bold text-gray-900">2x Faster</div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-gray-50 py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-purple-700 font-bold tracking-wider uppercase text-xs bg-purple-100 px-3 py-1 rounded-full mb-4 inline-block">Platform Features</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-display">Enterprise-Grade Investment Platform</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">Built for security, compliance, and speed. Manage everything from pitch to close in one centralized hub.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <Users className="w-8 h-8 text-purple-700" />,
                title: "Curated Deal Flow",
                desc: "Smart matching algorithms connect you with the right opportunities based on investment thesis."
              },
              {
                icon: <Shield className="w-8 h-8 text-purple-700" />,
                title: "Bank-Level Security",
                desc: "End-to-end encryption for all documents, chats, and financial data with comprehensive audit trails."
              },
              {
                icon: <TrendingUp className="w-8 h-8 text-purple-700" />,
                title: "Portfolio Management",
                desc: "Track performance, manage cap tables, and receive automated updates from your portfolio companies."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:border-purple-200 hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-purple-600 transition-colors duration-300">
                  <div className="group-hover:text-white transition-colors duration-300">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-display">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badge Section */}
      <section className="bg-white py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            <p className="text-gray-400 font-bold mb-12 tracking-widest uppercase text-xs">Trusted by leading firms</p>
            <div className="flex flex-wrap justify-center gap-16 grayscale opacity-40 hover:opacity-80 transition-opacity duration-500">
                <div className="h-12 w-36 bg-gray-900 rounded-lg mask-logo"></div>
                <div className="h-12 w-44 bg-gray-900 rounded-lg mask-logo"></div>
                <div className="h-12 w-28 bg-gray-900 rounded-lg mask-logo"></div>
                <div className="h-12 w-40 bg-gray-900 rounded-lg mask-logo"></div>
                <div className="h-12 w-32 bg-gray-900 rounded-lg mask-logo"></div>
            </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-24 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center text-purple-900 font-bold">IT</div>
                    <span className="font-bold text-2xl font-display">InvestorTank</span>
                </div>
                <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                    The premier platform for connecting startups with smart capital. Secure, fast, and efficient deal making for the modern era.
                </p>
                <div className="flex gap-4">
                    {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full bg-gray-800 hover:bg-purple-600 transition-colors cursor-pointer flex items-center justify-center"><div className="w-4 h-4 bg-white/50 rounded-sm"></div></div>)}
                </div>
              </div>
              
              <div>
                  <h4 className="font-bold text-lg mb-6 font-display">Platform</h4>
                  <ul className="space-y-4 text-gray-400">
                      <li className="hover:text-amber-400 cursor-pointer transition-colors">Browse Startups</li>
                      <li className="hover:text-amber-400 cursor-pointer transition-colors">For Investors</li>
                      <li className="hover:text-amber-400 cursor-pointer transition-colors">Pricing</li>
                      <li className="hover:text-amber-400 cursor-pointer transition-colors">Security</li>
                  </ul>
              </div>
              
              <div>
                  <h4 className="font-bold text-lg mb-6 font-display">Company</h4>
                  <ul className="space-y-4 text-gray-400">
                      <li className="hover:text-amber-400 cursor-pointer transition-colors">About Us</li>
                      <li className="hover:text-amber-400 cursor-pointer transition-colors">Careers</li>
                      <li className="hover:text-amber-400 cursor-pointer transition-colors">Legal</li>
                      <li className="hover:text-amber-400 cursor-pointer transition-colors">Contact</li>
                  </ul>
              </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
              &copy; 2024 InvestorTank Inc. All rights reserved.
          </div>
      </footer>
    </div>
  );
};

export default Home;