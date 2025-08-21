import React from 'react'
import { User } from 'lucide-react'

const Header = () => {
  return (
    <div className='flex justify-between p-4'>

        <h1 className= "text-2xl font-semibold text-black">Customer Service portal </h1>
        <User/>
        
    </div>
  )
}

export default Header