import React from 'react';
import Table from '../../components/common/Table.jsx';
import Button from '../../components/common/Button.jsx';
import { Download } from 'lucide-react';

const columns = [
    {key: 'Policy Number', label: 'Policy Number'},
    {key: 'Policy Type', label: 'Policy Type'}, 
    {key: 'Monthly Premium', label: 'Monthly Premium'},
    {key: 'Premium Amount', label: 'Premium Amount'},
    {key: 'Effective Date', label: 'Effective Date'},
    {key: 'Expiry Date', label: 'Expiry Date'},
    {key: 'Documents', label: 'Documents'},
    {key: 'Actions', label: 'Actions'}
];

const data = [
    {
        'Policy Number': 'POL12345',
        'Policy Type': 'Health ',
        'Monthly Premium': '$100',
        'Premium Amount': '$1200',
        'Effective Date': 'Jan 1, 2024',
        'Expiry Date': 'Jan 1, 2025',
        'Documents': <Button leftIcon={<Download size={14}/>} label="" variant="outline"></Button>,
        'Actions': 'Edit | Delete'
    },
    {
        'Policy Number': 'POL67890',
        'Policy Type': 'Auto',
        'Monthly Premium': '$80',
        'Premium Amount': '$960',
        'Effective Date': 'Feb 1, 2024',
        'Expiry Date': 'Feb 1, 2025',
        'Documents': <Button leftIcon={<Download size={14}/>} label="" variant="outline"></Button>,
        'Actions': 'Edit | Delete'
    },
    {
        'Policy Number': 'POL54321',
        'Policy Type': 'Home',
        'Monthly Premium': '$150',
        'Premium Amount': '$1800',
        'Effective Date': 'Mar 1, 2024',
        'Expiry Date': 'Mar 1, 2025',
        'Documents': <Button leftIcon={<Download size={14}/>} label="" variant="outline"></Button>,
        'Actions': 'Edit | Delete'
    },
];

const Activepolicy = () => {
    return (
        <div className='p-6'>
            <Table columns={columns} data={data} />
        </div>
    );
};

export default Activepolicy;