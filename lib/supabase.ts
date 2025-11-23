import { createClient } from '@supabase/supabase-js';

// ==============================================================================
// 🔌 SUPABASE CONFIGURATION
// ==============================================================================
// To connect this app to your real Supabase project:
// 1. Go to https://supabase.com/dashboard/project/_/settings/api
// 2. Copy your "Project URL" and "anon" / "public" Key.
// 3. Paste them below.
// ==============================================================================

const SUPABASE_URL = ''; // e.g. "https://xyzcompany.supabase.co"
const SUPABASE_ANON_KEY = ''; // e.g. "eyJhbGciOiJIUzI1NiIsInR..."

// To enable real data:
// 1. Uncomment the line below:
// export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
// 2. Update the service functions below to use `supabase.auth` and `supabase.from(...)` 
//    instead of the mock data.


// ==============================================================================
// 🛠️ MOCK SERVICES (Currently Active)
// ==============================================================================

export interface AuthResponse {
  user: { id: string; email: string; role: 'startup' | 'investor' | 'admin'; name: string } | null;
  error: { message: string } | null;
}

// Mock Database State
const mockStartups = [
  { id: '1', name: 'EcoFlow', industry: 'CleanTech', fundingGoal: 1200000, status: 'fundraising', description: 'AI-driven energy optimization for commercial grids.' },
  { id: '2', name: 'MediChain', industry: 'HealthTech', fundingGoal: 3000000, status: 'fundraising', description: 'Blockchain-secured patient records exchange.' },
  { id: '3', name: 'QuantumLeap', industry: 'DeepTech', fundingGoal: 5000000, status: 'negotiating', description: 'Quantum computing financial modeling algorithms.' },
  { id: '4', name: 'AgriDrone', industry: 'AgriTech', fundingGoal: 750000, status: 'under_review', description: 'Autonomous drones for precision agriculture.' },
];

const mockInvestors = [
  { id: '1', name: 'Redpoint Ventures', ticketSize: '$500k - $2M' },
  { id: '2', name: 'Sequoia Capital', ticketSize: '$1M - $10M' },
];

const mockLogs = [
  { id: '101', action: 'SUSPEND_USER', adminId: 'admin_1', targetId: 'user_45', timestamp: '2023-10-24 10:00:00', details: 'Suspicious activity detected' },
  { id: '102', action: 'APPROVE_DEAL', adminId: 'admin_1', targetId: 'deal_22', timestamp: '2023-10-23 14:30:00', details: 'Series A term sheet approved' },
  { id: '103', action: 'LOGIN_FAIL', adminId: 'system', targetId: 'user_99', timestamp: '2023-10-23 09:15:00', details: 'Multiple failed attempts' },
];

// Auth Service Mock
export const authService = {
  signIn: async (email: string, role: 'startup' | 'investor' | 'admin'): Promise<AuthResponse> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // In a real app, you would use:
    // const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    
    // Auto-login success for demo
    return {
      user: {
        id: `user_${Math.random().toString(36).substr(2, 9)}`,
        email,
        role,
        name: role === 'admin' ? 'System Administrator' : email.split('@')[0],
      },
      error: null
    };
  },
  
  signUp: async (email: string, role: 'startup' | 'investor'): Promise<AuthResponse> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    // In a real app:
    // const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { role } } });

    return {
      user: {
        id: `user_${Math.random().toString(36).substr(2, 9)}`,
        email,
        role,
        name: email.split('@')[0],
      },
      error: null
    };
  },

  signOut: async () => {
    // In a real app:
    // await supabase.auth.signOut();
    return { error: null };
  }
};

// Data Service Mock (Simulating Table queries)
export const dataService = {
  getStartups: async () => {
    // In a real app:
    // const { data } = await supabase.from('startups').select('*');
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockStartups;
  },
  
  getInvestors: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockInvestors;
  },

  getAuditLogs: async () => {
    // Only accessible by admin in real RLS policies
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockLogs;
  },

  deleteUser: async (id: string) => {
    console.log(`Deleting user ${id}`);
    // In a real app:
    // await supabase.auth.admin.deleteUser(id);
    return { error: null };
  }
};