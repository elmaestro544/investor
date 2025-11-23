import React, { useState } from 'react';
import { Mic, Video as VideoIcon, PhoneOff, MessageSquare, FileSignature, Send, Settings, Maximize2 } from 'lucide-react';
import { generateContractClauses } from '../services/geminiService';

const PitchRoom: React.FC = () => {
  const [showChat, setShowChat] = useState(true);
  const [contractTerms, setContractTerms] = useState('');
  const [generatedClauses, setGeneratedClauses] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateContract = async () => {
    if (!contractTerms) return;
    setIsGenerating(true);
    const result = await generateContractClauses(contractTerms);
    setGeneratedClauses(result);
    setIsGenerating(false);
  };

  return (
    <div className="h-[calc(100vh-80px)] bg-gray-900 flex">
      {/* Main Video Area */}
      <div className="flex-1 flex flex-col p-6">
        <div className="flex-1 bg-black rounded-3xl overflow-hidden relative border border-gray-800 shadow-2xl group">
           {/* Mock Video Stream */}
           <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-gray-800 to-gray-900">
             <div className="text-center">
               <div className="w-32 h-32 bg-gradient-to-br from-violet-600 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold text-white shadow-lg ring-4 ring-white/10">JS</div>
               <h3 className="text-white text-2xl font-bold font-display">Jane (CEO - EcoFlow)</h3>
               <div className="flex items-center justify-center gap-2 mt-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <p className="text-gray-400 text-sm font-medium">Live • Sharing Screen</p>
               </div>
             </div>
           </div>
           
           <div className="absolute top-6 right-6 w-56 h-36 bg-gray-800 rounded-2xl border border-gray-700 shadow-xl flex items-center justify-center overflow-hidden">
             <div className="text-xs text-gray-500 font-medium flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-700 rounded-full mb-2"></div>
                You
             </div>
           </div>
           
           {/* Controls Overlay */}
           <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-gray-900/80 px-8 py-4 rounded-full border border-white/10 backdrop-blur-md shadow-2xl transition-transform duration-300 hover:scale-105">
             <button className="p-4 bg-gray-800 rounded-full text-white hover:bg-gray-700 transition-colors border border-gray-700"><Mic className="w-6 h-6" /></button>
             <button className="p-4 bg-gray-800 rounded-full text-white hover:bg-gray-700 transition-colors border border-gray-700"><VideoIcon className="w-6 h-6" /></button>
             <button className="p-4 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors px-8 shadow-lg shadow-red-900/20"><PhoneOff className="w-6 h-6" /></button>
             <div className="h-8 w-px bg-gray-700 mx-2"></div>
             <button 
                onClick={() => setShowChat(!showChat)}
                className={`p-4 rounded-full text-white transition-colors border ${showChat ? 'bg-violet-600 border-violet-500' : 'bg-gray-800 border-gray-700'}`}
             >
                <MessageSquare className="w-6 h-6" />
             </button>
             <button className="p-4 bg-gray-800 rounded-full text-white hover:bg-gray-700 transition-colors border border-gray-700"><Settings className="w-6 h-6" /></button>
           </div>
        </div>
      </div>

      {/* Side Panel (Chat / Contract) */}
      {showChat && (
        <div className="w-[420px] bg-white border-l border-gray-200 flex flex-col shadow-2xl relative z-10">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
             <h3 className="font-bold text-gray-900 text-lg font-display">Meeting Workspace</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Negotiation Tool */}
            <div className="bg-white rounded-2xl p-6 border-2 border-violet-100 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-violet-100 rounded-lg text-violet-600">
                        <FileSignature className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-gray-900">Term Sheet Drafter</h4>
                </div>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">Enter key terms (e.g., "$1M investment at $5M cap") to generate legally compliant clauses.</p>
                <textarea 
                    value={contractTerms}
                    onChange={(e) => setContractTerms(e.target.value)}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl text-sm mb-3 h-24 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 focus:outline-none resize-none transition-all"
                    placeholder="Enter terms here..."
                />
                <button 
                    onClick={handleGenerateContract}
                    disabled={isGenerating || !contractTerms}
                    className="w-full py-3 bg-violet-600 text-white text-sm font-bold rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors shadow-md"
                >
                    {isGenerating ? 'Drafting Clauses...' : 'Generate Clauses (AI)'}
                </button>

                {generatedClauses && (
                    <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 max-h-48 overflow-y-auto prose prose-sm">
                        <div dangerouslySetInnerHTML={{ __html: generatedClauses.replace(/\n/g, '<br/>') }} />
                    </div>
                )}
            </div>
            
            {/* Chat Mock */}
            <div className="space-y-4">
                <div className="flex items-center gap-4 my-4">
                    <div className="h-px bg-gray-200 flex-1"></div>
                    <span className="text-xs text-gray-400 font-medium uppercase">Today</span>
                    <div className="h-px bg-gray-200 flex-1"></div>
                </div>
                
                <div className="flex flex-col items-start gap-1">
                    <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none text-sm text-gray-800 max-w-[85%] shadow-sm">
                        <p>Can you clarify the churn rate for Q3?</p>
                    </div>
                    <span className="text-[10px] text-gray-400 pl-1">10:23 AM</span>
                </div>

                <div className="flex flex-col items-end gap-1">
                    <div className="bg-violet-600 text-white p-4 rounded-2xl rounded-tr-none text-sm max-w-[85%] shadow-md">
                        <p>Sure, dropping the slide in the chat now.</p>
                    </div>
                     <span className="text-[10px] text-gray-400 pr-1">10:24 AM</span>
                </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Type a message..."
                    className="w-full pl-5 pr-12 py-3.5 border-2 border-gray-200 rounded-full text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 transition-all"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-violet-600 rounded-full text-white hover:bg-violet-700 transition-colors shadow-md">
                    <Send className="w-4 h-4" />
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PitchRoom;