import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { faRotate } from "@fortawesome/free-solid-svg-icons";
import { faEllipsisVertical } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Addwidget from "./Addwidget";

function Navbar({ onAddWidget, searchQuery, setSearchQuery }) {
  return (
    <nav className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 h-auto sm:h-16 mb-4 px-2">
      <div className="text-xl sm:text-2xl font-bold text-gray-700 py-2 sm:py-0">
        CNAPP Dashboard
      </div>
      <div className="flex items-center border-2 border-gray-400 rounded-full px-3 py-1 mr-2 w-60 lg:w-80 bg-white">
        <input
          type="text"
          placeholder="Search widget..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 outline-none bg-transparent text-md font-semibold text-gray-600"
        />
        <FontAwesomeIcon icon={faMagnifyingGlass} className="text-gray-400 ml-2" />
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        
        <button
          onClick={onAddWidget}
          className="bg-white text-gray-500 px-3 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 flex items-center">
          <span className="hidden sm:inline">Add Widget</span>
          <FontAwesomeIcon icon={faPlus} size="sm" className="ml-2" />
        </button>
        <button className="bg-white text-gray-500 px-3 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100">
          <FontAwesomeIcon icon={faRotate} size="sm" />
        </button>
        <button className="bg-white text-gray-500 px-2 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100">
          <FontAwesomeIcon icon={faEllipsisVertical} size="sm" />
        </button>
        <button className="bg-white text-gray-500 px-3 py-1 border-2 border-blue-500 rounded-lg cursor-pointer hover:bg-gray-100 flex items-center">
          <FontAwesomeIcon icon={faClock} size="sm" color="blue" />
          <span className="text-sm text-center text-blue-800 ml-1">
            {" "}
            Last 2 days <FontAwesomeIcon icon={faChevronDown} />
          </span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
