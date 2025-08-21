import React from 'react'
import { Textfield,Button } from '../../components/common'


const Login = () => {

  return (
    
    <div className='border border-gray-200 shadow min-h-screen m-8 w-full max-w-md mx-auto'>
        <h1 className='text-2xl text-black font-bold text-center pt-6'>Member Login</h1>
        <div className='p-6 space-y-6'>
            <Textfield
              type='text'
              label='Email Address'
              placeholder='Enter your email address' />
            <Textfield
              type='text'
              label='Password '
              placeholder='Enter your password' />
            <div className='flex justify-between items-center'>
               <p className='flex text-gray-700 '>Remember me </p>
               <p className='flex text-blue-800 '> Forgot Password ?</p>
            </div>
            <div className="flex w-full items-center justify-center">
            <Button label='Sign In' variant='primary' onClick={Login}/>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6 text-sm">
              <p className="font-semibold">Demo Credentials:</p>
              <p>Email: sreehitha@gmail.com</p>
              <p>Password: 1234</p>
            </div>

        </div>
    </div>
  )
}

export default Login