import React from "react";
import useReveal from "./useReveal.js";

const vals = [
  {title:'Ownership', desc:'We own outcomes.'},
  {title:'Customer-first', desc:'Ship value early.'},
  {title:'Rigor', desc:'Debate with clarity and data.'},
  {title:'Move Fast', desc:'Iterate, measure, learn.'},
];

export default function Values(){
  const { ref, inView } = useReveal({ threshold: 0.12 });

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-6">Our Values</h2>

        <div ref={ref} className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${inView ? 'in' : ''}`}>
          {vals.map((v,i)=>(
            <div key={v.title} className={`glass p-6 rounded-xl reveal weighted ${inView ? 'in' : ''}`} style={{transitionDelay: `${i*80}ms`}}>
              <h3 className="font-semibold text-white">{v.title}</h3>
              <p className="mt-3 text-slate-300 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
