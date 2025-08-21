import React from 'react'
import Button from '../../components/common/Button'

const Refund = () => {
  return (
    <div className='p-6'>
      <h1 className='flex font-bold text-2xl text-black p-2'>Request Refund</h1>
    <div className="rounded-lg text-center max-w-xl mx-auto p-6 shadow">
      <p className='flex  justify-center items-center text-gray-800 '>Need a refund for a recent payment?</p>
          <Button
            label="Request a Refund"
            varient="outline"
            className='my-4'/>
    </div>
    </div>
  )
}

export default Refund