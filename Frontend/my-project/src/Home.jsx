import React from 'react'
import Navber from './Components/Navber'
import TextCart from './Components/TextCart'
import { GoPlus } from "react-icons/go";
import {Link} from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <Navber/>
      <TextCart/>
      <Link to='/notes'><GoPlus className='text-8xl text-white bg-amber-300 rounded-full top-3/4 left-10/12 fixed'/></Link>
    </div>
  )
}

export default Home
