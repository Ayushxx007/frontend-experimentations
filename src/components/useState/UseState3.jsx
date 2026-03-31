import React from 'react'

const UseState3 = () => {

    const [toggle, setToggle] = React.useState(true);
  return (
    <div>
<button
  className={`border-2 border-solid border-black rounded-full p-2 m-2 w-10 h-10 ${
    toggle ? "bg-green-500" : "bg-red-500"
  }`}
  onClick={() => setToggle(prev => !prev)}
>
</button>
      
    </div>
  )
}

export default UseState3;
