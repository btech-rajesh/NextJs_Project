'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  userId: string;
  email: string;
  fullname?: string;
  profileImage?: string; // optional for profile picture
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string; profileImage?: string } | null>(null);

  useEffect(() => {
    const token = Cookies.get('token');

    if (!token) {
      router.push('/site/login');
      return;
    }

    try {
      const decoded: DecodedToken = jwtDecode(token);
      setUser({
        name: decoded.fullname || 'User',
        email: decoded.email,
        profileImage: decoded.profileImage || '/default-profile.png',
      });
    } catch (err) {
      console.error('Invalid token', err);
      router.push('/site/login');
    }
  }, [router]);

  const handleLogout = () => {
    Cookies.remove('token');
    localStorage.removeItem('user');
    router.push('/site/login');
  };

  const handleEditProfile = () => {
    router.push('/component/profileEdit'); // Navigate to your edit profile page
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-100 p-6 flex flex-col justify-between">
        <div>
          <div className="flex flex-col items-center mb-6">
           
            <h2 className="text-lg font-bold">{user.name}</h2>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
          <button
            onClick={handleEditProfile}
            className="w-full bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600"
          >
            Edit Profile
          </button>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <div className="border p-4 rounded shadow">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          {/* Here you can add more dashboard content or chat links */}
        </div>
      </div>
    </div>
  );
}
