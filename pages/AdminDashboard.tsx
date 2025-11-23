import React, { useState, useEffect } from 'react';
import { Users, AlertTriangle, FileText, Ban, CheckCircle, Search, Activity, ShieldAlert } from 'lucide-react';
import { dataService } from '../lib/supabase';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'deals' | 'logs'>('users');
  const [users, setUsers] = useState<any[]>([]); // Combining startups/investors for demo
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
        const startups = await dataService.getStartups();
        const logsData = await dataService.getAuditLogs();
        // Mock transforming startups to generic user objects for the table
        setUsers(startups.map(s => ({ ...s, role: 'startup', email: `${s.name.toLowerCase()}@example.com` })));
        setLogs(logsData);
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 font-display">System Administration</h1>
        <p className="text-gray-500 mt-1">Platform oversight and security logs</p>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Users</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1">1,248</h3>
                </div>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Users className="w-5 h-5" /></div>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Deals</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1">86</h3>
                </div>
                <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Activity className="w-5 h-5" /></div>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Flagged Items</p>
                    <h3 className="text-2xl font-bold text-red-600 mt-1">3</h3>
                </div>
                <div className="p-2 bg-red-50 text-red-600 rounded-lg"><AlertTriangle className="w-5 h-5" /></div>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Security Alerts</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1">0</h3>
                </div>
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><ShieldAlert className="w-5 h-5" /></div>
            </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden min-h-[500px]">
        {/* Tabs */}
        <div className="flex border-b border-gray-100">
            <button 
                onClick={() => setActiveTab('users')}
                className={`px-8 py-5 text-sm font-bold border-b-2 transition-colors ${activeTab === 'users' ? 'border-purple-600 text-purple-900 bg-purple-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
                User Management
            </button>
            <button 
                onClick={() => setActiveTab('logs')}
                className={`px-8 py-5 text-sm font-bold border-b-2 transition-colors ${activeTab === 'logs' ? 'border-purple-600 text-purple-900 bg-purple-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
                Audit Logs
            </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
            {activeTab === 'users' && (
                <div>
                    <div className="flex justify-between mb-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input type="text" placeholder="Search users..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                        </div>
                        <div className="flex gap-2">
                             <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold hover:bg-gray-200">Filter</button>
                             <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-bold hover:bg-purple-700">Add User</button>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    <th className="pb-3 pl-4">Name/Entity</th>
                                    <th className="pb-3">Role</th>
                                    <th className="pb-3">Status</th>
                                    <th className="pb-3">Joined</th>
                                    <th className="pb-3 text-right pr-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {users.map((u, i) => (
                                    <tr key={i} className="hover:bg-gray-50 transition-colors group">
                                        <td className="py-4 pl-4">
                                            <div className="font-bold text-gray-900">{u.name}</div>
                                            <div className="text-xs text-gray-500">{u.email}</div>
                                        </td>
                                        <td className="py-4">
                                            <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs font-bold capitalize">{u.role}</span>
                                        </td>
                                        <td className="py-4">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                <span className="text-sm text-gray-600">Active</span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-sm text-gray-500">Oct 24, 2023</td>
                                        <td className="py-4 text-right pr-4">
                                            <button className="text-gray-400 hover:text-red-600 p-2"><Ban className="w-4 h-4" /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'logs' && (
                <div>
                     <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    <th className="pb-3 pl-4">Timestamp</th>
                                    <th className="pb-3">Action</th>
                                    <th className="pb-3">Admin</th>
                                    <th className="pb-3">Details</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {logs.map((log, i) => (
                                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 pl-4 text-sm text-gray-500 font-mono">{log.timestamp}</td>
                                        <td className="py-4">
                                            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-bold">{log.action}</span>
                                        </td>
                                        <td className="py-4 text-sm font-semibold text-gray-900">{log.adminId}</td>
                                        <td className="py-4 text-sm text-gray-600">{log.details}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;