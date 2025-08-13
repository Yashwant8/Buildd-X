import React, {useState} from 'react';
import axios from 'axios';

export default function Login({onLogin}){
  const [u, setU] = useState('admin');
  const [p, setP] = useState('admin123');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/auth/login', { username: u, password: p });
      onLogin(res.data.token);
    } catch (err) {
      const status = err?.response?.status;
      const serverMsg = err?.response?.data?.message;
      if (status === 401) {
        setMsg(serverMsg || 'Invalid credentials');
      } else if (status === 500) {
        setMsg(serverMsg || 'Server error. Check backend configuration.');
      } else if (err?.request && !err?.response) {
        setMsg('No response from server. Is the backend running on http://localhost:5000?');
      } else {
        setMsg(serverMsg || err.message || 'Login failed');
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="max-w-md bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Admin Login</h3>
      <form onSubmit={submit} className="space-y-2">
        <input value={u} onChange={e=>setU(e.target.value)} type="text" placeholder="Username" required autoComplete="username" className="w-full border p-2 rounded" />
        <input value={p} onChange={e=>setP(e.target.value)} type="password" placeholder="Password" required autoComplete="current-password" className="w-full border p-2 rounded" />
        <button type="submit" disabled={loading} className="px-3 py-2 bg-green-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed">{loading ? 'Logging in...' : 'Login'}</button>
        {msg && <div className="text-sm mt-2" role="alert" aria-live="polite">{msg}</div>}
      </form>
    </div>
  );
}
