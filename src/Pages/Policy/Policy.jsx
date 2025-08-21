import React, {useState} from 'react'
import Activepolicy from './Activepolicy.jsx';
import Inactivepolicy from './Inactivepolicy';  
import Tabs from '../../components/common/Tabs.jsx';
import Dropdown from '../../components/common/Dropdown.jsx';
import Textfield from '../../components/common/Textfield.jsx';

const tabs = [
    { id: 'active', label: 'Active Policies' },
    { id: 'inactive', label: 'Inactive Policies' },
];


const Policy = () => {
    const[activeTab, setActiveTab] = useState('active');
    const[filter, setFilter] = useState('');


const policyOptions = [
    { label: "Auto", value: "auto" },
    { label: "Home", value: "home" },
    { label: "Life", value: "life" },
    { label: "Health", value: "health" }

];
    
  return (
    <div className='mt-4 mx-4'>
        <h1 className = 'text-3xl font-bold text-gray-800'>
            Policy Management
        </h1>
        <p className='text-black-500 mb-4'>
            view and manage your policies </p>
        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        <div className='flex flex-row mt-4 gap-64'>
        <Textfield
        placeholder="Search by Policy Number" />
            <Dropdown
                
            option = {policyOptions}
            />
        </div>
        <div className='mt-4'>
            <h2 className='text-xl font-semibold mb-2'>
            {activeTab === 'active' ? 'Active Policies' : 'Inactive Policies'}
            </h2>
            {activeTab === 'active' ? <Activepolicy filter={filter} /> : <Inactivepolicy filter={filter} />}
        </div>
    </div>
  )
}

export default Policy
