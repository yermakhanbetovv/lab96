import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth(); const nav = useNavigate();
  const onSubmit = async (e: FormEvent) => { e.preventDefault(); try { await login(identity.includes('@') ? { email: identity, password } : { username: identity, password }); nav('/'); } catch { setError('Login failed'); } };
  return <form className="form" onSubmit={onSubmit}><h2>Login</h2>{error && <p className="error">{error}</p>}<input placeholder="username or email" value={identity} onChange={(e)=>setIdentity(e.target.value)} required/><input type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)} required/><button>Login</button></form>;
}
