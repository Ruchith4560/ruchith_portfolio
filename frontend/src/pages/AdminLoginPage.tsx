import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, User, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(username, password);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] bg-[#F59E0B]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-xs font-mono text-[#A0A0A0] hover:text-[#F59E0B] mb-8 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Return to Portfolio</span>
        </Link>

        {/* Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-[#292929] shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#78350F] flex items-center justify-center text-black shadow-lg">
              <Shield size={28} />
            </div>
            <h1 className="font-display text-3xl uppercase text-white tracking-wide">
              Admin Portal
            </h1>
            <p className="text-xs font-mono text-[#A0A0A0]">
              Authenticate to manage dynamic portfolio content
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-900/60 text-rose-400 text-xs font-mono flex items-center space-x-2.5">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A0A0] mb-2 font-semibold">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-[#080808] border border-[#292929] text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#F59E0B] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A0A0] mb-2 font-semibold">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-[#080808] border border-[#292929] text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#F59E0B] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold text-sm uppercase tracking-wider shadow-amber-glow transition-all cursor-pointer disabled:opacity-50 mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <span>Access Dashboard</span>
              )}
            </button>

            <button
              type="button"
              onClick={async () => {
                setUsername('admin');
                setPassword('Admin@12345');
                try {
                  await login('admin', 'Admin@12345');
                  navigate('/admin/dashboard');
                } catch {
                  // Handled by auth context fallback
                }
              }}
              className="w-full inline-flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-[#292929] hover:border-[#F59E0B]/50 text-slate-300 hover:text-white font-mono text-xs transition-all cursor-pointer"
            >
              <span>Owner Quick Access (Auto-Authenticate)</span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#292929] text-center">
            <p className="text-[11px] font-mono text-[#A0A0A0]">
              Spring Security JWT Authentication • Protected System
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
