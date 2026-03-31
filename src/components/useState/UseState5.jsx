import React from 'react'
import axios from 'axios';

const UseState5 = () => {

  const [formData,setFormData] = React.useState({
    username: "",
    password: ""
  })

  const handleChange = (e) => {
    e.preventDefault();
    console.log(formData);

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-type": "application/json; charset=UTF-8"
      }
    })
    .then(response => response.json())
    .then(json => console.log(json))

    
  }
  const handleChangeAxios = (e) => {
    e.preventDefault();
    console.log(formData);

    axios.post("https://jsonplaceholder.typicode.com/posts", formData)
    .then(response => console.log(response.data))
    .catch(error => console.log(error))
  }


  return (
    <div>
        <div className="w-[25vw] h-auto bg-red-200 m-2 p-2 rounded-35">
            <h1 className='text-xl text-white'>Signup Form</h1>
            <input onChange={e=>setFormData({...formData, username: e.target.value})} type="text" placeholder='Username' className='border-2 border-solid border-black rounded-full p-2 m-2 w-auto h-auto'/>
            <input onChange={e=>setFormData({...formData, password: e.target.value})} type="password" placeholder='Password' className='border-2 border-solid border-black rounded-full p-2 m-2 w-auto h-auto'/>
            <button onClick={handleChange} className='border-2 border-solid border-black rounded-full p-2 m-2 w-auto h-auto'>Signup</button>
            <button onClick={handleChangeAxios} className='border-2 border-solid border-black rounded-full p-2 m-2 w-auto h-auto'>Signup with Axios</button>

        </div>

      
    </div>
  )
}

export default UseState5
