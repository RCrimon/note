import { Note } from "../models/notes.js"


export const home = async (req,res)=>{
  const note = await Note.find()
  res.status(200).json(note)
}

export const notePost =  async (req,res)=>{
  const {header,note}= req.body
  const newNote = new Note({header,note})
  await newNote.save()
  res.json(newNote)
}

export const noteUpdate = async (req,res)=>{
  const {id} = req.params
  const {header,note} = req.body
  const updatNote = await Note.findByIdAndUpdate(id,{header,note},{returnDocument:'after'})
  if(!updatNote){
    return res.status(240).json('not update')
  }
  res.json('update data')
}

export const noteDelete = async (req,res)=>{
  const {id} = req.params
  const delelte = await Note.findByIdAndDelete(id)
  if(!delelte){
    return res.json('not dlt')
  }
  res.json('deleted')
}

export const singleNote = async (req,res)=>{
 const {id} = req.params
 const ras = await Note.findById(id)
 res.json(ras)
}