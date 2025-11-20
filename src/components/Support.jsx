import React from "react";

const perks = [
  {
    title: "Health & Wellbeing",
    text: "Premium health insurance, wellness resources, and flexible work designed for balance.",
    img: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=500&q=60"
  },
  {
    title: "Career Growth",
    text: "World-class mentors, rotational opportunities, and technical upskilling programs.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=500&q=60"
  },
  {
    title: "Parental Support",
    text: "Comprehensive leave policies and family support to help balance work and home life.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=60"
  },
  {
    title: "Building Community",
    text: "Local events, employee clubs, and a culture that fosters connection.",
    img: "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=500&q=60"
  }
];


export default function Support(){
  return (
    <div>
      <div className="headline" style={{marginBottom:36}}>
        <p className="smallcap">OUR BENEFITS</p>
        <h2>Supporting You To Do Your Best Work</h2>
      </div>

      <div className="benefits-grid">
        {perks.map((p,i)=>(
          <div key={i} className="benefit-card" data-reveal>
            <div style={{flex:1}}>
              <h3 style={{marginTop:0}}>{p.title}</h3>
              <p style={{color:'var(--muted)'}}>{p.text}</p>
            </div>
            <img src={p.img} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}
