import React, { useState } from "react";

export default function JobFilters({ onFilter }){
  const [q,setQ] = useState("");
  const [dep,setDep] = useState("All Departments");
  const [loc,setLoc] = useState("All locations");
  


  function handleChange(){
    if(onFilter) onFilter({q,dep,loc});
  }

  return (
    <div style={{marginTop:18}}>
      <div className="filters">
        <input className="input" placeholder="Search positions..." value={q} onChange={(e)=>{setQ(e.target.value);handleChange()}} />
        <select className="input" value={dep} onChange={(e)=>{setDep(e.target.value);handleChange()}}>
          <option>All Departments</option>
          <option>Engineering</option>
          <option>Data Science and Analytics</option>
          <option>Business Operations</option>
        </select>
        <select className="input" value={loc} onChange={(e)=>{setLoc(e.target.value);handleChange()}}>
          <option>All locations</option>
          <option>Remote</option>
          <option>India</option>
          <option>USA</option>
        </select>
      </div>
    </div>
  );
}
