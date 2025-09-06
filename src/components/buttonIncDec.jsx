import React from 'react'
import { useState } from 'react'
const ButtonIncDec = () => {
    let [count , setCount]=useState(5);
  return (
    <div>
          <h1>Amit Niranjan</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>count + 1 </button>
      <button onClick={() => setCount(count -1)}>count - 1</button>

    </div>
  )
}

export default ButtonIncDec