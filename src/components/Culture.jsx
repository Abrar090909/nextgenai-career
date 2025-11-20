import React from "react";
import useReveal from "./useReveal.js";

const items = [
  {title:'Growth', text:'Professional growth and learning stipend.'},
  {title:'Health', text:'Comprehensive coverage and wellness budget.'},
  {title:'Flexibility', text:'Remote-first, flexible hours.'},
  {title:'Parental', text:'Generous parental leave.'},
];

export default function Culture(){
  const { ref, inView } = useReveal({ threshold: 0.12 });

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-semibold">Why work at NextGenAI</h2>
          <p className="text-slate-400">We prioritize engineers and product builders.</p>
        </div>

        <div ref={ref} className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${inView ? 'in' : ''}`}>
          {items.map((it,i)=>(
            <div key={it.title} className="glass p-6 rounded-xl reveal weighted" style={{transitionDelay:`${i*90}ms`}}>
              <div className="text-lg font-semibold mb-2">{it.title}</div>
              <div className="text-slate-300 text-sm">{it.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
