import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layouts/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AccountSummary from './pages/AccountSummary';
import TransactionHistory from './pages/TransactionHistory';
import TransferMoney from './pages/TransferMoney';
import Support from './pages/Support';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <Login setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/dashboard" />} />
        
        {/* Authenticated Routes wrapped in Professional Layout */}
        <Route 
          path="/*" 
          element={
            isAuthenticated ? (
              <Layout setIsAuthenticated={setIsAuthenticated}>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/account" element={<AccountSummary />} />
                  <Route path="/transactions" element={<TransactionHistory />} />
                  <Route path="/transfer" element={<TransferMoney />} />
                  <Route path="/support" element={<Support />} />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </Layout>
            ) : (
               <Navigate to="/login" />
            )
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
