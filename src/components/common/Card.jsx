import React from 'react'


const Card = ({tittle, button, message}) => {
  return (
    <div className='bg-white shadow-md rounded-lg p-8 w-full border border-gray-400'>
        <h2 className='text-lg font-semibold text-gray-800'>{tittle}</h2>
        <div className='text-sm text-gray-700'>{message}</div>
        {button}


    </div>
  )
}

export default Card