import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowRight, ArrowUpRight, ArrowDownRight, Activity, Wallet, CreditCard, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const Dashboard = () => {
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [accRes, txRes] = await Promise.all([
          axios.get('http://localhost:5000/api/account'),
          axios.get('http://localhost:5000/api/transactions')
        ]);
        setAccount(accRes.data);
        setTransactions(txRes.data.slice(0, 3)); // Only show latest 3 on dashboard
      } catch (err) {
        setError('System Timeout: Unable to load dashboard. The network may be experiencing a denial of service attack.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
     return (
       <div className="flex h-64 items-center justify-center">
          <div className="spinner"></div>
       </div>
     );
  }

  if (error) {
     return (
       <div className="bg-red-50 border-l-4 border-banking-danger p-6 rounded-lg shadow-sm">
          <div className="flex items-center gap-3 text-banking-danger font-bold mb-2">
            <Activity size={24} />
            <h2>System Outage Detected</h2>
          </div>
          <p className="text-red-700">{error}</p>
       </div>
     );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back, {account?.name}</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500 bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-200">
           <Activity size={16} className="text-banking-accent" />
           System Online
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Balance Card - Spans 2 cols on lg */}
        <div className="lg:col-span-2">
          <Card className="h-full bg-gradient-to-br from-banking-primary to-blue-900 border-none text-white overflow-hidden relative">
            {/* Decorative background vectors */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-64 h-64 rounded-full bg-white opacity-5 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-40 h-40 rounded-full bg-banking-accent opacity-10 blur-xl"></div>
            
            <CardContent className="p-8 h-full flex flex-col justify-between relative z-10">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-sm font-medium mb-1">Total Available Balance</p>
                  <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
                    ${account?.balance?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </h2>
                </div>
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                  <Wallet className="text-white" size={28} />
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-between">
                <div>
                  <p className="text-xs text-blue-200">Account Number</p>
                  <p className="font-mono text-sm tracking-widest mt-0.5">**** 4291</p>
                </div>
                <div className="flex gap-3">
                  <Link to="/transfer">
                    <Button variant="secondary" className="bg-white text-banking-primary border-none hover:bg-blue-50">
                      Send Money
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions / Cards */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <CreditCard size={18} className="text-slate-400" />
                Linked Cards
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
               <div className="bg-slate-900 text-white p-4 rounded-lg relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
                 <div className="absolute right-[-10%] top-[-10%] w-24 h-24 bg-white opacity-5 rounded-full"></div>
                 <div className="flex justify-between items-center mb-6">
                   <span className="font-semibold text-sm">SecureBank Platinum</span>
                   <span className="font-bold italic">VISA</span>
                 </div>
                 <div className="flex justify-between items-end">
                    <span className="font-mono text-xs tracking-widest text-slate-300">**** 8824</span>
                    <span className="text-xs text-slate-400">09/28</span>
                 </div>
               </div>
               
               <div className="mt-4 grid grid-cols-2 gap-3">
                  <Link to="/transfer" className="flex flex-col items-center justify-center p-3 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-banking-primary transition-colors border border-slate-100">
                    <ArrowUpRight size={20} className="mb-1" />
                    <span className="text-xs font-medium">Transfer</span>
                  </Link>
                  <button className="flex flex-col items-center justify-center p-3 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-banking-primary transition-colors border border-slate-100">
                    <ArrowDownRight size={20} className="mb-1" />
                    <span className="text-xs font-medium">Request</span>
                  </button>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Transactions Section */}
      <h2 className="text-lg font-semibold text-slate-800 mt-8 mb-4">Recent Activity</h2>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 bg-slate-50 uppercase border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-medium">Transaction</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length > 0 ? (
                transactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${tx.type === 'deposit' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600'}`}>
                          {tx.type === 'deposit' ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{tx.description}</p>
                          <p className="text-xs text-slate-500 capitalize">{tx.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`font-semibold ${tx.type === 'deposit' ? 'text-green-600' : 'text-slate-900'}`}>
                        {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="px-6 py-8 text-center text-slate-500">
                    No recent activity found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 text-center">
          <Link to="/transactions" className="text-sm font-medium text-banking-primary hover:text-blue-800 flex items-center justify-center gap-1">
            View all transactions <ArrowRight size={16} />
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
