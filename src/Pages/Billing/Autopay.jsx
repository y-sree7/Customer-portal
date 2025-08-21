import React from 'react'
import Button from '../../components/common/Button'


const Autopay = () => {
  return (
    <div className='space-y-6 p-6'> 
        <h1 className='flex font-bold text-2xl text-black'>Autopay Settings</h1>
        <div className='flex justify-between items-center border border-gray-400 rounded p-6'>
        <div>
          <h2 className='flex font-semibold text-xl'>Automatic Payments</h2>
          <p className='flex text-gray-800'>Manual payments required before due date</p>
        </div>
           <div>
                <Button
                  label="Disable"
                  varient="outline"
                  className="justify-end mx-4"/>
              </div>
        </div>
        </div>

  ) 
}

export default Autopay