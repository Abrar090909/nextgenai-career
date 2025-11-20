import React from "react";

export default function Mission(){
  return (
    <>
      <div className="mission-left">
        <p className="smallcap">WHY</p>
        <h2>Our Mission</h2>
        <p>At NextGenAI, our mission is to develop reliable AI systems for the world's most important decisions. We combine principled research with large-scale engineering so teams can deploy safe, high-impact models.</p>
      </div>

      <div className="mission-right">
        <p style={{color:'var(--muted)'}}>Our RLHF, annotation, vision, and scalable training pipelines power advanced models worldwide. We help teams customize, deploy, and operationalize AI in production.</p>
        <p style={{marginTop:18,color:'var(--muted)'}}>We focus on reliability, interpretability, and responsible deployment — turning complex research into products people can trust.</p>
      </div>
    </>
  );
}
