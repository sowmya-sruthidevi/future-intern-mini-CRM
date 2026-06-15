import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import api from '../lib/api';
import toast from 'react-hot-toast';

export default function ContactPublic() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!form.name || !form.email) return toast.error('Name and email required');
    setLoading(true);
    try { await api.post('/contact', form); setSent(true); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed to send'); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-primary-50 to-primary-100 p-4">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass w-full max-w-lg p-8">
        <h1 className="text-2xl font-bold">Get in touch</h1>
        <p className="text-slate-400 text-sm mb-6">Tell us about your project — we'll respond shortly.</p>
        {sent ? (
          <div className="p-6 text-center">
            <div className="text-emerald-600 text-lg font-semibold">Thanks! 🎉</div>
            <p className="text-primary-600 text-sm mt-2">Your message has been received.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input className="input" placeholder="Name *" value={form.name} onChange={set('name')} />
            <input className="input" type="email" placeholder="Email *" value={form.email} onChange={set('email')} />
            <input className="input" placeholder="Phone" value={form.phone} onChange={set('phone')} />
            <input className="input" placeholder="Company" value={form.company} onChange={set('company')} />
            <textarea className="input md:col-span-2" rows={4} placeholder="How can we help?" value={form.message} onChange={set('message')} />
            <button className="btn-primary md:col-span-2 justify-center" disabled={loading}>
              <FiSend /> {loading ? 'Sending…' : 'Send'}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
