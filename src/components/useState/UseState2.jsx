import React from 'react'

const UseState2 = () => {
    const [name,setName]= React.useState("");
  return (
    <div>
        <input className="border-2 border-solid border-black rounded-full p-2 m-2 " type="text" value={name} onChange={(e) => setName(e.target.value)} />

    </div>
  )
}

export default UseState2
