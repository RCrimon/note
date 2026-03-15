import axios from 'axios';
import { GoXCircleFill } from "react-icons/go";
import { useEffect, useState } from 'react';
import { FaPencilAlt } from "react-icons/fa";
import { FaCamera } from "react-icons/fa";
import { GoCheckCircleFill } from "react-icons/go";
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const WriteNote = () => {

const [header,setHeader] = useState()
const [note,setNote] = useState()
const {id} = useParams()
const navigate = useNavigate()

const returnsFun = ()=>{
  navigate('/')
}

useEffect(()=>{
  try {
    if(!id) return
  const singleNote = async ()=>{
   const res = await axios.get(`http://localhost:3000/note/${id}`)
   setHeader(res.data.header)
   setNote(res.data.note)
  }
  singleNote()
  } catch (error) {
    console.log(error)
  }
},[id])

const noteSave = async ()=>{
try {
      if(!id){
         await axios.post('http://localhost:3000/notePost',{header,note})
        toast.success('This Note is Save')
      } else { await axios.put(`http://localhost:3000/noteUpdate/${id}`,{header,note})
        alert('This Note Is Save')
    }
} catch (error) {
  console.log(error)
}}

  
  return (
    <div >
      <div className=" h-auto flex justify-end text-2xl items-center p-1">
        <GoXCircleFill className=' cursor-pointer' onClick={returnsFun}/>
      </div>
      <div className="text h-full flex flex-col gap-5">
        <textarea 
        className='h-14 text-3xl p-2 resize-none border-2 border-amber-400 outline-none overflow-hidden'
        placeholder='Header'
        name="" id=""
        value={header}
        onChange={(e)=>setHeader(e.target.value)}
        >     
        </textarea>
        <textarea className='h-96 text-2xl p-2 resize-none border-2 border-amber-400 outline-none overflow-hidden' placeholder='notes...'
        name="" id=""
        value={note}
        onChange={(e)=>setNote(e.target.value)}
        ></textarea>
      </div>
      <div className="special flex justify-between text-4xl p-7">
        <FaPencilAlt/>
        <FaCamera/>
        <h1>Aa</h1>
        <GoCheckCircleFill className=' cursor-pointer' onClick={noteSave}/>
        </div>
    </div>
  )
}

export default WriteNote
