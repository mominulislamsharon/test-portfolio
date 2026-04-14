'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSendMessageMutation } from '@/redux/features/messageApi';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sendMessage, { isLoading }] = useSendMessageMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields');
      return;
    }
    try {
      await sendMessage(form).unwrap();
      toast.success('Message sent! I\'ll get back to you soon.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try again.');
    }
  };

  const inputStyle = {
    padding: '12px 16px', borderRadius: 10, width: '100%',
    background: 'var(--elevated)', border: '1px solid var(--border)',
    color: 'var(--text)', fontFamily: 'DM Sans, sans-serif', fontSize: 14,
    outline: 'none', transition: 'border-color 0.2s',
  };

  return (
    <section style={{ padding: '0 0 60px', maxWidth: 900, margin: '0 auto', paddingLeft: 24, paddingRight: 24, position: 'relative', zIndex: 1 }}>
      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: 'var(--violet)', textTransform: 'uppercase', marginBottom: 8 }}>contact</p>
      <h2 style={{
        fontSize: 28, fontWeight: 800, letterSpacing: -1, marginBottom: 36,
        background: 'linear-gradient(135deg,#F1F5F9,#C4B5FD)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>Let's Work Together</h2>

      <div style={{
        padding: 40, borderRadius: 20,
        background: 'var(--surface)', border: '1px solid var(--border)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(circle at 50% 0%,rgba(124,58,237,0.1),transparent 60%)',
        }} />
        <h3 style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, marginBottom: 8 }}>Get In Touch</h3>
        <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 28, maxWidth: 400 }}>
          I'm currently open to new opportunities. Drop me a message and I'll get back within 24 hours.
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 440 }}>
          <input
            style={inputStyle}
            placeholder="Your name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            onFocus={e => (e.target.style.borderColor = 'rgba(124,58,237,0.5)')}
            onBlur={e => (e.target.style.borderColor = 'var(--border)')}
          />
          <input
            style={inputStyle}
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            onFocus={e => (e.target.style.borderColor = 'rgba(124,58,237,0.5)')}
            onBlur={e => (e.target.style.borderColor = 'var(--border)')}
          />
          <textarea
            style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
            placeholder="Your message"
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
            onFocus={e => (e.target.style.borderColor = 'rgba(124,58,237,0.5)')}
            onBlur={e => (e.target.style.borderColor = 'var(--border)')}
          />
          <button type="submit" disabled={isLoading} style={{
            padding: 13, borderRadius: 10, fontSize: 14, fontWeight: 700,
            background: isLoading ? '#4B5563' : 'var(--violet)',
            color: '#fff', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer',
            transition: 'all 0.25s',
          }}>
            {isLoading ? 'Sending...' : 'Send Message →'}
          </button>
        </form>
      </div>
    </section>
  );
}
