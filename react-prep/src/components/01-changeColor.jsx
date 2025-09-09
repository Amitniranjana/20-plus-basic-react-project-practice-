

import React from 'react'
import { useState } from 'react'
const ChangeColor = () => {
    const colors = ["red", "black", "orange", "green", "pink", "violet","olive"];
    const [color , setColor]=useState("olive");
  return (
    <div>
       <h1 className="text-3xl font-bold underline p-8">
    02-ChangeColor
  </h1>
        <div style={{backgroundColor:color , height:"50vh",width:"70vw" }}>
        </div>
        <div style={{padding:"19px"}}>
          {colors.map((color ,index)=>(
<button key={index} style={{backgroundColor:color,color:color==="black" ?"white":"black" ,border:"2px solid white" , margin:"4px"}} onClick={()=>setColor(color)}>{color}</button>
))}
        </div>
    </div>
  )
}

export default ChangeColor
