import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function AuthOAuthComplete() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const ok = searchParams.get('ok');
    const error = searchParams.get('error');

    if (window.opener) {
      window.opener.postMessage(
        {
          type: 'summon-supabase-auth-popup-done',
          ok: ok === '1',
          error: error || undefined,
        },
        window.location.origin
      );
      window.opener.focus();
      window.close();
    } else {
      if (ok === '1') {
        navigate('/');
      } else {
        navigate('/?error=' + (error || 'unknown'));
      }
    }
  }, [navigate, searchParams]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <p>Completing authentication...</p>
    </div>
  );
}