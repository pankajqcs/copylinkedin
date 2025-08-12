/* CalendarContainer.tsx */
'use client';

import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

const CalendarContainer = () => {
  const [events, setEvents] = useState([
    { title: 'Stand‑up Meeting',  start: '2025-07-11T10:00:00', end: '2025-07-11T10:30:00' },
    { title: 'Project Planning', start: '2025-07-13T14:00:00', end: '2025-07-13T15:30:00' }
  ]);

  /* click‑to‑add helper */
  const handleDateClick = (info) => {
    const title = prompt('Enter event title:');
    if (!title) return;
    setEvents(prev => [
      ...prev,
      {
        title,
        start: info.dateStr.length === 10          // dayCell click (YYYY‑MM‑DD)
          ? `${info.dateStr}T09:00:00`
          : info.dateStr                            // exact date‑time slot click
      }
    ]);
  };

  /* simple event click */
  const handleEventClick = (info) => alert(`Event: ${info.event.title}`);

  const dayHeaderContent = (arg) => {
      return (
    <div className="flex flex-col items-center py-1">
      <span className="text-xs font-medium">
        {arg.date.toLocaleDateString('en-US', { weekday: 'short' })}
      </span>
      <span className="text-sm font-semibold">
        {arg.date.toLocaleDateString('en-US', { day: '2-digit' })}
      </span>
    </div>
  );
  };

  return (
    <div className="p-4 h-[90vh]">
      <FullCalendar
  plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
  initialView="dayGridMonth"
  headerToolbar={{
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay'
  }}
  events={events}
  dateClick={handleDateClick}
  eventClick={handleEventClick}
  dayHeaderContent={dayHeaderContent}
  slotLabelFormat={{
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }}
  slotLabelContent={(arg) => {
    return (
      <span className="text-xs text-gray-600">
        {arg.time.text}
      </span>
    );
  }}
  slotMinTime="08:00:00"
  slotMaxTime="20:00:00"
  height="100%"
/>
    </div>
  );
};

export default CalendarContainer;
