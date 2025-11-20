import React, { useState } from "react";

export default function JobModal({ job, onClose }){
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', resume:'', cover:'' });
  const [error, setError] = useState('');

  const onChange = (k,v) => setForm(f=>({...f,[k]:v}));

  const validate = () => {
    if(!form.name.trim()) return "Name required";
    if(!form.email.trim() || !form.email.includes("@")) return "Valid email required";
    if(!form.resume.trim()) return "Paste resume text or url";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if(v){ setError(v); return; }
    setError('');
    setSubmitting(true);

    try {
      // backend should accept this; if not available we simulate success
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ jobId: job.id, ...form })
      });
      if(!res.ok) throw new Error("Network");
      alert("Application submitted. Thanks.");
      onClose();
    } catch (err) {
      // if backend not ready, simulate success to keep dev forward
      alert("Application simulated (dev). Save and integrate backend later.");
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>

      <div className="relative max-w-2xl w-full glass p-6 rounded-xl z-50">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-300">✕</button>

        <h3 className="text-2xl font-semibold">{job.title}</h3>
        <div className="mt-2 text-sm text-slate-400">{job.team} • {job.location} • {job.level}</div>

        <p className="mt-4 text-slate-300">{job.description}</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input className="p-3 rounded bg-white/3" placeholder="Full name" value={form.name} onChange={e=>onChange('name', e.target.value)} />
            <input className="p-3 rounded bg-white/3" placeholder="Email" value={form.email} onChange={e=>onChange('email', e.target.value)} />
          </div>

          <textarea className="w-full p-3 rounded bg-white/3" rows="4" placeholder="Paste resume text or link" value={form.resume} onChange={e=>onChange('resume', e.target.value)} />

          <textarea className="w-full p-3 rounded bg-white/3" rows="3" placeholder="Short cover note" value={form.cover} onChange={e=>onChange('cover', e.target.value)} />

          {error && <div className="text-red-400 text-sm">{error}</div>}

          <div className="flex gap-3 items-center mt-2">
            <button type="submit" disabled={submitting} className="px-4 py-2 rounded-md bg-gradient-to-r from-[#6c5ce7] to-[#00d4ff] text-black font-semibold">
              {submitting ? 'Applying...' : 'Submit Application'}
            </button>

            <a className="text-sm text-slate-300" href={`mailto:jobs@nextgenai.ai?subject=Apply%20${encodeURIComponent(job.title)}`}>Apply via email</a>
          </div>
        </form>
      </div>
    </div>
  );
}
