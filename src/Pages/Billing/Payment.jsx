import React from 'react'
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import {Edit, Trash2,Plus} from 'lucide-react';

const Payment = () => {
  return (
    <div className='space-y-6 p-4' >
    <div className='flex justify-between items-center'> 
       <h1 className='flex font-bold text-3xl text-black'>Payment Methods</h1>
       <Button 
       leftIcon={<Plus size={16}/>}
       label="Add Payment Method"
       className='bg-blue-700 hover:bg-blue-900 text-white px-4 py-2 rounded shadow'
       />
    </div>
        <div className="flex justify-between items-center">
           <div>
              <Card 
                 tittle="**** **** **** 2345"
                  message= "Expires 12/26 • John Doe"
                />
            
            </div>
            <div>
               <Button 
                  leftIcon={<Edit size={14}/>}
                  label="Edit"
                  variant="outline"
                  className="justify-end mx-4"
                />
                <Button
                leftIcon={<Trash2 size={14}/>}
                label="Delete"
                varient="secondary"
                className="justify-end bg-red-600 "
                />
           </div>
        </div>
    </div>
    
  )
}

export default Payment