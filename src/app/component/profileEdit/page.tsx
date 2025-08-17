'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

interface DecodedToken {
  userId: string;
  email: string;
  fullname?: string;

}

export default function EditProfile() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = Cookies.get('token');
    if (!token) {
      router.push('/site/login');
      return;
    }

    try {
      const decoded: DecodedToken = jwtDecode(token);
      setUser({
        id: decoded.userId,
        name: decoded.fullname || '',
        email: decoded.email,
      });
      setName(decoded.fullname || '');
      setEmail(decoded.email);
    } catch (err) {
      console.error('Invalid token', err);
      // If token is invalid, you can also redirect to login here
      // router.push('/site/login');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) {
      setError('User not loaded yet.');
      return;
    }

    setLoading(true);
    setError('');

    // Get the token right before the API call
    const token = Cookies.get('token');
    if (!token) {
      setError('Authentication token not found.');
      setLoading(false);
      return;
    }

    try {
      // The key fix is here: pass the token in the Authorization header
      const res = await axios.put(
        `/api/users/${user.id}`,
        { name, email }, { withCredentials: true }
        
         
        
      );

      // Update localStorage
      localStorage.setItem('user', JSON.stringify(res.data.user));

      router.push('/component/dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border p-2 rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
  );
}
