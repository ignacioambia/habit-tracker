import React, { useState } from 'react';
import './App.css';
import axios from 'axios';

const habitsList = [
  "Go to the gym at 6am",
  "Pack gym bag by 18:30am",
  "1 hour study time 13:30 - 14:30",
  "DSA deep work",
  "Daily grading",
  "Sleep more than 7h",
  "Phone/ social limited 7h"
];

function App() {
  const [checked, setChecked] = useState<{ [key: string]: boolean }>({});

  const handleCheckboxChange = (habit: string) => {
    setChecked(prev => ({
      ...prev,
      [habit]: !prev[habit]
    }));
  };

  const saveInformation = () => {
    const checkedHabits = habitsList.map(habit => ({ habit, checked: !!checked[habit] }));
    axios.post('http://localhost:3001/daily', { habits: checkedHabits });
  };

  const elements = Array.from({ length: 365 }).fill(0);

  return (
    <div>
      <div className='calendar'>
        {elements.map((_, i) => <div key={i} className='calendar-item'></div>)}
      </div>
      {habitsList.map(habit => (
        <label className='habit-element' key={habit}>
          <input
            type="checkbox"
            checked={!!checked[habit]}
            onChange={() => handleCheckboxChange(habit)}
          />
          {habit}
        </label>
      ))}
      <button onClick={saveInformation}>save</button>
    </div>
  );
}

export default App;
