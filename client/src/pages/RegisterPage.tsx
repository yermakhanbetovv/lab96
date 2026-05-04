import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth(); const nav = useNavigate(); const [error, setError] = useState('');
  const [form, setForm] = useState({ username: '', displayName: '', email: '', password: '', avatar: null as File | null });
  const submit = async (e: FormEvent) => { e.preventDefault(); const fd = new FormData(); Object.entries(form).forEach(([k,v])=>{ if(v) fd.append(k,v as string | Blob); }); try { await register(fd); nav('/'); } catch { setError('Registration failed'); } };
  return <form className="form" onSubmit={submit}><h2>Register</h2>{error && <p className="error">{error}</p>}
  {['username','displayName','email','password'].map((f)=><input key={f} type={f==='password'?'password':'text'} placeholder={f} value={(form as any)[f]} onChange={(e)=>setForm({...form,[f]:e.target.value})} required />)}
  <input type="file" accept="image/*" onChange={(e)=>setForm({...form,avatar:e.target.files?.[0]||null})}/><button>Register</button></form>;
}
