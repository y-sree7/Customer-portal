import React from 'react'
import Table from "../../components/common/Table.jsx";
import Button from "../../components/common/Button.jsx";  
import { Download } from 'lucide-react';

const Existingclaim = () => {
    const columns = [
        {key : 'claim id', label: 'Claim ID'},
        {key : 'policy number', label: 'Policy Number'},
        {key : 'claim type', label: 'Claim Type'},
        {key : 'incident date', label: 'Incident Date'},
        {key : 'field on', label: 'Filed On'},
        {key : 'status', label: 'Status'},
        {key : 'last updated', label: 'Last Updated'},
        {key : 'claim amount', label: 'Claim Amount'},
        {key : 'supporting docs', label: 'Supporting Docs'},
    ];
    const data = [
        {
            'claim id': 'CLM12345',
            'policy number': 'POL12345',
            'claim type': 'Health',
            'incident date': 'Jan 1, 2024',
            'field on': 'Jan 2, 2024',
            'status': 'Pending',
            'last updated': 'Jan 3, 2024',
            'claim amount': '$5000',
            'supporting docs': <Button leftIcon={<Download size={14}/>} label="" variant="outline" />
        },
        {
            'claim id': 'CLM67890',
            'policy number': 'POL67890',
            'claim type': 'Auto',
            'incident date': 'Feb 1, 2024',
            'field on': 'Feb 2, 2024',
            'status': 'Approved',
            'last updated': 'Feb 3, 2024',
            'claim amount': '$3000',
            'supporting docs': <Button leftIcon={<Download size={14}/>} label="" variant="outline" />
        }
    ]
    
  return (
    <div>
        <h1 className="text-2xl font-bold mb-4">Existing Claims</h1>
        <Table columns={columns} data= {data} />

    </div>
  )
}

export default Existingclaim