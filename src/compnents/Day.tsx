import React, { useState } from "react";

type AdventDay = {
  emoji: string;
  message: string;
  color: string;
};

type DayProps = {
  day: AdventDay;
  date: Date
};


export const Day: React.FC<DayProps> = ({ day, date }) => {

  const [open, setOpen] =  useState<boolean>(false)

  if (date<=new Date()){
    if (open){
      return (
      <div className="open card" style={{backgroundColor: day.color}}>
          <h2>{date.getDate()}</h2>
          <h1>{day.emoji}</h1>
          <p>{day.message}</p>
      </div>
    );
    }
    else{
      return(
      <div className="will-open card" onClick={()=>setOpen(true)}>
        <h1>CLICK!</h1>
      </div>
    )
    }
    
  }
  else{
    return(
      <div className="closed card">
        <h1>{date.getDate()}</h1>
      </div>
    )
  }
  
};
