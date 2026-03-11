import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, LayoutDashboard, Wallet, History, Send, HelpCircle, LogOut, Menu } from 'lucide-react';

const Navbar = ({ setIsAuthenticated }) => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Account Summary', path: '/account', icon: <Wallet size={20} /> },
    { name: 'Transactions', path: '/transactions', icon: <History size={20} /> },
    { name: 'Transfer', path: '/transfer', icon: <Send size={20} /> },
    { name: 'Support', path: '/support', icon: <HelpCircle size={20} /> },
  ];

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <nav className="bg-banking-secondary text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <Building2 className="text-banking-accent" size={28} />
              <span className="font-bold text-xl tracking-tight">SecureBank</span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`${
                        isActive
                          ? 'bg-banking-primary text-white'
                          : 'text-gray-300 hover:bg-banking-primary hover:bg-opacity-75 hover:text-white'
                      } px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors duration-200`}
                    >
                      {item.icon}
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <button
              onClick={handleLogout}
              className="text-gray-300 hover:text-white flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-red-600 hover:bg-opacity-80"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button className="bg-banking-secondary p-2 rounded-md text-gray-400 hover:text-white hover:bg-banking-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-banking-secondary focus:ring-white">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
