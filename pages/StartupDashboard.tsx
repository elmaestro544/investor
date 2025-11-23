import React, { useState } from 'react';
import { Upload, FileText, Activity, Users, DollarSign, Clock, CheckCircle2, AlertCircle, TrendingUp, Calendar } from 'lucide-react';

const StartupDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Series A</span>
             <span className="text-gray-400 text-sm">Last login: Today, 10:23 AM</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 font-display">Welcome, Nova Tech</h1>
          <p className="text-gray-500 mt-2 text-lg">Manage your fundraising pipeline</p>
        </div>
        <div className="mt-6 md:mt-0 flex gap-4">
          <button className="px-6 py-3 bg-white border-2 border-gray-100 rounded-full text-gray-700 font-bold hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
            Edit Profile
          </button>
          <button className="px-6 py-3 bg-gradient-to-r from-purple-700 to-purple-900 text-white rounded-full font-bold hover:shadow-lg hover:shadow-purple-700/20 hover:scale-105 transition-all duration-300">
            + Update Investors
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Funding Goal', value: '$2.5M', icon: <DollarSign className="w-5 h-5 text-green-600" />, bg: 'bg-green-100', trend: '+10%' },
          { label: 'Committed', value: '$850K', icon: <Activity className="w-5 h-5 text-blue-600" />, bg: 'bg-blue-100', trend: '3 Deals' },
          { label: 'Profile Views', value: '142', icon: <Users className="w-5 h-5 text-purple-600" />, bg: 'bg-purple-100', trend: '+22 this week' },
          { label: 'Days Active', value: '12', icon: <Clock className="w-5 h-5 text-amber-600" />, bg: 'bg-amber-100', trend: 'On Track' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500 font-semibold text-xs uppercase tracking-wide">{stat.label}</span>
              <div className={`p-2.5 rounded-xl ${stat.bg}`}>{stat.icon}</div>
            </div>
            <div className="text-3xl font-bold text-gray-900 font-display mb-2">{stat.value}</div>
            <div className="text-xs font-medium text-gray-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> {stat.trend}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
            
          {/* Pitch Materials */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/80 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-gray-900 font-display">Pitch Materials</h3>
              <span className="text-xs font-bold text-green-700 bg-green-100 px-3 py-1.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Secure Storage
              </span>
            </div>
            <div className="p-8">
              <div className="border-2 border-dashed border-purple-200 bg-purple-50/30 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:border-purple-400 hover:bg-purple-50 transition-all cursor-pointer group">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <Upload className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-bold text-lg text-gray-900">Upload Pitch Deck</h4>
                <p className="text-sm text-gray-500 mt-1">PDF, PPTX up to 50MB</p>
                <p className="text-[10px] text-purple-600 mt-4 font-bold bg-purple-100 px-3 py-1 rounded-full uppercase tracking-wider">Encrypted AES-256</p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-purple-200 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-50 rounded-xl">
                        <FileText className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-base font-bold text-gray-900">Series_A_Deck_v4.pdf</div>
                      <div className="text-xs text-gray-400 mt-1">Uploaded 2 days ago • 4.2 MB</div>
                    </div>
                  </div>
                  <button className="text-xs text-purple-700 hover:text-purple-900 font-bold px-4 py-2 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">Update</button>
                </div>
              </div>
            </div>
          </div>

          {/* Deal Room Status */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
             <div className="p-8 border-b border-gray-100 bg-gray-50/80 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-gray-900 font-display">Investor Activity</h3>
            </div>
            <div className="divide-y divide-gray-100">
                {[
                    { name: 'Redpoint Ventures', status: 'Requested Access', time: '2h ago' },
                    { name: 'Sequoia Capital', status: 'Viewing Deck', time: '5h ago' },
                    { name: 'Angel Syndicate', status: 'Term Sheet Sent', time: '1d ago' }
                ].map((item, i) => (
                    <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 shadow-inner">
                                {item.name.substring(0,2)}
                            </div>
                            <div>
                                <div className="text-base font-bold text-gray-900">{item.name}</div>
                                <div className="text-xs text-gray-400 font-medium">{item.time}</div>
                            </div>
                        </div>
                        <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${
                            item.status.includes('Term') ? 'bg-amber-100 text-amber-700' : 
                            item.status.includes('Viewing') ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                            {item.status}
                        </span>
                    </div>
                ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
            <div className="bg-gradient-to-br from-purple-800 to-blue-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-amber-500/20 rounded-full blur-2xl"></div>
                
                <h3 className="font-bold text-lg mb-2 font-display relative z-10">Legal Readiness</h3>
                <div className="w-full bg-black/20 rounded-full h-2 mb-6 relative z-10">
                    <div className="bg-amber-400 h-2 rounded-full w-3/4 shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
                </div>
                <p className="text-sm text-blue-100 mb-8 leading-relaxed relative z-10">You have completed 75% of your due diligence requirements.</p>
                <button className="w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl text-sm font-bold hover:bg-white/20 transition-colors relative z-10">
                    View Checklist
                </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-xl text-gray-900 font-display">Meetings</h3>
                    <Calendar className="w-5 h-5 text-gray-400" />
                </div>
                <div className="space-y-4">
                    <div className="flex gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-purple-200 transition-colors">
                        <div className="flex-shrink-0 w-14 text-center bg-white rounded-xl shadow-sm py-2 border border-gray-100 group-hover:border-purple-200">
                            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">OCT</div>
                            <div className="text-xl font-bold text-purple-600">24</div>
                        </div>
                        <div className="flex flex-col justify-center">
                            <div className="text-sm font-bold text-gray-900">Pitch with Greylock</div>
                            <div className="text-xs text-gray-500 font-medium mt-1">10:00 AM - 11:00 AM EST</div>
                        </div>
                    </div>
                     <div className="flex gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-purple-200 transition-colors">
                        <div className="flex-shrink-0 w-14 text-center bg-white rounded-xl shadow-sm py-2 border border-gray-100 group-hover:border-purple-200">
                            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">OCT</div>
                            <div className="text-xl font-bold text-purple-600">25</div>
                        </div>
                        <div className="flex flex-col justify-center">
                            <div className="text-sm font-bold text-gray-900">Follow-up: Mark Cuban</div>
                            <div className="text-xs text-gray-500 font-medium mt-1">2:00 PM - 2:30 PM EST</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default StartupDashboard;