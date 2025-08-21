import React from 'react'

const Button = ({ label,onClick, type = "button", className = "",leftIcon, variant="primary"}) => {
  const baseStyles="inline-flex font-medium items-center rounded px-4 py-3 gap-2";
  const variants ={
    primary:"bg-blue-950 text-white hover:bg-blue-900",
    secondary:"bg-green-600 text-white hover:bg-red-700",
    outline:"border border-blue-950 text-black-100 bg-black-200 hover:bg-gray-100 hover:text-black",
    white:"bg-white text-white-200 border border-gray-950 hover:bg-gray-900",
  };
  const variantClass = variants [variant]|| variants.primary
  
  return (
        <button
        type = {type}
        onClick = {onClick}
        className = {`${baseStyles} ${variantClass} ${className}`}> 
      
        {leftIcon && <span>{leftIcon}</span>}
        {label && <span> {label} </span>}
        </button>

  )
}

export default Button