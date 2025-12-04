import React, { useState } from 'react';
import { User } from '../types';
import { Zap } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Strict Google Email Check (Simulated)
    const googleEmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    
    if (!googleEmailRegex.test(email)) {
      setError('Access restricted to verified Google (@gmail.com) accounts only.');
      return;
    }

    if (password.length < 6) {
      setError('Invalid credentials.');
      return;
    }

    // Simulate successful auth
    onLogin({
      email,
      isAuthenticated: true
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-thunder-400 p-3 rounded-full shadow-lg shadow-thunder-400/30">
              <Zap className="w-10 h-10 text-white fill-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Hook Generator</h2>
          <p className="mt-2 text-slate-500">Sign in with your Google account to continue.</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label htmlFor="email-address" className="block text-sm font-medium text-slate-700 mb-1">
                Google Email Address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="relative block w-full rounded-lg border-0 py-3 px-4 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-thunder-500 sm:text-sm sm:leading-6 bg-slate-50"
                placeholder="you@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="relative block w-full rounded-lg border-0 py-3 px-4 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-thunder-500 sm:text-sm sm:leading-6 bg-slate-50"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded-md border border-red-100">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              className="group relative flex w-full justify-center rounded-lg bg-slate-900 px-3 py-3 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-all shadow-md"
            >
              Sign In to Start
            </button>
          </div>
        </form>
        
        <p className="text-center text-xs text-slate-400 mt-4">
          By signing in, you verify that you are using a legitimate Google account. Guest access is disabled.
        </p>
      </div>
    </div>
  );
};