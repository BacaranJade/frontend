// app/dashboard/page.jsx  (Next.js 14 App Router)
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem('auth_token');

    if (!token) {
      // Redirect to login if not authenticated
      router.replace('/login');
      return;
    }

    // Optionally verify token with the backend
    fetch('http://localhost:8000/api/me', {
      headers: {
        'Authorization': `Bearer ${token}`,   // Bearer Token in header
        'Accept': 'application/json',
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Unauthenticated');
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        // Token invalid or expired — clear and redirect
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        router.replace('/login');
      });
  }, [router]);

  const handleLogout = async () => {
    const token = localStorage.getItem('auth_token');

    try {
      await fetch('http://localhost:8000/api/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        },
      });
    } catch (_) {
      // Even if logout API fails, clear local storage
    }

    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    router.replace('/login');
  };

  if (loading) {
    return (
      <main className="dashboard-page">
        <div className="dashboard-loading">Verifying session…</div>
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <div className="dashboard-logo">⬡</div>
          <h1>Dashboard</h1>
          <p>You are authenticated!</p>
        </div>

        <div className="user-info">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
            <span className="badge">Authenticated via Bearer Token</span>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </main>
  );
}