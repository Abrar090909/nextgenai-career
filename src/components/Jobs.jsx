import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

/* mock data; later replace with fetch from backend */
const categories = [
  { id: "eng", title: "Engineering", roles: [
    { id:"eng1", title:"SRE Engineer", location:"Remote", level:"Senior" },
    { id:"eng2", title:"Frontend Engineer", location:"India", level:"Mid" },
    { id:"eng3", title:"ML Engineer", location:"USA", level:"Senior" },
    { id:"eng4", title:"Data Platform Engineer", location:"Remote", level:"Mid" }
  ]},
  { id: "ds", title: "Data Science and Analytics", roles: [
    { id:"ds1", title:"Data Scientist - RLHF", location:"Remote", level:"Senior" },
    { id:"ds2", title:"Product Analyst", location:"India", level:"Mid" },
    { id:"ds3", title:"Research Analyst", location:"Remote", level:"Mid" }
  ]},
];

export default function Jobs(){
  const [open, setOpen] = useState({});
  const [modal, setModal] = useState({show:false, job:null});

  function toggleCat(id){ 
    setOpen(s=>({...s,[id]:!s[id]})); 
  }

  function openApply(job){
    setModal({show:true, job});
  }

  // -------- 🔥 REAL FIREBASE SUBMIT HANDLER --------
  async function submitApplication(e){
    e.preventDefault();

    try {
      const data = Object.fromEntries(new FormData(e.target).entries());

      await addDoc(collection(db, "applications"), {
        ...data,
        jobId: modal.job.id,
        jobTitle: modal.job.title,
        appliedAt: serverTimestamp()
      });

      alert("Application submitted successfully!");

      setModal({show:false, job:null});
      e.target.reset();

    } catch (err) {
      console.error("Error submitting application:", err);
      alert("Something went wrong while submitting.");
    }
  }
  // ------------------------------------------------

  return (
    <div className="jobs-list">
      <div style={{color:'var(--muted)',marginBottom:12}}>
        213 roles across 16 departments
      </div>

      {categories.map(cat=>(
        <div key={cat.id} className="dept-card">
          
          {/* Category Header */}
          <div className="dept-left">
            <div className="dot"></div>
            <div style={{marginLeft:12}}>
              <div className="dept-title">{cat.title}</div>
              <div style={{color:'var(--muted)',fontSize:13}}>
                {cat.roles.length} roles
              </div>
            </div>
          </div>

          <button className="btn" onClick={()=>toggleCat(cat.id)}>
            {open[cat.id] ? "Collapse" : "Expand"}
          </button>

          {/* Expanded roles */}
          {open[cat.id] && (
            <div style={{marginTop:14,gridColumn:'1/-1',width:'100%'}}>
              <div style={{display:'grid',gap:12}}>
                {cat.roles.map(r=>(
                  <div key={r.id} className="card" 
                       style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    
                    <div>
                      <div style={{fontWeight:600}}>{r.title}</div>
                      <div style={{color:'var(--muted)',fontSize:13}}>
                        {r.location} · {r.level}
                      </div>
                    </div>

                    <div style={{display:'flex',gap:12}}>
                      <button className="btn" onClick={()=>openApply(r)}>Apply</button>
                      <a className="btn" href="#">Details</a>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      ))}

      {/* APPLY MODAL */}
      {modal.show && (
        <div className="modal-backdrop" onClick={()=>setModal({show:false,job:null})}>
          <div className="modal" onClick={(e)=>e.stopPropagation()}>

            <h3 style={{marginTop:0}}>Apply to {modal.job.title}</h3>

            <form onSubmit={submitApplication}>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                <input required name="name" className="input" placeholder="Full name" />
                <input required name="email" type="email" className="input" placeholder="Email" />
                <input name="location" className="input" placeholder="Location" />
                <input name="link" className="input" placeholder="LinkedIn / Portfolio" />
              </div>

              <textarea name="note" className="input"
                placeholder="Cover note" 
                style={{minHeight:100,width:'100%',marginTop:12}} />

              <div style={{display:'flex',gap:10,justifyContent:'flex-end',marginTop:12}}>
                <button type="button" className="btn" 
                        onClick={()=>setModal({show:false,job:null})}>Cancel</button>
                <button className="btn primary" type="submit">Submit application</button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}
