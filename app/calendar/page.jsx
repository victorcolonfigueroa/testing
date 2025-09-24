"use client";

import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function SimpleCalendar() {
  const [value, onChange] = useState(new Date());

  return (
    <div className='flex justify-center items-center h-screen bg-gray-900'>
      <Calendar onChange={onChange} value={value}  className={"bg-black rounded-md text-black min-h-[50dvh] w-auto"}/>
    </div>
  );
}
