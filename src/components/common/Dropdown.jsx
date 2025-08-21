import React from 'react'

const Dropdown = ({option =[], onChange ,label,value}) => {

  return (
    <div>
        <select
        label= {label}
        value = {value}
        onChange = {onChange}
        className='border rounded-md px-4 py-2 text-sm text-gray-800 shadow-sm w-full'>
          <option value = ' '>Select </option>
          {option.map((option)=> (
            <option key={option.value} value={option.value}>
              {option.label}
              </option>
            ))}

        </select>
    </div>
  )
}

export default Dropdown