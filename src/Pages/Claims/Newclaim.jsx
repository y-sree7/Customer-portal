import React from 'react'
import Textfield from '../../components/common/Textfield'
import Dropdown from '../../components/common/Dropdown'

const Newclaim = () => {

    const policyOptions = [
    { label: "Auto", value: "auto" },
    { label: "Home", value: "home" },
    { label: "Life", value: "life" },
    { label: "Health", value: "health" }

];
const IncidentOptions = [
  { label: "Accident", value: "accident" },
  { label: "Theft", value: "theft" },
  { label: "Injury", value: "injury" },
  { label: "Damage", value: "damage" },
  { label: "Other", value: "other" }
];

  return (
    <div className=''>
        <h1 className='font-semibold text-3xl text-black '>Policy Information</h1>
      
      <div className='grid grid-cols-2 gap-4 mt-4'>
          <Textfield
             type='text'
             label='Policy Number'
             placeholder='Policy Number'
        ></Textfield>
        <Textfield
          type='text'
          label="Insured Person's Full Name"
          placeholder='Full Name'>
        </Textfield>

        <Textfield
          type='text'
          label='Email'
          placeholder='Email'>
        </Textfield>
        
        <Dropdown
        type='text'
        value=""
        label="Select Policy Type"
        option = {policyOptions}>

        </Dropdown>

        <Textfield
          type='text'
          label='Phone Number'
          placeholder='Phone Number'>
        </Textfield>
      </div>

    <h1 className='font-semibold text-3xl text-black mt-6'>Incident Details</h1>

      <div className='grid grid-cols-2 gap-4 mt-4 spa'>
    
        <Textfield
          type='calender'
          label='Date of Incident'
          placeholder = 'dd-mm-yyyy'>
        </Textfield>
        <Textfield
          type='text'
          label='Loactiom of Incident'
          placeholder='Location of Incident'>
        </Textfield>

        <Textfield
            type='Time'
            label='Time of Incident'
            placeholder='--:--'/>
        <Dropdown
           type='text'
           label='Type of Incident'
           placeholder='Select Incident Type' 
           option = {IncidentOptions}/>
        <Textfield
          type='text'
          label='Brief Description'
          placeholder='Description'/>
        </div>
        
        <h1 className='font-semibold text-3xl text-black mt-6 '>Supporting Documents</h1>
        
        <div className='grid grid-cols-1 gap-4 mt-4 '>
          <Textfield
            type='file'
            label='Upload Document(pdf, jpg, png)'
            placeholder='Click to upload'/>
        </div>

            <h1 className='font-semibold text-3xl text-black mt-6'>Declaration & Consent</h1>

            <div className='grid grid-cols-1 mt-4 '>
              <Textfield
              type='text'
              label='Digital Signature(Full Name)'
              placeholder='Enter your full name to sign' />
        </div>
    </div>
  )
}

export default Newclaim