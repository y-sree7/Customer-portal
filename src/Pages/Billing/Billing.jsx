import React, {useState }from 'react'
import Overview from '../Billing/Overview.jsx';
import Notifications from '../Billing/Notifications.jsx';
import Refund from '../Billing/Refund';
import Autopay from '../Billing/Autopay';
import Payment from '../Billing/Payment';
import Tabs  from '../../components/common/Tabs.jsx';


const tabs = [
    { id: 'overview', label: ' Overview' },
    { id: 'payment', label: 'Payment' },
    {id:'autopay',label:'Autopay'},
    { id: 'refund', label: ' Refund' },
    { id: 'notifications', label: 'Notifications' },
];

const Billing = () => {
    const [activeTab, setActiveTab] = useState('overview');
  return (
    <div className='p-6'>
        <h1 className='text-2xl font-bold text-black'>Billing & Payments</h1>
        <p className='text-sm text-gray-600 mb-4'>Manage your billing preferences and records </p>
        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        
        {activeTab === 'overview' && <Overview/>}
        {activeTab === 'payment' && <Payment/>}
        {activeTab === 'autopay' && <Autopay/>}
        {activeTab === 'refund' && <Refund/>}
        {activeTab === 'notifications' && <Notifications/>}



    </div>
  )
}

export default Billing