import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import {faRotate} from "@fortawesome/free-solid-svg-icons";
import {faEllipsisVertical} from "@fortawesome/free-solid-svg-icons";
import {faClock} from "@fortawesome/free-solid-svg-icons";
import {faChevronDown} from "@fortawesome/free-solid-svg-icons";
import Addwidget from './Addwidget';


function Navbar({ onAddWidget }) {
  return (
    <div className='flex items-center justify-between h-16 mb-4 '>
        <div className='text-2xl font-bold text-gray-700'>
            CNAPP Dashboard
        </div>
        <div>
            <button onClick={onAddWidget} className='mr-2 bg-white text-gray-500 px-3 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100'>
                Add Widget <FontAwesomeIcon icon={faPlus} size='sm' className="ml-2"/>
            </button>
            <button className='mr-2 bg-white text-gray-500 px-3 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100'>
                <FontAwesomeIcon icon={faRotate} size='sm' />
            </button>
            <button className='mr-2 bg-white text-gray-500 px-2 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100'>
                <FontAwesomeIcon icon={faEllipsisVertical} size='sm' />
            </button>
            <button className='mr-2 bg-white text-gray-500 px-3 py-1 border-2 border-blue-500 rounded-lg cursor-pointer hover:bg-gray-100'>
                <FontAwesomeIcon icon={faClock} size='sm' color='blue' /> <span className='text-sm text-center text-blue-800'> Last 2 days <FontAwesomeIcon icon={faChevronDown} /></span>
            </button>
        </div>
    </div>
  )
}

export default Navbar