import React from 'react'
import { useState} from 'react'
const IncDecButton = () => {
    let [count , setCount]= useState(5);
  return (
     <div>
          <h1 className="text-3xl font-bold underline p-8">
    01-IncDecButton
  </h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>count + 1 </button>
      <button onClick={() => setCount(count -1)}>count - 1</button>

    </div>
  )
}

export default IncDecButton