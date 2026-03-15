import React from 'react'
import Home from './Home'
import Notes from './Notes'
import { Routes,Route } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'

const App = () => {
  return (
    <div className='w-full h-screen p-4'>
      <ToastContainer autoClose={2000}/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/notes' element={<Notes/>} />
        <Route path='/edit/:id' element={<Notes/>}/>
      </Routes>
    </div>
  )
}

export default App
