import React from "react";

const credos = [
  {
    title: "Ownership Is The Job",
    text: "We take responsibility and drive outcomes without waiting to be told.",
    icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
  },
  {
    title: "Run Through Walls",
    text: "We solve hard problems and push through barriers others avoid.",
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
  },
  {
    title: "Why Not Faster?",
    text: "We are obsessed with speed and execute smarter and quicker.",
    icon: "https://cdn-icons-png.flaticon.com/512/159/159606.png"
  },
  {
    title: "Results Speak Loudest",
    text: "We measure ourselves by impact — outcomes over intentions.",
    icon: "https://cdn-icons-png.flaticon.com/512/1828/1828640.png"
  }
];


export default function Credos(){
  return (
    <div>
      <div className="headline" style={{marginBottom:36}}>
        <p className="smallcap">VALUES</p>
        <h2 className="headline">Our Credos</h2>
        <p style={{color:'var(--muted)'}}>The principles that guide how we work and build together.</p>
      </div>

      <div className="credos-grid">
        {credos.map((c, i) => (
          <div key={i} className="credo-item card" style={{alignItems:'flex-start'}} data-reveal>
            <div className="credo-icon">
              <img src={c.icon} alt="" style={{width:44,height:44,opacity:0.95}}/>
            </div>
            <div>
              <h3>{c.title}</h3>
              <p style={{color:'var(--muted)'}}>{c.text}</p>
              <p style={{marginTop:10,color:'var(--muted)',fontSize:13}}>Learn how this shapes our hiring & team culture.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
