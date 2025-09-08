import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import {faChartSimple} from "@fortawesome/free-solid-svg-icons";

import sourcedata from "../Data/data.json";
import Widget from "./Widget";

function Dashboard() {
  return (
    <div className="min-h-screen p-6">
      <div className="flex flex-col gap-4 max-w-7xl mx-auto">
        {sourcedata.map((category, idx) => (
          <div key={idx} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">{category.Category}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {category.widget.map((widgetData, wIdx) => (
                <Widget key={wIdx} sourcedata={widgetData} />
              ))}
              <div className="flex justify-center items-center bg-white rounded-lg shadow-sm p-6">
                <button className="mr-2 bg-white text-gray-500 px-3 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100">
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
