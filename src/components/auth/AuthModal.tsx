import { useState } from 'react';
import { X, Github, Mail } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Provider } from '@supabase/supabase-js';
import styles from './AuthModal.module.css';

type AuthModalProps = {
  onClose: () => void;
  onSuccess: () => void;
};

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setError('Check your email for the confirmation link!');
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: Provider) => {
    setError('');
    setLoading(true);

    try {
      const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: siteUrl + '/auth/callback',
          skipBrowserRedirect: true,
        },
      });

      if (error) throw error;

      if (data?.url) {
        const popup = window.open(
          data.url,
          'supabase_oauth',
          'popup=yes,width=560,height=720,menubar=no,toolbar=no,scrollbars=yes,resizable=yes,status=no'
        );

        const handleMessage = (event: MessageEvent) => {
          if (event.origin !== window.location.origin) return;
          if (event.data?.type === 'summon-supabase-auth-popup-done') {
            window.removeEventListener('message', handleMessage);
            if (event.data.ok) {
              setTimeout(() => {
                window.location.reload();
              }, 500);
            } else {
              setError(event.data.error || 'OAuth authentication failed');
              setLoading(false);
            }
          }
        };

        window.addEventListener('message', handleMessage);

        const checkClosed = setInterval(() => {
          if (popup?.closed) {
            clearInterval(checkClosed);
            window.removeEventListener('message', handleMessage);
            setLoading(false);
          }
        }, 500);
      }
    } catch (err: any) {
      setError(err.message || 'OAuth failed');
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          <X size={24} />
        </button>

        <h2 className={styles.title}>
          {mode === 'signin' ? 'Sign In' : 'Sign Up'}
        </h2>

        {error && (
          <div className={error.includes('Check your email') ? styles.success : styles.error}>
            {error}
          </div>
        )}

        <div className={styles.oauthButtons}>
          <button
            className={styles.oauthButton}
            onClick={() => handleOAuth('github')}
            disabled={loading}
          >
            <Github size={20} />
            Continue with GitHub
          </button>
          <button
            className={styles.oauthButton}
            onClick={() => handleOAuth('google')}
            disabled={loading}
          >
            <Mail size={20} />
            Continue with Google
          </button>
        </div>

        <div className={styles.divider}>
          <span>or</span>
        </div>

        <form onSubmit={handleEmailAuth} className={styles.form}>
          <input
            type="email"
            className={styles.input}
            placeholder="Email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            disabled={loading}
            required
          />
          <input
            type="password"
            className={styles.input}
            placeholder="Password"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            disabled={loading}
            required
          />
          <button type="submit" className={styles.submitButton} disabled={loading}>
            {loading ? 'Loading...' : mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className={styles.toggle}>
          <button
            type="button"
            onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
            disabled={loading}
          >
            {mode === 'signin'
              ? "Don't have an account? Sign up"
              : 'Already have an account? Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
}
