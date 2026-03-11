import React, { useState } from 'react';
import { Building2, Lock, User, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';

const Login = ({ setIsAuthenticated }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        username,
        password
      });

      if (response.data.success) {
        setIsAuthenticated(true);
      }
    } catch (err) {
      // During a DoS attack, the request will fail or timeout
      setError('Connection failed or timed out. System may be overloaded.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Decorative Blob */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-banking-primary rounded-full opacity-[0.03] blur-3xl pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center flex-col items-center">
          <div className="bg-banking-primary p-3 rounded-2xl shadow-lg mb-4">
             <Building2 className="h-10 w-10 text-white" />
          </div>
          <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-slate-900">
            SecureBank
          </h2>
          <p className="mt-2 text-center text-sm text-slate-500">
            Secure your financial future
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Card className="px-4 py-8 sm:px-10">
          <CardContent className="p-0">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg relative text-sm" role="alert">
                  <span className="block sm:inline">{error}</span>
                </div>
              )}
              
              <div>
                <Input
                  id="username"
                  label="Username or Email"
                  type="text"
                  required
                  placeholder="name@example.com"
                  icon={User}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div>
                <Input
                  id="password"
                  label="Password"
                  type="password"
                  required
                  placeholder="••••••••"
                  icon={Lock}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-banking-primary focus:ring-banking-primary border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-banking-primary hover:text-blue-800">
                    Forgot your password?
                  </a>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth={true}
                isLoading={loading}
                className="py-3"
              >
                Sign in securely
              </Button>
            </form>

            <div className="mt-8 flex justify-center items-center gap-2 text-xs text-slate-500 bg-slate-50 py-3 rounded-lg border border-slate-100">
              <ShieldCheck size={16} className="text-banking-accent" />
              <span>256-bit Bank-grade Encryption</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
