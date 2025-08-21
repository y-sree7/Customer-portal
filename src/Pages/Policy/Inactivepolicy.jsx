import React from 'react'
import Table from "../../components/common/Table.jsx";
import Button from "../../components/common/Button.jsx";
import { Download } from 'lucide-react';

const Inactivepolicy = () => {
    const columns = [
        {key : 'policyNumber', label: 'Policy Number'},
        {key : 'policyType', label: 'Policy Type'},
        {key : 'monthlyPremium', label: 'Monthly Premium'},
        {key : 'premiumAmount', label: 'Premium Amount'},
        {key : 'effectiveDate', label: 'Effective Date'},
        {key : 'expiryDate', label: 'Expiry Date'},
        {key : 'documents', label: 'Documents'},
        {key : 'actions', label: 'Actions'}
    ]
    const data = [
        {
            policyNumber: 'POL12345',
            policyType: 'Health',
            monthlyPremium: '$100',
            premiumAmount: '$1200',
            effectiveDate: 'Jan 1, 2024',
            expiryDate: 'Jan 1, 2025',
            documents: <Button leftIcon={<Download size={14}/>} label="" variant="outline"></Button>,
            actions: 'Edit | Delete'
        },
        // Add more rows as needed
        {
            policyNumber: 'POL67890',
            policyType: 'Auto',
            monthlyPremium: '$80',
            premiumAmount: '$960',
            effectiveDate: 'Feb 1, 2024',
            expiryDate: 'Feb 1, 2025',
            documents: <Button leftIcon={<Download size={14}/>} label="" variant="outline"></Button>,
            actions: 'Edit | Delete'
        }
    ]
  return (
    <div className='p-6'>
        <Table columns={columns} data={data} />
    </div>
  )
}

export default Inactivepolicy