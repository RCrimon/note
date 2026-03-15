import express, { json, Router } from 'express'
import mongoose from 'mongoose'
import router from './Routes/Routee.js'
import cors from 'cors'
import dotenv from 'dotenv'

const app = express()

dotenv.config()
app.use(express.json())
app.use(cors())

const port = process.env.PORT
const mongodbUrl = process.env.MONGO_URL

const connectDb = async ()=>{
  try {
   await mongoose.connect(mongodbUrl)
   console.log('server connect')
  } catch (error) {
    console.log(error,'error find')
  }
}
connectDb()

app.use('/',router)

app.listen(port)