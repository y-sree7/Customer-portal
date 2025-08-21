import React from 'react'

const Tabs = ({ tabs = [], activeTab, onTabChange }) => {
  return (
    <div className='flex space-x-6 border-b border-gray-200 pb-2'>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center pb-2 transition-colors ${
              isActive ? 'text-gray-600 font-semibold border-b-2 border-[#37517e]':'text-gray-500'
            }`}
          >
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default Tabs