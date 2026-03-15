import axios from 'axios'
import { MdDeleteForever } from "react-icons/md";
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const TextCart = () => {
  const navigate = useNavigate()
const [homeApi,setHomeapi] = useState([])
  useEffect(()=>{
    try {
     const saveData = async ()=>{
      const Api = await axios.get('http://localhost:3000/')
      setHomeapi(Api.data)
    }
    saveData()
    } catch (error) {
      console.log(error)
    }
  },[])

  const goEdit = (id)=>{
    navigate(`/edit/${id}`)
  }

  const deleteFun = async (id)=>{
    try {
      await axios.delete(`http://localhost:3000/noteDelete/${id}`)
      setHomeapi(prev => prev.filter(item => item._id !== id))
    } catch (error) {
      
    }
    
  }
  return (
   <div className='flex flex-col gap-5' >
     
     {
      homeApi.map((item)=>{
        return <div key={item._id} className='w-full bg-amber-100 p-3 flex justify-between align-middle items-center cursor-pointer'>
        <div className=' w-6xl ' onClick={()=>goEdit(item._id)}>
          <h1>{item.header}</h1>
           <h2>{item.note}</h2>
        </div>
        <div>
          <MdDeleteForever className='text-2xl cursor-pointer' onClick={()=>deleteFun(item._id)}/>
        </div>
      </div>
      })
     }
   </div>
  )
}

export default TextCart
