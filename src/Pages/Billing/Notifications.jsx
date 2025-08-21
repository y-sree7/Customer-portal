import React from 'react'
import {Button,Card} from '../../components/common';


const Notifications = () => {
  return (
    <div className='space-y-4 p-6 min-h-screen'>
        <h1 className='text-black font-bold text-2xl'>Notification Preferences </h1>
        <div>
        <Card
        tittle="Email Alerts"
        message="Receive billing alerts via email"
        button={<Button label="Enabled" variant="primary" />}/>
       </div>
       <div>
        <Card
        tittle="SMS Alerts"
        message="Receive billing alerts via text message"
        button={<Button label="Disabled" variant="outline" />}/>
       </div>

       <div>
        <Card
        tittle="Push Notifications"
        message="Receive billing alerts as push notifications"
        button={<Button label="Enabled" variant="primary" />}/>
       </div>
          <div className='justify-end '>
            <Button
             label='Save preferences'
             variant='primary'/>
           </div>
        
    </div>
  )
}

export default Notifications