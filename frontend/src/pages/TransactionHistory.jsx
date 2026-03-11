import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Download, Filter, Search, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/transactions');
        setTransactions(response.data);
      } catch (err) {
        setError('Server timeout: Unable to load transaction history. The server is not responding.');
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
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
          <h2>Error Loading Transactions</h2>
        </div>
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Transaction History</h1>
          <p className="text-sm text-slate-500 mt-1">Review your recent account activity and download statements.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
           <Button variant="secondary" className="flex items-center gap-2">
             <Filter size={16} /> Filter
           </Button>
           <Button variant="secondary" className="flex items-center gap-2">
             <Download size={16} /> Export CSV
           </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 py-4">
           <CardTitle className="text-base">All Transactions</CardTitle>
           <div className="relative max-w-sm w-full sm:w-64">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
               <Search size={16} className="text-slate-400" />
             </div>
             <input
               type="text"
               className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-banking-primary focus:border-transparent transition-colors"
               placeholder="Search descriptions..."
             />
           </div>
        </CardHeader>
        
        {transactions.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
             <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Search size={24} className="text-slate-400" />
             </div>
             <h3 className="text-lg font-medium text-slate-900">No transactions found</h3>
             <p className="text-sm text-slate-500 max-w-sm mx-auto mt-1">You haven't made any transactions yet, or your search didn't match any results.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs text-slate-500 bg-slate-50 uppercase border-b border-slate-100">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">Date</th>
                  <th scope="col" className="px-6 py-4 font-medium">Description</th>
                  <th scope="col" className="px-6 py-4 font-medium">Type</th>
                  <th scope="col" className="px-6 py-4 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full hidden sm:flex ${tx.type === 'deposit' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600'}`}>
                          {tx.type === 'deposit' ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                        </div>
                        <span className="font-medium text-slate-900 group-hover:text-banking-primary transition-colors">{tx.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={tx.type === 'deposit' ? 'success' : 'default'} className="capitalize border border-transparent">
                        {tx.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <span className={`font-semibold ${tx.type === 'deposit' ? 'text-green-600' : 'text-slate-900'}`}>
                         {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                       </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export default TransactionHistory;
