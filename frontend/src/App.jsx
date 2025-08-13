import React, {useState} from 'react';
import Form from './components/Form';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">BUILD-X Gym</h1>
      {!token ? (
        <>
          <Form />
          <div className="mt-8"><Login onLogin={(t)=>{setToken(t); localStorage.setItem('token', t)}} /></div>
        </>
      ) : (
        <Dashboard token={token} onLogout={()=>{setToken(null); localStorage.removeItem('token')}} />
      )}
    </div>
  );
}
