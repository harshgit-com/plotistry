
import { useEffect, useState } from 'react';

export default function Dashboard(){
  const [projects, setProjects] = useState([]);

  useEffect(()=>{
    fetch('http://localhost:5000/api/projects')
    .then(res=>res.json())
    .then(data=>setProjects(data));
  },[]);

  return (
    <div>
      <h1>Dashboard</h1>
      {projects.map(p=>(
        <div key={p._id}>{p.status}</div>
      ))}
    </div>
  )
}
