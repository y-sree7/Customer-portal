import React, {useState} from 'react'
import Newclaim from './Newclaim'
import Existingclaim from './Existingclaim'
import Tabs from '../../components/common/Tabs';

const tabs = [
    { id: 'newclaim', label: ' Newclaim' },
    { id: 'existingclaim', label: 'Existingclaim' },
];


const Claims = () => {
  const [activeTab, setActiveTab] = useState('newclaim');

  return (
    <div>
      <div className='mt-4 mx-4'>
        <h1 className='text-3xl font-bold text-gray-800'>
          Want to raise a claim?
        </h1>
        <p className='text-black-500 mb-4'>Submit a new claim or view your existing claims</p>
      </div>
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className='mt-4'>
        {activeTab === 'newclaim' ? <Newclaim /> : <Existingclaim/>} 
        </div>
    </div>
  )
}

export default Claims
