'use client'

import { useEffect, useState } from 'react';
import { auth } from '../db/firebase';
import { useRouter } from 'next/navigation';
import Head from 'next/head';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser({
          name: currentUser.displayName || 'Pengguna',
          email: currentUser.email,
          photoUrl: currentUser.photoURL || '/default-avatar.png'
        });
      } else {
        router.push('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      router.push('/login');
    } catch (error) {
      console.error('Error saat logout:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-xl">Memuat data...</div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Dashboard - Lasguard Gym</title>
      </Head>

      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center">
                <span className="text-xl font-bold text-orange-600">LASGUARD GYM</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
              >
                Keluar
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white shadow rounded-lg overflow-hidden">
            {/* Profile Section */}
            <div className="px-6 py-8 border-b border-gray-200">
              <div className="flex items-center space-x-6">
                
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                  <p className="text-gray-600">{user.email}</p>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-orange-800">Membership</h3>
                <p className="text-gray-600 mt-1">Aktif</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-orange-800">Sesi Latihan</h3>
                <p className="text-gray-600 mt-1">12 sesi bulan ini</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-orange-800">Poin</h3>
                <p className="text-gray-600 mt-1">1,250 poin</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="px-6 py-6 border-t border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Menu Cepat</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <a href="/schedule" className="bg-white hover:bg-gray-50 border border-gray-200 rounded-md p-4 text-center">
                  <div className="text-orange-600 font-medium">Jadwal</div>
                </a>
                <a href="/workout" className="bg-white hover:bg-gray-50 border border-gray-200 rounded-md p-4 text-center">
                  <div className="text-orange-600 font-medium">Latihan</div>
                </a>
                <a href="/nutrition" className="bg-white hover:bg-gray-50 border border-gray-200 rounded-md p-4 text-center">
                  <div className="text-orange-600 font-medium">Nutrisi</div>
                </a>
                <a href="/profile" className="bg-white hover:bg-gray-50 border border-gray-200 rounded-md p-4 text-center">
                  <div className="text-orange-600 font-medium">Profil</div>
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}