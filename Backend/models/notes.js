import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  header : String,
  note : String
})

export const Note = mongoose.model('Note',noteSchema)