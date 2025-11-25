import React from 'react'
import { useState } from 'react';
import Dropdown from '../components/Dropdown';

function DropdownPage() {
      const [selection , setSelection] = useState(''); 
      const options = [
        {
            label: 'Red', value: 'red'},
        {label: 'Green', value: 'green'},
        {label: 'Blue', value: 'blue'}
        ]

  const handleSelection = (value) => {
    console.log("selected value is " + value);
    setSelection(value);
  }
  return (
    <div>
        <Dropdown options ={options} selection = {selection} onSelect={handleSelection} />
  </div>
  )
}

export default DropdownPage