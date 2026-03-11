import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Wallet, Info, Activity, ShieldCheck, PieChart, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const AccountSummary = () => {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAccountData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/account');
        setAccount(response.data);
      } catch (err) {
        setError('Server timeout: Unable to load account details. This happens during a traffic surge (DoS).');
      } finally {
        setLoading(false);
      }
    };

    fetchAccountData();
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
          <h2>Error Loading Account</h2>
        </div>
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Account Summary</h1>
          <p className="text-sm text-slate-500 mt-1">Detailed information and settings for your accounts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="bg-slate-50 border-b border-slate-100 flex flex-row items-center justify-between py-4">
               <div className="flex items-center gap-2">
                 <Wallet size={20} className="text-banking-primary" />
                 <CardTitle className="text-base text-banking-primary">Primary Checking</CardTitle>
               </div>
               <Badge variant="success">Active</Badge>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                   <p className="text-sm font-medium text-slate-500 mb-1">Available Balance</p>
                   <p className="text-3xl font-bold text-slate-900">
                     ${account?.balance?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                   </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">Account Holder</p>
                  <p className="text-lg font-medium text-slate-800">{account?.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">Account Number</p>
                  <p className="text-base font-mono text-slate-700 bg-slate-50 py-1 max-w-[150px] inline-block rounded">**** **** 4291</p>
                </div>
                <div>
                   <p className="text-sm font-medium text-slate-500 mb-1">Routing Number</p>
                   <p className="text-base font-mono text-slate-700 bg-slate-50 py-1 max-w-[120px] inline-block rounded">122000661</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
               <CardTitle className="text-base flex items-center gap-2">
                 <ShieldCheck size={18} className="text-slate-400" /> Security & Limits
               </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
               <div className="space-y-4">
                 <div className="flex items-center justify-between py-3 border-b border-slate-100">
                   <div>
                     <p className="font-medium text-sm text-slate-800">Daily Transfer Limit</p>
                     <p className="text-xs text-slate-500">Maximum amount you can send per day</p>
                   </div>
                   <p className="font-semibold text-sm text-slate-900">$10,000.00</p>
                 </div>
                 <div className="flex items-center justify-between py-3 border-b border-slate-100">
                   <div>
                     <p className="font-medium text-sm text-slate-800">ATM Withdrawal Limit</p>
                     <p className="text-xs text-slate-500">Maximum cash withdrawal per day</p>
                   </div>
                   <p className="font-semibold text-sm text-slate-900">$1,000.00</p>
                 </div>
                 <div className="flex items-center justify-between py-3">
                   <div>
                     <p className="font-medium text-sm text-slate-800">Overdraft Protection</p>
                     <p className="text-xs text-slate-500">Automatically cover insufficient funds</p>
                   </div>
                   <Badge variant="default">Enabled</Badge>
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
           <Card>
             <CardHeader>
               <CardTitle className="text-base flex items-center gap-2">
                 <PieChart size={18} className="text-slate-400" /> Account Insights
               </CardTitle>
             </CardHeader>
             <CardContent className="pt-0">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Interest Earned YTD</p>
                    <p className="text-lg font-bold text-green-600">+$14.05</p>
                  </div>
                </div>
                <div className="text-xs text-slate-500 mt-2 pt-4 border-t border-slate-100">
                  Current APY: <span className="font-semibold text-slate-700">0.05%</span>
                </div>
             </CardContent>
           </Card>

           <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 text-sm">
             <div className="flex items-start gap-3">
               <Info size={20} className="text-banking-primary shrink-0 mt-0.5" />
               <div>
                 <p className="font-semibold text-banking-primary mb-1">Did you know?</p>
                 <p className="text-blue-800/80 leading-relaxed">
                   You can easily download your monthly statements in PDF format from the Statements tab on the left sidebar.
                 </p>
               </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default AccountSummary;
