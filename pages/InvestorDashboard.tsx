import React, { useState, useEffect } from 'react';
import { Search, Filter, Briefcase, ChevronRight, Zap, ArrowUpRight, BrainCircuit, X } from 'lucide-react';
import { analyzePitch } from '../services/geminiService';
import { dataService } from '../lib/supabase';

const InvestorDashboard: React.FC = () => {
  const [selectedStartup, setSelectedStartup] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [startups, setStartups] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
        const data = await dataService.getStartups();
        setStartups(data);
    };
    loadData();
  }, []);

  const handleAnalyze = async (desc: string) => {
    setLoadingAi(true);
    setAiAnalysis('');
    const result = await analyzePitch(desc);
    setAiAnalysis(result);
    setLoadingAi(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 font-display">Deal Flow</h1>
          <p className="text-gray-500 mt-2 text-lg">Curated opportunities matching your thesis</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search startups..." 
              className="pl-11 pr-6 py-3 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 w-full md:w-80 transition-all shadow-sm bg-white"
            />
          </div>
          <button className="p-3 border border-gray-200 rounded-full hover:bg-gray-50 hover:border-gray-300 transition-all text-gray-600 bg-white shadow-sm">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
        {/* List */}
        <div className="lg:col-span-2 space-y-6">
          {startups.map((s) => (
            <div 
              key={s.id} 
              onClick={() => { setSelectedStartup(s.id); setAiAnalysis(''); }}
              className={`bg-white p-8 rounded-[1.5rem] border transition-all duration-300 cursor-pointer group relative overflow-hidden ${
                  selectedStartup === s.id 
                  ? 'border-purple-500 shadow-xl ring-4 ring-purple-50' 
                  : 'border-gray-100 hover:border-purple-200 hover:shadow-lg hover:-translate-y-1'
              }`}
            >
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 font-display">{s.name}</h3>
                  <div className="flex gap-2 mt-2">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 uppercase tracking-wider">{s.industry}</span>
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold bg-green-50 text-green-700 uppercase tracking-wider">Series A</span>
                  </div>
                </div>
                <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${selectedStartup === s.id ? 'bg-purple-600 text-white' : 'bg-gray-50 text-gray-400 group-hover:bg-purple-100 group-hover:text-purple-600'}`}>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <p className="text-gray-600 text-base mb-6 line-clamp-2 leading-relaxed relative z-10">{s.description}</p>
              <div className="flex items-center gap-12 text-sm border-t border-gray-100 pt-6 relative z-10">
                <div>
                  <span className="block text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Target</span>
                  <span className="font-bold text-gray-900 text-lg">${(s.fundingGoal / 1000000).toFixed(1)}M</span>
                </div>
                <div>
                  <span className="block text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Valuation</span>
                  <span className="font-bold text-gray-900 text-lg">$12M</span>
                </div>
              </div>
              {/* Decorative gradient blob */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-50 to-blue-50 rounded-full blur-3xl opacity-0 transition-opacity duration-300 pointer-events-none -mr-16 -mt-16 ${selectedStartup === s.id ? 'opacity-100' : 'group-hover:opacity-50'}`}></div>
            </div>
          ))}
        </div>

        {/* Detail / AI View */}
        <div className="lg:col-span-1">
          {selectedStartup ? (
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-2xl sticky top-28 overflow-hidden">
              <div className="p-6 bg-gradient-to-br from-purple-800 to-blue-900 text-white flex justify-between items-start">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md border border-white/10">
                         <BrainCircuit className="w-5 h-5 text-amber-300" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg leading-none font-display">AI Due Diligence</h3>
                        <p className="text-[10px] text-blue-200 mt-1 font-bold uppercase tracking-wide opacity-80">Powered by Gemini 2.5</p>
                    </div>
                </div>
                <button onClick={() => setSelectedStartup(null)} className="text-white/50 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-8">
                <p className="text-sm text-gray-500 italic mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200 leading-relaxed">
                    "{startups.find(s => s.id === selectedStartup)?.description}"
                </p>
                
                {!aiAnalysis && !loadingAi && (
                  <button 
                    onClick={() => handleAnalyze(startups.find(s => s.id === selectedStartup)?.description || "")}
                    className="w-full py-4 bg-gradient-to-r from-amber-300 to-amber-500 text-purple-900 font-bold rounded-xl text-sm shadow-lg shadow-amber-200 hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
                  >
                    <Zap className="w-4 h-4 fill-current group-hover:animate-pulse" />
                    Generate Risk Analysis
                  </button>
                )}

                {loadingAi && (
                  <div className="flex flex-col items-center justify-center py-10">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-purple-100 border-t-purple-600 mb-4"></div>
                    <span className="text-xs font-bold text-purple-600 uppercase tracking-widest animate-pulse">Analyzing Market Data...</span>
                  </div>
                )}

                {aiAnalysis && (
                  <div className="bg-purple-50 rounded-2xl p-5 text-sm text-gray-700 leading-relaxed max-h-[400px] overflow-y-auto custom-scrollbar border border-purple-100 shadow-inner">
                    <div className="prose prose-sm prose-p:text-gray-600 prose-headings:text-purple-900 prose-strong:text-purple-700">
                        <div dangerouslySetInnerHTML={{ __html: aiAnalysis.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    </div>
                  </div>
                )}
                
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <button className="w-full py-4 border border-gray-200 text-gray-700 font-bold rounded-xl hover:border-purple-600 hover:text-purple-600 transition-colors flex items-center justify-center gap-2 group bg-gray-50 hover:bg-white">
                        Access Data Room <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200 p-10 text-center h-full flex flex-col items-center justify-center text-gray-400 min-h-[400px]">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <Briefcase className="w-8 h-8 text-gray-300" />
                </div>
                <p className="text-lg font-bold text-gray-500">Select a deal</p>
                <p className="text-sm">View details and AI analysis</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvestorDashboard;