import {useEffect} from "react";

import React from 'react'

const UseEffect1 = () => {

    const [count, setCount] = React.useState(0);

    useEffect(()=>{
        console.log("useEffect ");


        return ()=>{           
             console.log("useEffect cleanup");
        }

    },[count]);


  return (
    <div>
        <h1>Count : {count}</h1>
        <button onClick={()=>setCount(count+1)}>useEffect experimentations Increment</button>
      
    </div>
  )
}

export default UseEffect1

//^  Cleanup runs BEFORE next effect
// ^render → effect → re-render → cleanup → effect
