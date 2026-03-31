import React from 'react'
import { useState } from 'react'

const useState1 = () => {
  const  [count, setCount] = useState(0);
  return (
    <div>
      <button className="border-2 border-solid border-black rounded-full p-2 m-2 " onClick={() => setCount(prev => prev + 1)}>+</button>
      <span className="border-2 border-solid border-black rounded-full p-2 m-2 no-underline ">{count}</span>
      <button className="border-2 border-solid border-black rounded-full p-2 m-2 " onClick={() => setCount(prev => prev -1 )}>-</button>
    </div>
  )
}
export default useState1;
