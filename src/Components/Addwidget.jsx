import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faXmark} from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useState } from 'react'
import sourcedata from '../Data/data.json';

function Addwidget({ onClose, onConfirm, selectedWidgets }) {
  const tabs = sourcedata.map(cat => {
    const match = cat.Category.match(/^(.*?)(?: Dashboard)?$/);
    return match ? match[1] : cat.Category;
  });
  const [activeTab, setActiveTab] = useState(0);
  const widgets = sourcedata[activeTab]?.widget || [];
  const [checked, setChecked] = useState(selectedWidgets[activeTab] || widgets.map(() => true));

  useEffect(() => {
    setChecked(selectedWidgets[activeTab] || widgets.map(() => true));
  }, [activeTab, selectedWidgets]);

  return (
  <div className='fixed inset-0 flex items-center justify-center z-50 px-2 py-6 lg:items-start lg:justify-end lg:top-4 lg:right-4 lg:left-auto lg:bottom-auto'>
      <div className='bg-white rounded-lg shadow-lg w-full max-w-2xl relative mx-2 sm:mx-4 md:mx-8 lg:mx-auto' style={{maxWidth: '95vw'}}>
        {/* Header */}
        <div className='flex items-center justify-between bg-blue-900 px-6 py-3 rounded-t-lg'>
          <h1 className='text-md text-white font-semibold'>Add Widget</h1>
          <button onClick={onClose} className='text-white hover:text-gray-300'>
            <span className="block sm:hidden">
              <FontAwesomeIcon icon={faXmark} className='cursor-pointer' size='sm' />
            </span>
            <span className="hidden sm:block">
              <FontAwesomeIcon icon={faXmark} className='cursor-pointer' size='lg' />
            </span>
          </button>
        </div>
        {/* Content */}
        <div className='px-6 py-4 h-100 overflow-y-auto'>
          <h2 className='text-base font-medium mb-2 text-gray-700'>Personalise your dashboard by adding the following widget</h2>
          {/* Tabs */}
          <div className='flex border-b mb-4'>
            {tabs.map((tab, idx) => (
              <button
                key={tab}
                className={`px-4 py-2 font-medium text-sm focus:outline-none ${activeTab === idx ? 'border-b-2 border-blue-900 text-blue-900' : 'text-gray-500'}`}
                onClick={() => setActiveTab(idx)}
              >
                {tab}
              </button>
            ))}
          </div>
          {/* Widget List */}
          <div className='space-y-3'>
            {widgets.map((widget, idx) => (
              <label key={widget.name} className='flex items-center bg-gray-50 border rounded px-3 py-2'>
                <input
                  type='checkbox'
                  checked={checked[idx]}
                  onChange={() => {
                    const newChecked = [...checked];
                    newChecked[idx] = !newChecked[idx];
                    setChecked(newChecked);
                  }}
                  className='mr-2 accent-blue-900 h-4 w-4 rounded'
                />
                <span className='text-gray-700 text-sm'>{widget.name}</span>
              </label>
            ))}
          </div>
        </div>
        {/* Footer Buttons */}
        <div className='flex justify-end gap-2 px-6 py-4 border-t bg-gray-50 rounded-b-lg'>
          <button onClick={onClose} className='px-4 py-2 rounded bg-white border text-gray-700 hover:bg-gray-100'>Cancel</button>
          <button
            className='px-4 py-2 rounded bg-blue-900 text-white hover:bg-blue-800'
            onClick={() => onConfirm(activeTab, checked)}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default Addwidget