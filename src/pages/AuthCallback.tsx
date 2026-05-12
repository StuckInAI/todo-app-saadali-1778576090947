import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

export default function AuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get('code');
      const error = searchParams.get('error');
      const errorDescription = searchParams.get('error_description');

      if (error) {
        navigate(`/auth/oauth-complete?error=${error}&error_description=${errorDescription || ''}`);
        return;
      }

      if (code) {
        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
        if (exchangeError) {
          navigate(`/auth/oauth-complete?error=${exchangeError.message}`);
        } else {
          navigate('/auth/oauth-complete?ok=1');
        }
      } else {
        navigate('/');
      }
    };

    handleCallback();
  }, [navigate, searchParams]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <p>Completing sign in...</p>
    </div>
  );
}