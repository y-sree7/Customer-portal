import React from 'react'

const Textfield = ( {
    type = "text",
    value,
    label,
    onChange,
    required,
    placeholder = "",
    className = "",
}) => {
    return (
    <div className='flex flex-col space-y-1'>
        <label className='text-sm font-medium text-gray-700'>{label}

        </label>
        <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange= {onChange}
        className = 'px-4 py-2 border border-gray-300 rounded-lg w-full'

        >
        </input>
        </div>
  )
}

export default Textfield