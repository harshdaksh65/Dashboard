import React from "react";

// ...existing code...
import { Chart as ChartJS } from "chart.js/auto";
import { Doughnut } from "react-chartjs-2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faChartSimple} from "@fortawesome/free-solid-svg-icons";


function Widget( {sourcedata}) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-700">{sourcedata.name}</h3>
      </div>

      <div className="flex items-center justify-between">
        <div className="w-32 h-32">
          {(sourcedata.labels && sourcedata.labels.length > 0 && sourcedata.data && sourcedata.data.length > 0) ? (
            <Doughnut
              data={{
                labels: sourcedata.labels,
                datasets: [
                  {
                    data: sourcedata.data,
                    backgroundColor: sourcedata.color,
                    hoverBackgroundColor: sourcedata.color,
                    cutout: "70%",
                    borderWidth: 0,
                    radius: "80%",
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false }, 
                },
              }}
            />
          ) : (
            <div></div>
          )}
        </div>

        {(sourcedata.labels && sourcedata.labels.length > 0) ? (
          <div className="ml-6 space-y-3">
            {sourcedata.labels.map((label, index) => (
              <div className="flex items-center space-x-2" key={index}>
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: sourcedata.color ? sourcedata.color[index] : '#ccc' }}></span>
                <span className="text-sm text-gray-700">{label} ({sourcedata.data ? sourcedata.data[index] : 0})</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center w-full h-32">
            <div className="flex flex-col items-center justify-center">
              <FontAwesomeIcon icon={faChartSimple} className="text-gray-300 mb-2" size="3x" />
              <span className="text-sm text-gray-500">No graph data available!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Widget;
