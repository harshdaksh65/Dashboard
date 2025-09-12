import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import {faChartSimple} from "@fortawesome/free-solid-svg-icons";

import Widget from "./Widget";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

function Dashboard({ sourcedata, selectedWidgets, activeTab, onAddWidget, onRemoveWidget, searchQuery }) {
  // Filter widgets based on selectedWidgets (checked status)
  const filteredData = sourcedata.map((category, idx) => {
    // Only include widgets that are selected (checked)
    const filteredWidgets = category.widget.filter((_, wIdx) => selectedWidgets[idx]?.[wIdx]);
    return { ...category, widget: filteredWidgets };
  });
  // If searchQuery is present, further filter by widget name
  const finalData = searchQuery.trim()
    ? filteredData.map((category) => {
        const filteredWidgets = category.widget.filter((widget) =>
          widget.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        return { ...category, widget: filteredWidgets };
      }).filter(cat => cat.widget.length > 0)
    : filteredData;

  return (
    <div className="min-h-screen p-6">
      <div className="flex flex-col gap-4 max-w-7xl mx-auto">
        {finalData.map((category, idx) => (
          <div key={category.Category} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">{category.Category}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {category.widget.map((widgetData, wIdx) => (
                <div className="relative" key={widgetData.name}>
                  <Widget sourcedata={widgetData} />
                  <button
                    className="absolute top-2 right-2 text-gray-400 hover:text-red-500 z-10"
                    onClick={() => onRemoveWidget(idx, wIdx)}
                    title="Remove Widget"
                  >
                    <FontAwesomeIcon icon={faXmark} className='cursor-pointer' size='lg' />
                  </button>
                </div>
              ))}
              <div className="flex justify-center items-center bg-white rounded-lg shadow-sm p-6">
                <button
                  className="mr-2 bg-white text-gray-500 px-3 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100"
                  onClick={() => onAddWidget(idx)}
                >
                  <FontAwesomeIcon icon={faPlus} size="sm" className="ml-2" />
                  {" "}Add Widget
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
