import React from "react";
import { Chart as ChartJS } from "chart.js/auto";
import { Doughnut } from "react-chartjs-2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import {faChartSimple} from "@fortawesome/free-solid-svg-icons";

function Dashboard() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-2">
          <h1 className="text-2xl font-semibold text-gray-800">
            CSPM Executive Dashboard
          </h1>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
          {/* Cloud Accounts Widget */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">
                Cloud Accounts
              </h3>
            </div>

            {/* Flex row: chart + labels */}
            <div className="flex items-center justify-between">
              {/* Doughnut Chart */}
              <div className="w-32 h-32">
                <Doughnut
                  data={{
                    labels: ["Connected(2)", "Not Connected(2)"],
                    datasets: [
                      {
                        data: [2, 2],
                        backgroundColor: ["#e1ebff", "#5578ff"],
                        hoverBackgroundColor: ["#e1ebff", "#5578ff"],
                        cutout: "70%",
                        borderWidth: 0,
                        radius: "80%",
                      },
                    ],
                  }}
                  options={{
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false }, // hide default legend
                    },
                  }}
                />
              </div>

              {/* Custom Labels */}
              <div className="ml-6 space-y-3">
                <div className="flex items-center space-x-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: "#e1ebff" }}></span>
                  <span className="text-sm text-gray-700">Connected (2)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: "#5578ff" }}></span>
                  <span className="text-sm text-gray-700">
                    Not Connected (2)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Cloud Account Risk Assessment Widget */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">
                Cloud Account Risk Assessment
              </h3>
            </div>

            {/* Flex row: chart + labels */}
            <div className="flex items-center justify-between">
              {/* Doughnut Chart */}
              <div className="w-32 h-32">
                <Doughnut
                  data={{
                    labels: ["Failed", "Warning", "Not available", "Passed"],
                    datasets: [
                      {
                        data: [7253, 36, 681, 1689],
                        backgroundColor: [
                          "#19a55a",
                          "#c8cddc",
                          "#f7d431",
                          "#b9140f",
                        ],
                        hoverBackgroundColor: [
                          "#19a55a",
                          "#c8cddc",
                          "#f7d431",
                          "#b9140f",
                        ],
                        cutout: "70%",
                        borderWidth: 0,
                        radius: "80%",
                      },
                    ],
                  }}
                  options={{
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false }, // hide default legend
                    },
                  }}
                />
              </div>

              {/* Custom Labels */}
              <div className="ml-6 space-y-3">
                <div className="flex items-center space-x-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: "#19a55a" }}></span>
                  <span className="text-sm text-gray-700">Failed (7253)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: "#c8cddc" }}></span>
                  <span className="text-sm text-gray-700">Warning (36)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: "#f7d431" }}></span>
                  <span className="text-sm text-gray-700">
                    Not Available (681)
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: "#b9140f" }}></span>
                  <span className="text-sm text-gray-700">Passed (1689)</span>
                </div>
              </div>
            </div>
          </div>

          {/* CWPP Dashboard Widget */}
          <div className="flex justify-center items-center bg-white rounded-lg shadow-sm p-6">
                {/* <Plus className="w-5 h-5" /> */}
                <button className="mr-2 bg-white text-gray-500 px-3 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100">
                  <FontAwesomeIcon icon={faPlus} size="sm" className="ml-2" />
                  {" "}Add Widget
                </button>
              
          </div>

          {/* Top 5 Namespace Specific Alerts Widget */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">
                Top 5 Namespace Specific Alerts
              </h3>
            </div>

            <div className="flex flex-col items-center justify-center h-32">
                <FontAwesomeIcon icon={faChartSimple} size="2x" />
              <p className="text-sm text-gray-500">No graph data available!</p>
            </div>
          </div>

          {/* Workload Alerts Widget */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-700">
                Workload Alerts
              </h3>
            </div>

            <div className="flex flex-col items-center justify-center h-32">
                <FontAwesomeIcon icon={faChartSimple} size="2x" />
              <p className="text-sm text-gray-500">No graph data available!</p>
            </div>
          </div>

          {/* Add Widget Placeholder */}
          <div className="flex justify-center items-center bg-white rounded-lg shadow-sm p-6">
                {/* <Plus className="w-5 h-5" /> */}
                <button className="mr-2 bg-white text-gray-500 px-3 py-1 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100">
                  <FontAwesomeIcon icon={faPlus} size="sm" className="ml-2" />
                  {" "}Add Widget
                </button>
          </div>
        </div>
      </div>
    </div>
);
}

export default Dashboard;
