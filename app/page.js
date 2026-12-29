'use client';
import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({ name: '', phone: '', city: '', issue: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ maxWidth: 480, margin: '80px auto', padding: 24, textAlign: 'center' }}>
        <h1>Got it! We’ll call you in the next 15 minutes.</h1>
        <p>A local tech is reviewing your request right now.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', padding: 24 }}>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Garage Door Stuck or Broken?</h1>
      <p style={{ color: '#475569', marginBottom: 24 }}>Same-day service in Fort Lauderdale, Rochester, Atlanta area and more. Real techs, not call centers.</p>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <input required placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={inputStyle} />
        <input required type="tel" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} style={inputStyle} />
        <input required placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} style={inputStyle} />
        <select required value={form.issue} onChange={e => setForm({...form, issue: e.target.value})} style={inputStyle}>
          <option value="">What’s wrong?</option>
          <option>Won’t open/close</option>
          <option>Spring broken</option>
          <option>Opener issues</option>
          <option>Other</option>
        </select>
        <button type="submit" style={{ background: '#0f172a', color: 'white', padding: 14, border: 'none', borderRadius: 8, fontSize: 16, cursor: 'pointer' }}>
          Get a Tech Now
        </button>
      </form>
    </div>
  );
}

const inputStyle = { padding: 12, border: '1px solid #cbd5e1', borderRadius: 8, fontSize: 16 };
