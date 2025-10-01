import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Login: React.FC = () => {
  const { login, loading } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await login(username, password);
    nav('/feed');
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl mb-4">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input required value={username} onChange={e => setUsername(e.target.value)} placeholder="username" className="w-full p-2 border rounded"/>
        <input required value={password} type="password" onChange={e => setPassword(e.target.value)} placeholder="password" className="w-full p-2 border rounded"/>
        <button disabled={loading} className="w-full p-2 bg-blue-600 text-white rounded">{loading ? 'Logging...' : 'Login'}</button>
      </form>
    </div>
  );
};
