import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SparklesIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';

type AuthPageProps = {
  variant?: 'login' | 'signup';
};

const AuthPage: React.FC<AuthPageProps> = ({ variant = 'login' }) => {
  const { user, loading, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, loading, navigate]);

  const handleGoogle = async () => {
    setBusy(true);
    setError(null);
    try {
      await signInWithGoogle();
      navigate('/dashboard', { replace: true });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Sign in failed. Check Firebase config and authorized domains.';
      setError(message);
    } finally {
      setBusy(false);
    }
  };

  const title = variant === 'signup' ? 'Create your account' : 'Welcome back';
  const subtitle =
    variant === 'signup'
      ? 'Sign in with Google to start creating viral videos.'
      : 'Sign in with Google to continue.';

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-morphism rounded-2xl p-8 border border-white/10"
      >
        <div className="flex justify-center mb-6">
          <SparklesIcon className="h-12 w-12 text-electric-purple" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-space text-center gradient-text mb-2">{title}</h1>
        <p className="text-center text-gray-400 text-sm mb-8">{subtitle}</p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm text-center">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogle}
          disabled={busy || loading}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white text-deep-black font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          {busy ? 'Signing in…' : 'Continue with Google'}
        </button>

        <p className="mt-8 text-center text-sm text-gray-500">
          <Link to="/" className="text-electric-purple hover:underline">
            ← Back to home
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default AuthPage;
