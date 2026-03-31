import React, { useEffect } from 'react'

const UseEffect2 = () => {

    const [count, setCount] = React.useState(0);

         let t=5;
         let tRef=React.useRef(5);

    useEffect(()=>{

        const id= setInterval(()=>{
            console.log("Interval is running");
        },1000);
   
        t++;
        tRef.current++;

        
        console.log("t : ",t);
        console.log("tRef : ",tRef.current);
          console.log(tRef.current.focus);

        return ()=>{
            clearInterval(id);
            console.log("Interval is cleared");
        }


    });




  return (
    <div>
        <h1>Count : {count}</h1>
        <button onClick={()=>setCount(count+1)}>useEffect experimentations Increment</button>

      
    </div>
  )
}

export default UseEffect2
