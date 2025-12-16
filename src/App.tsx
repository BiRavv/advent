import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';
import { Day } from './compnents/Day';

type AdventDay = {
  emoji: string;
  message: string;
  color: string;
};

type AdventCalendarData = {
  [date: string]: AdventDay;
};

function App() {

  const [data, setData] = useState<AdventCalendarData>({});

  useEffect(() => {
    fetch("/days.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load advent calendar");
        }
        return res.json();
      })
      .then((json: AdventCalendarData) => {
        setData(json);
      })
  }, []);

  return (
    <>
      <div id = "calendar">
        {Object.entries(data).map(([date, day]) => (<Day key={date} date={new Date(new Date().getFullYear() +"-"+date)} day={day} />))}
      </div>
    </>
  )
}

export default App
