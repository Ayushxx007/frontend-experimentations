import React from 'react'

const UseState4 = () => {
    const [login,setLogin] = React.useState(false);
  return (
    <div>
       
        <button onClick={() => setLogin(prev => !prev)} className='border-2 border-solid border-black rounded-full p-2 m-2 w-auto h-auto'>
            {login ? "Logout" : "Login"}
        </button>
        {login ? <h1>welcome</h1>: <h1>please login</h1>}
        
      
    </div>
  )
}

export default UseState4
