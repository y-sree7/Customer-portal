import React from 'react'
import { Dropdown, Textfield } from '../../components/common'

const Quote = () => {
  return (
    <div className='space-y-2 p-4'>
      <h1 className='font-bold text-3xl text-black text-center justify-center'>Get Your Insurance Quote</h1>
      <p className='text-gray-600 text-center'>Complete the form below to receive a personalized quote from our advisors</p>
      <div className='rounded border border-gray-200 shadow p-6 m-4 h-screen'>
        <h2 className='font-bold text-2xl text-black'>Personal Information</h2>
        
        <div className='grid grid-cols-2 gap-6 pt-2 '>
        <Textfield
          type='text'
          label='First Name'
          placeholder=' ' />

          <Textfield
          type='text'
          label='Last Name'
          placeholder=' ' />

          <Textfield
          type='text'
          label='Email Address'
          placeholder=' ' />

          <Textfield
          type='text'
          label='Phone Number'
          placeholder=' ' />

          <Textfield
          type='text'
          label='Street Address'
          placeholder=' ' />

          <Textfield
          type='text'
          label='City'
          placeholder=' ' />

          <Dropdown
          type='text'
          value="Select State"
          label="Select State"/>
          
          <Textfield
          type='text'
          label='ZIP Code'
          placeholder='12345 or 12345-6789' />
        </div>
        <div>
          <h2 className='font-bold text-2xl text-black pt-4'>Select Policy Type </h2>
        </div>
        
      <div className='p-4 gap-14 mt-4 grid grid-cols-3 text-center '>

        <div className='border border-gray-300 p-8 '>
          <h2 className='text-black text-m'> Auto Insurance</h2>
        </div>
        <div className='border border-gray-300 p-8'>
          <h2 className='text-black text-m'> Home Insurance</h2>
        </div>
        <div className='border border-gray-300 p-8'>
          <h2 className='text-black text-m'> Life Insurance</h2>
        </div>

      </div>
    </div>
        
    </div>
  )
}

export default Quote