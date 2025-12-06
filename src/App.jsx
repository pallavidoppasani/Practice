import React, { useState } from 'react'
import './App.css';
const DropDownMenu=({items})=>{
  const [isopen ,setIsOpen]=useState(false);

  return(
    <div>
      <button onClick={()=>setIsOpen(!isopen)}>Menu</button> 
      {isopen &&(
        <ul>
            {items.map((item,index)=>(
            <li key={index}>{item}</li>
            ))}
        </ul>
      )}
     </div>
  )
};
const app = () => {
   const items = ['login', 'Settings', 'Logout']
  return  <DropDownMenu items={items}/>
};

export default app;
