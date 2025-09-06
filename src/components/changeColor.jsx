// import React, { useState } from 'react'

// const ChangeColor = () => {
//   const [bgColor, setBgColor] = useState("white") // default color

//   const colors = [
//     "red", "blue", "green", "yellow", "purple",
//     "orange", "pink", "brown", "black"
//   ]

//   return (
//     <div style={{
//       backgroundColor: bgColor,
//       height: "100vh",       // full screen height
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center"
//     }}>
//       <h1 style={{ color: bgColor === "black" ? "white" : "black" }}>
//         Change Background Color
//       </h1>
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
//         {colors.map((color, index) => (
//           <button
//             key={index}
//             onClick={() => setBgColor(color)}
//             style={{
//               backgroundColor: color,
//               color: color === "black" ? "white" : "black",
//               padding: "10px 20px",
//               border: "none",
//               borderRadius: "5px",
//               cursor: "pointer"
//             }}
//           >
//             {color}
//           </button>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default ChangeColor




import React from 'react'
import { useState } from 'react'
const ChangeColor = () => {
    const colors = ["red", "black", "orange", "green", "pink", "violet","olive"];
    const [color , setColor]=useState("olive");
  return (
    <div>
        <h1>ColorChange</h1>
        <div style={{backgroundColor:color , height:"50vh",width:"70vw" }}>
        </div>
        <div style={{padding:"19px"}}>
          {colors.map((color ,index)=>(
<button key={index} style={{backgroundColor:color,color:color==="black" ?"white":"black" ,border:"2px solid white"}} onClick={()=>setColor(color)}>{color}</button>
))}
        </div>
    </div>
  )
}

export default ChangeColor
