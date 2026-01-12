import React, { useEffect, useState } from 'react'
import axios from "axios"

const SkillsList = () => {
    const [skills, setSkills] = useState([]);
    const getSkills = async () => {
      try {
          const skills = await axios.get ("http://localhost:4000/api/skills");
          setSkills(skills.data)
          console.log("data : ");
          
        } catch(error){

          console.log("error");
        }
    }
    useEffect(() => {
     getSkills();
    },[])
    
  return (
    <div>
{skills.map(s => (
 <div key={s._id}>
    <h2>{s.name}</h2>
    <p>Level: {s.level}</p>
    <p>Category: {s.category}</p>
    <img src={s.image} alt={s.name} width="100" />

 </div>
))}

    </div>
  )
}

export default SkillsList