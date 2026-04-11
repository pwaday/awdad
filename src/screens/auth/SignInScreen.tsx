import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, Mail, Lock, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';
import StatusBar from '../../components/layout/StatusBar';
import { useAuthStore } from '../../store/useAuthStore';

export default function SignInScreen() {
  const navigate = useNavigate();
  const signIn = useAuthStore((s) => s.signIn);
  const error = useAuthStore((s) => s.error);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    const ok = await signIn(email, password);
    setLoading(false);
    if (ok) {
      navigate('/welcome');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col bg-gradient-to-b from-green-primary to-teal"
    >
      <StatusBar dark />

      <div className="flex-1 flex flex-col px-6 pt-10 pb-8">
        {/* Header */}
        <motion.div
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center mb-10"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center mb-4">
            <Sprout size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
          <p className="text-sm text-white/80">Sign in to your Verdant account</p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-white/90 mb-1.5 block">
              Email
            </label>
            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/60"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-white placeholder:text-white/50 outline-none focus:border-white/60 transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-white/90 mb-1.5 block">
              Password
            </label>
            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/60"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full h-12 pl-11 pr-11 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-white placeholder:text-white/50 outline-none focus:border-white/60 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white/90 w-8 h-8 flex items-center justify-center"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 p-3 rounded-xl bg-danger/20 border border-danger/40 backdrop-blur-sm"
            >
              <AlertCircle size={16} className="text-white flex-shrink-0 mt-0.5" />
              <p className="text-xs text-white leading-snug">{error}</p>
            </motion.div>
          )}

          {/* Sign In Button */}
          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="mt-2 h-13 rounded-xl bg-white text-green-primary font-semibold text-base flex items-center justify-center gap-2 shadow-lg disabled:opacity-70 transition-opacity"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </motion.button>
        </motion.form>

        {/* Admin credentials hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-auto pt-6"
        >
          <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70 mb-2">
              Admin demo credentials
            </p>
            <div className="flex flex-col gap-1 font-mono">
              <p className="text-xs text-white/90">admin@verdant.app</p>
              <p className="text-xs text-white/90">Verdant@2026</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmail('admin@verdant.app');
                setPassword('Verdant@2026');
              }}
              className="mt-3 text-[11px] font-semibold text-white underline underline-offset-2"
            >
              Fill credentials
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
