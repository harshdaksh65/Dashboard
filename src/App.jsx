import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Dashboard from './Components/Dashboard'
import Addwidget from './Components/Addwidget'
import AddNewWidgetForm from './Components/AddNewWidgetForm'


import sourcedata from './Data/data.json';

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [widgets, setWidgets] = useState(sourcedata.map(cat => [...cat.widget]));
  const [showAddWidget, setShowAddWidget] = useState(false);
  const [showAddNewWidgetForm, setShowAddNewWidgetForm] = useState(false);
  const [addWidgetCategoryIdx, setAddWidgetCategoryIdx] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedWidgets, setSelectedWidgets] = useState(sourcedata.map(cat => cat.widget.map(() => true)));

  const handleConfirm = (tabIdx, checkedArr) => {
    setSelectedWidgets(prev => {
      const updated = [...prev];
      updated[tabIdx] = checkedArr;
      return updated;
    });
    setActiveTab(tabIdx);
    setShowAddWidget(false);
  };

  const handleAddWidgetClick = (categoryIdx) => {
    setAddWidgetCategoryIdx(categoryIdx);
    setShowAddNewWidgetForm(true);
  };

  const handleAddNewWidget = (widgetData) => {
    if (addWidgetCategoryIdx !== null) {
      setWidgets(prev => {
        const updated = [...prev];
        updated[addWidgetCategoryIdx] = [...updated[addWidgetCategoryIdx], widgetData];
        return updated;
      });
      setSelectedWidgets(prev => {
        const updated = [...prev];
        updated[addWidgetCategoryIdx] = [...updated[addWidgetCategoryIdx], true];
        return updated;
      });
    }
    setShowAddNewWidgetForm(false);
    setAddWidgetCategoryIdx(null);
  };

  const handleRemoveWidget = (catIdx, widgetIdx) => {
    setWidgets(prev => {
      const updated = [...prev];
      updated[catIdx] = updated[catIdx].filter((_, i) => i !== widgetIdx);
      return updated;
    });
    setSelectedWidgets(prev => {
      const updated = [...prev];
      updated[catIdx] = updated[catIdx].filter((_, i) => i !== widgetIdx);
      return updated;
    });
  };

  return (
    <div className="app-container bg-[#f0f5fa] p-4 min-h-screen">
      <Navbar
        onAddWidget={() => setShowAddWidget(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <Dashboard
        sourcedata={widgets.map((widgetArr, idx) => ({ ...sourcedata[idx], widget: widgetArr }))}
        selectedWidgets={selectedWidgets}
        activeTab={activeTab}
        onAddWidget={handleAddWidgetClick}
        onRemoveWidget={handleRemoveWidget}
        searchQuery={searchQuery}
      />
      {showAddWidget && (
        <Addwidget
          onClose={() => setShowAddWidget(false)}
          onConfirm={handleConfirm}
          selectedWidgets={selectedWidgets}
        />
      )}
      {showAddNewWidgetForm && (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50">
          <AddNewWidgetForm
            category={addWidgetCategoryIdx !== null ? sourcedata[addWidgetCategoryIdx].Category : ''}
            onSubmit={handleAddNewWidget}
            onCancel={() => setShowAddNewWidgetForm(false)}
          />
        </div>
      )}
    </div>
  );
}

export default App