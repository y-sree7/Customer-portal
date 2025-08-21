import { LibraryBig } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router-dom';

const Sidebar = () => {
    const menuItems = [
      {label :'Policy', path:'/Policy' },
      {label:'Claims', path:'/Claims'},
      {label:'Billing & Payment', path:'/Billing'},
      {label:'Quote',path:'/Quote'},
       {label:'Feedback', path:'/Feedback'},
      ];
  return (
    <ul className='flex bg-white w-54 h-screen text-black text-center leading-14 flex-col'>
        <div className ='text-center text-white bg-blue-950 p-3 mb-8 w-50'>Dashboard</div>
        { menuItems.map((item, index) => (
            <li key={index} className='hover:text-blue-400 cursor-pointer p-2'>
              <Link to={item.path}>{item.label}
              </Link>
            </li>
        ))}


    </ul>
  )
}

export default Sidebar