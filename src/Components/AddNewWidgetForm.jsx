import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import {faCircleMinus} from "@fortawesome/free-solid-svg-icons";

function AddNewWidgetForm({ onSubmit, onCancel, category }) {
  const [name, setName] = useState('');
  const [labels, setLabels] = useState(['']);
  const [data, setData] = useState(['']);
  const [color, setColor] = useState(['']);

  const handleLabelChange = (idx, value) => {
    const newLabels = [...labels];
    newLabels[idx] = value;
    setLabels(newLabels);
  };

  const handleDataChange = (idx, value) => {
    const newData = [...data];
    newData[idx] = value;
    setData(newData);
  };

  const handleColorChange = (idx, value) => {
    const newColor = [...color];
    newColor[idx] = value;
    setColor(newColor);
  };

  const addField = (setter, arr) => setter([...arr, '']);
  const removeField = (setter, arr, idx) => setter(arr.filter((_, i) => i !== idx));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, labels, data: data.map(Number), color });
  };

  return (
    <form className="p-6 bg-white border-2 border-gray-200 rounded-lg shadow-xl w-full max-w-md" onSubmit={handleSubmit}>
      <h2 className="text-lg font-bold mb-4">Add New Widget to {category}</h2>
      <div className="mb-4">
        <label className="block text-gray-700 mb-1 font-semibold">Widget Name</label>
        <input type="text" className="w-full border rounded px-3 py-2" value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-1 font-semibold">Labels</label>
        {labels.map((label, idx) => (
          <div key={idx} className="flex items-center mb-1">
            <input type="text" className="border rounded px-2 py-1 mr-2" value={label} onChange={e => handleLabelChange(idx, e.target.value)} required />
            <button type="button" className="cursor-pointer hover:text-red-500" onClick={() => removeField(setLabels, labels, idx)}><FontAwesomeIcon icon={faCircleMinus} /></button>
          </div>
        ))}
        <button type="button" className="text-blue-500 mt-1 cursor-pointer" onClick={() => addField(setLabels, labels)}>+ Add Label</button>
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-1 font-semibold">Data</label>
        {data.map((d, idx) => (
          <div key={idx} className="flex items-center mb-1">
            <input type="number" className="border rounded px-2 py-1 mr-2" value={d} onChange={e => handleDataChange(idx, e.target.value)} required />
            <button type="button" className="cursor-pointer hover:text-red-500" onClick={() => removeField(setData, data, idx)}><FontAwesomeIcon icon={faCircleMinus} /></button>
          </div>
        ))}
        <button type="button" className="text-blue-500 mt-1 cursor-pointer" onClick={() => addField(setData, data)}>+ Add Data</button>
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-1 font-semibold">Colors</label>
        {color.map((c, idx) => (
          <div key={idx} className="flex items-center mb-1">
            <input type="text" className="border rounded px-2 py-1 mr-2" value={c} onChange={e => handleColorChange(idx, e.target.value)} required />
            <button type="button" className="cursor-pointer hover:text-red-500" onClick={() => removeField(setColor, color, idx)}><FontAwesomeIcon icon={faCircleMinus} /></button>
          </div>
        ))}
        <button type="button" className="text-blue-500 mt-1 cursor-pointer" onClick={() => addField(setColor, color)}>+ Add Color</button>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" className="px-4 py-2 rounded bg-gray-200 text-gray-700 cursor-pointer" onClick={onCancel}>Cancel</button>
        <button type="submit" className="px-4 py-2 rounded bg-blue-900 text-white cursor-pointer">Add Widget</button>
      </div>
    </form>
  );
}

export default AddNewWidgetForm;
