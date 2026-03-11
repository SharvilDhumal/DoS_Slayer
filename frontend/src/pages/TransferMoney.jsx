import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Send, CheckCircle2, AlertCircle, Activity, Building, Hash, FileText } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const TransferMoney = () => {
  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState('');
  const [toAccount, setToAccount] = useState('');
  const [description, setDescription] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Fetch balance on load
  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/account');
        setBalance(response.data.balance);
      } catch (err) {
        setError('Warning: Cannot fetch current balance due to server timeout. Functionality may be impaired.');
      }
    };
    fetchBalance();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await axios.post('http://localhost:5000/api/transfer', {
        amount: parseFloat(amount),
        toAccount,
        description
      });

      if (response.data.success) {
        setSuccess(true);
        setBalance(response.data.newBalance);
        setAmount('');
        setToAccount('');
        setDescription('');
        
        // Hide success message automatically after 5 sec
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.message);
      } else {
        // Critical for DoS Demo where server just times out / drops connection
        setError('Transaction failed! Server timed out. The system is under heavy load (DoS simulation).');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Send Money</h1>
        <p className="text-sm text-slate-500 mt-1">Transfer funds securely to any external or internal account.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
           <Card className="h-full">
             <CardContent className="p-8">
               {success && (
                 <div className="mb-8 bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
                   <div className="bg-green-100 p-2 rounded-full">
                     <CheckCircle2 size={24} className="text-green-600" />
                   </div>
                   <div>
                     <h3 className="font-semibold">Transfer Successful</h3>
                     <p className="text-sm text-green-700">Your funds have been securely transferred and will arrive shortly.</p>
                   </div>
                 </div>
               )}

               {error && (
                 <div className="mb-8 bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
                   <div className="bg-red-100 p-2 rounded-full shrink-0">
                     <AlertCircle size={24} className="text-banking-danger" />
                   </div>
                   <div>
                     <h3 className="font-semibold">Transfer Failed</h3>
                     <p className="text-sm text-red-700">{error}</p>
                   </div>
                 </div>
               )}

               <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Account Selection Mockup */}
                  <div className="mb-8 pb-8 border-b border-slate-100">
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Transfer From</label>
                    <div className="flex items-center justify-between p-4 border border-banking-primary bg-blue-50/50 rounded-xl cursor-not-allowed">
                       <div className="flex items-center gap-4">
                         <div className="p-2 bg-white rounded-lg shadow-sm">
                           <Building size={20} className="text-banking-primary" />
                         </div>
                         <div>
                           <p className="font-semibold text-slate-900">Primary Checking</p>
                           <p className="text-xs text-slate-500 font-mono">**** 4291</p>
                         </div>
                       </div>
                       <p className="font-bold text-banking-primary">
                         ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                       </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <Input
                        id="toAccount"
                        label="Recipient Account Number"
                        icon={Hash}
                        required
                        placeholder="e.g., 9876543210"
                        value={toAccount}
                        onChange={(e) => setToAccount(e.target.value)}
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Amount ($)</label>
                      <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-slate-400 font-medium text-lg">$</span>
                          </div>
                          <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            required
                            className="block w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-banking-primary focus:border-transparent text-2xl font-semibold placeholder:text-slate-300 transition-colors"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                          />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                       <Input
                          id="description"
                          label="Transfer Reference (Optional)"
                          icon={FileText}
                          placeholder="What's this for?"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                       />
                    </div>
                  </div>

                  <div className="pt-4 mt-8 border-t border-slate-100">
                    <Button
                      type="submit"
                      disabled={loading || !amount || !toAccount}
                      isLoading={loading}
                      fullWidth={true}
                      className="py-4 text-base"
                    >
                      <Send size={18} className="mr-2" />
                      Send Money Securely
                    </Button>
                  </div>
               </form>
             </CardContent>
           </Card>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
           
           <Card className="bg-slate-900 border-none text-white">
              <CardContent className="p-6">
                 <h3 className="font-semibold mb-6 flex items-center gap-2 text-slate-200">
                    <Activity className="text-banking-accent" size={18} /> Daily Limits
                 </h3>
                 <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                         <span className="text-slate-400">Transfer Limit</span>
                         <span className="font-medium">$10,000.00</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5">
                         <div className="bg-banking-accent h-1.5 rounded-full" style={{ width: '15%' }}></div>
                      </div>
                      <p className="text-xs text-slate-500 mt-1.5 text-right">$8,500.00 remaining</p>
                    </div>
                 </div>
              </CardContent>
           </Card>

           <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
             <h4 className="font-semibold text-banking-primary text-sm mb-2">Security Notice</h4>
             <p className="text-xs text-blue-800/80 leading-relaxed mb-3">
                All transactions are protected by 256-bit encryption. Never share your passwords or OTPs. 
             </p>
             <p className="text-xs text-blue-800/80 leading-relaxed">
                If the platform experiences unusual delays, it may be mitigating a massive surge in automated traffic (DoS Defense).
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TransferMoney;
