import React from 'react'
import { Textfield,Button, Dropdown} from '../../components/common';
import { Download, Star} from 'lucide-react';

const Feedback = () => {
  return (
    <div className='p-4 space-y-2'>
      <h1 className='text-2xl font-bold text-black'>Help & Feedback</h1>
      <p className='text-gray-800'>Find answers, get support, or share your thoughts with us</p>
      <div className='border border-gray-200 rounded shadow p-4 mt-4'>
        <h1 className='font-bold text-xl '>Frequently Asked Questions</h1>
        <Textfield placeholder='Search Common Questions'/>
      </div>
      <div className='border border-gray-200 rounded shadow p-4'>
      <div>
          <h1 className='font-bold text-black text-xl p-2'>Need More Help? Contact Us</h1>
        </div>
          <div className='p-4 grid grid-cols-3 mb-8 gap-6 '>
            <div className='p-4 gap-4 rounded border border-gray-400 text-center '>
               <h2 className='text-black font-semibold'>Live Chat</h2>
               <p className='text-gray-600'>Available 9AM - 6PM EST</p>
               <Button label='Chat Now' variant='secondary' className='bg-green-600 text-white'/>
            </div>

            <div className='p-4 gap-4 rounded border border-gray-400 text-center'>
               <h2 className='text-black font-semibold'>☏ Phone Support</h2>
               <p className='text-gray-600 '>1-800-HELP-NOW</p>
               <p className='text-gray-600'>Available 9AM - 6PM EST</p>
            </div>

            <div className='p-4 gap-4 rounded border border-gray-400 text-center'>
               <h2 className='text-black font-semibold'>🖂 Email Support</h2>
               <p className='text-gray-600'>we'll respond within 24 hours</p>
              </div>
          </div>

          <div className='space-y-4 p-2'>
            <h1 className='text-black font-bold text-xl'>Send us an Email</h1>
            <Dropdown type='text' value='Subject' label="Select a Subject"/>
            <Textfield type='text' label='Message' placeholder='Describe your issue or question'/>
            <p className='text-gray-600'>Attachment(optional)</p>
            <Button leftIcon={<Download size={14}/>} label="Choose File" variant="outline" />
          </div>
          </div>
          <div className='border border-gray-200 shadow p-6'>
            <h1 className='text-black font-bold text-xl'>Tell Us How We're Doing</h1>
            <p className='text-gray-600 pt-2'>Rate Your Experience</p>
            <div className='pl-4 space-x-2'>
            <Button leftIcon={<Star size={16}/>} label="" variant="outline" />
            <Button leftIcon={<Star size={16}/>} label="" variant="outline" />
            <Button leftIcon={<Star size={16}/>} label="" variant="outline" />
            <Button leftIcon={<Star size={16}/>} label="" variant="outline" />
            <Button leftIcon={<Star size={16}/>} label="" variant="outline" />
            </div>
            <p className='text-gray-600 pt-2'>How can we improve? (Optional)</p>
            <Textfield type='text' label='' placeholder='Share your thoughts...'/>
            <p className='text-gray-600 pt-2'>I'm open to being contacted about my feedback</p>
            <Button label="Submit Feedback" variant="primary" className='mt-4'/>
          </div>
    </div>
  )
}

export default Feedback