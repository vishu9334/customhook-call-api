import React, {  useState } from 'react'
import { useFetch } from './customHook/CustomHook'

const App = () => {

  const { data, loading, error, random} = useFetch("https://jsonplaceholder.typicode.com/posts");
  
  const [newData, setNewData] = useState([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  
  const createData = async (e)=>{
    e.preventDefault();
    if(!title || !body) return
    const payload = {
      id:random,
      title:title,
      body:body
    }
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(payload)
    });
    if(!response.ok) {
      throw new Error("Failed to create post")
    }
    const result = await response.json()

       setNewData((prev) => [ result, ...prev]) 
       setTitle("")
       setBody("")
    } catch (error) {
      console.log(error.message);
    }
    }


  return (
    <div className='w-full h-full flex items-center justify-center flex-col'>

      <div className='w-full h-100 bg-mauve-300 mb-4 flex justify-center items-center'>
            <form onSubmit={createData} className='w-[80%] h-[45%] flex flex-col justify-center items-center gap-4 fixed top-0 bg-white z-10 rounded-b-xl'>
                <input type="text" value={title} placeholder='Title' onChange={(e)=>setTitle(e.target.value)} className='w-[50%] py-5 px-3 rounded-md border border-blue-800 text-2xl outline-none' />
                <input type="text" value={body} placeholder='Description' onChange={(e)=> setBody(e.target.value)} className='w-[50%] py-5 px-3 rounded-md border border-blue-800 text-2xl outline-none'/>
                <button type='submit' className='w-[20%] py-5 text-2xl rounded bg-green-400 text-white outline-none cursor-pointer'>CREATE</button>
            </form>
      </div>

      {loading && <p className='w-full h-screen flex justify-center items-center text-3xl text-white'>Loding....</p>}
      {data && [...data, ...newData].map((e, i) => {
        return <div key={i} className='w-[70%] h-60 py-3 bg-taupe-300 mb-5 px-3 rounded'>
          <p className='border text-indigo-600 text-2xl w-11 rounded flex items-center justify-center'>{e.id}</p>
          <p className='text-5xl text-white px-15'>{e.title}</p>
          <p className='text-2xl text-neutral-500 px-15 mt-2'>{e.body}</p>
        </div>;
      }) }
      {error && <p> {error}</p>}
    </div>
  )
}

export default App