import React from 'react';

import Table from '../../components/common/Table';
import Textfield from '../../components/common/Textfield.jsx';
import Button from '../../components/common/Button';
import { Download } from 'lucide-react';
import { Dropdown } from '../../components/common';

const Overview = () => {
    const status=[
    { label: "Paid", value: "paid" },
    { label: "Failed", value: "failed" },
    { label: "Refund", value: "refund" },
    { label: "Upcoming", value: "upcoming" }

    ]
    const columns = [
        {key:'date', label:'Date'},
        {key:'invoiceNumber', label:'Invoice Number'},
        {key: 'policyType', label:'Policy Type'},
        {key: 'amount', label:'Amount'},
        {key:'status', label:'Status'},
        {key:'paymentMethod', label:'Payment Method'},
        {key:'actions', label:'Actions'}
    ];
    const data = [
        { 
            date: '15/01/2024',
            invoiceNumber: 'INV12345',
            policyType: 'Health',
            amount: '$100',
            status: 'Paid',
            paymentMethod: 'VISA **** 2345',
            actions: <Button leftIcon={<Download size={14}/>} label="" variant="outline"></Button>
        },
        {
            date: '17/02/2024',
            invoiceNumber: 'INV67890',
            policyType: 'Auto',
            amount: '$80',
            status: 'Failed',
            paymentMethod: 'VISA **** 3456',
            actions: <Button leftIcon={<Download size={14}/>} label="" variant="outline" ></Button>
        },
        {
            date: '20/03/2024',
            invoiceNumber: 'INV54321',
            policyType: 'Home',
            amount: '$150',
            status: 'Paid',
            paymentMethod: 'VISA **** 2345',
            actions: <Button leftIcon={<Download size={14}/>} label="" variant="outline"></Button>
        }
    ]
  return (
    <div className='p-4 space-y-6'>
        <h1 className='flex font-bold text-3xl text-black pb-4'>Billing History</h1>
        <div className='flex flex-wrap gap-3 items-center'>
        <div className='flex items-center border border-white rounded-md px-3 py-2 text-sm bg-white'>
        <span className='mr-2 text-gray-500'>
            📅
        </span>
        <Textfield
        type='text'
        placeholder='dd-mm-yyyy'
        className='outline-none w-full'/>
        </div>
        <div className='flex items-center border-white '>
            <span className='mr-2 text-gray-500'>
                📅
            </span>
            <Textfield
            type='text'
            placeholder='dd-mm-yyyy'
            className='outline-none w-full'/>
        </div>
        <Dropdown
        type='text'
        option={status}/>
        </div>
        <Table columns={columns} data={data} />
    </div>
  )
}

export default Overview