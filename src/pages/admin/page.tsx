import { useEffect } from 'react';
import { useAdminAuth } from './hooks/useAdminAuth';
import AdminLogin from './components/AdminLogin';
import AdminOtp from './components/AdminOtp';
import AdminDashboard from './components/AdminDashboard';

export default function AdminPage() {
  const { step, email, sessionToken, loading, error, login, verifyOtp, logout, setError } = useAdminAuth();

  // Prevent indexing
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => { document.head.removeChild(meta); };
  }, []);

  if (step === 'login') {
    return (
      <AdminLogin
        onLogin={login}
        loading={loading}
        error={error}
      />
    );
  }

  if (step === 'otp') {
    return (
      <AdminOtp
        email={email}
        onVerify={verifyOtp}
        onBack={() => setError('')}
        loading={loading}
        error={error}
      />
    );
  }

  return (
    <AdminDashboard
      sessionToken={sessionToken!}
      email={email}
      onLogout={logout}
    />
  );
}
