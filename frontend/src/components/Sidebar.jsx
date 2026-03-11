import React from 'react';
import { NavLink } from 'react-router-dom';
import { Building2, LayoutDashboard, Wallet, History, Send, FileText, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Accounts', path: '/account', icon: Wallet },
    { name: 'Transactions', path: '/transactions', icon: History },
    { name: 'Send Money', path: '/transfer', icon: Send },
    { name: 'Statements', path: '#', icon: FileText },
    { name: 'Support', path: '/support', icon: HelpCircle },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-10 hidden md:flex flex-col">
      <div className="flex items-center gap-3 px-6 h-16 border-b border-slate-100">
        <div className="bg-banking-primary text-white p-1.5 rounded-lg">
          <Building2 size={24} />
        </div>
        <span className="font-bold text-xl text-slate-800 tracking-tight">SecureBank</span>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive && item.path !== '#'
                    ? 'bg-blue-50 text-banking-primary'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className={isActive && item.path !== '#' ? 'text-banking-primary' : 'text-slate-400'} />
                  {item.name}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">System Status</p>
          <div className="flex items-center gap-2 text-sm text-green-700">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            All systems operational
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
