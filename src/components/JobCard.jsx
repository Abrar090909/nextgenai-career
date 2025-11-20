import React from "react";

export default function JobCard({ job, onOpen }){
  return (
    <div className="glass p-5 rounded-xl lift reveal weighted cursor-pointer" onClick={() => onOpen(job)} style={{transitionDelay:'60ms'}}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-white text-lg">{job.title}</h3>
          <div className="mt-2 text-sm text-slate-400">{job.team} • {job.location}</div>
        </div>

        <div className="text-sm text-slate-300 opacity-80">{job.level}</div>
      </div>

      <p className="mt-4 text-slate-300 text-sm">{job.description}</p>

      <div className="mt-5">
        <span className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white/6 text-sm text-slate-200">Apply</span>
      </div>
    </div>
  );
}
