import React, { useState } from "react";

export default function JobForm({ job, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    portfolio: "",
    resume: null,
  });

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xl flex items-center justify-center z-50 p-4">
      <div className="bg-black/80 border border-white/10 p-6 rounded-xl max-w-lg w-full space-y-4">
        
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-light">Apply for {job.title}</h2>
          <button onClick={onClose} className="text-lg">✕</button>
        </div>

        <input
          placeholder="Full Name"
          className="w-full px-4 py-2 rounded bg-white/10 border border-white/20"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full px-4 py-2 rounded bg-white/10 border border-white/20"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Portfolio / GitHub (optional)"
          className="w-full px-4 py-2 rounded bg-white/10 border border-white/20"
          onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
        />

        <div>
          <label className="block mb-1 text-sm text-gray-300">Upload Resume</label>
          <input
            type="file"
            className="w-full bg-white/10 border border-white/20 p-2 rounded"
            onChange={(e) => setForm({ ...form, resume: e.target.files[0] })}
          />
        </div>

        <button className="w-full py-3 rounded bg-white/10 hover:bg-white/20 transition">
          Submit Application
        </button>

      </div>
    </div>
  );
}
