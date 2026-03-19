import React, { useState } from 'react';
import './App.css';
import axios from 'axios';
import { useEffect } from 'react';
import { DateTime } from 'luxon';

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
  const [days, setDays] = useState<{ date: string, grade: number }[]>([]);

  useEffect(() => {
    axios.get('http://localhost:3001/habits').then(response => {
      console.log('Fetched habits:', response.data);
      setDays(response.data);
    });
  }, []);

  const handleCheckboxChange = (habit: string) => {
    setChecked(prev => ({
      ...prev,
      [habit]: !prev[habit]
    }));
  };

  const saveInformation = () => {
    const checkedHabits = habitsList.map(habit => ({ habit, checked: !!checked[habit] }));
    axios.post('http://localhost:3001/habits', { habits: checkedHabits });
  };

  return (
    <div>
      <div className='calendar'>
        {days.map((day, i) => <button key={i} className='calendar-item' title={`Date: ${DateTime.fromISO(day.date).toFormat('dd MMM yy')}, Grade: ${day.grade}`}></button>)}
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
