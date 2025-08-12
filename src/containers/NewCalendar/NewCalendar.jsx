'use client';

import { useState } from 'react';
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';

import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';

// Icons
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

const locales = {
    'en-US': enUS,
};

const localizer = dateFnsLocalizer({
    parse,
    format,
    startOfWeek,
    getDay,
    locales,
});

const DnDCalendar = withDragAndDrop(Calendar);

export default function CustomCalendar() {
    const [events, setEvents] = useState([]);
    const [activeView, setActiveView] = useState(Views.MONTH);
    const [date, setDate] = useState(new Date());


    // Colors:
    const colors = [
        {
            backgroundColor: "rgb(0,133,255,.2)",
            textColor: "#0085FF",
            id: 1,
        },
        {
            backgroundColor: "rgb(255,150,27,.2)",
            textColor: "#FF9F2D",
            id: 2,
        },
        {
            backgroundColor: "rgb(255,59,59,.2)",
            textColor: "#E92C2C",
            id: 3,
        }
    ]

    const pickRandomColour = () =>
        colors[Math.floor(Math.random() * colors.length)];


    const handleSelectSlot = ({ start, end }) => {
        const title = prompt('Enter event title');
        if (!title) return;

        const colour = pickRandomColour();          // pick once
        setEvents([
            ...events,
            { title, start, end, ...colour }          // store it on the event
        ]);
    };

    const handleSelectEvent = (event) => {
        alert(`Event: ${event.title}`);
    };

    const handleEventDrop = ({ event, start, end, isAllDay }) => {
        const updatedEvent = { ...event, start, end, allDay: isAllDay };
        const updatedEvents = events.map((e) =>
            e === event ? updatedEvent : e
        );
        setEvents(updatedEvents);
    };

    // Date Design  number ---------------------------------------------------------------------------------
    function CustomDateHeader({ label, date }) {
        const today = new Date();
        const isToday =
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear();

        return (
            <div
                className={`p-1 flex justify-start text-[1.3rem] font-medium ${isToday ? '' : 'text-gray-700'
                    }`}
            >
                {label}
            </div>
        );
    }


    // Date Design ------------------------------------------------------------------------------------
    function CustomDateCellWrapper({ children, value }) {
        const isToday = new Date().toDateString() === value.toDateString();
        const isWeekend = value.getDay() === 0 || value.getDay() === 6;

        return (
            <div
                className={`relative border-b-[1px] overflow-x-hidden border-r-[1px] border-[#e0e0e0] w-[100%] h-full ${isWeekend ? 'bg-gray-50' : 'bg-white'
                    } ${isToday ? 'bg-[#e0eeff]' : ''}`}
            >
                {children}
            </div>
        );
    }


    // Event Design -----------------------------------------------------------------------------------------
    function CustomEvent({ event }) {

        return (
            <div className=" max-w-full truncate w-auto px-[.25rem] py-[.5rem] rounded text-xs shadow-md transition-all" style={{ backgroundColor: event.backgroundColor, color: event.textColor,maxWidth: '100%', display: 'block', }} title={event.title} >
                <strong>{event.title}</strong>
            </div>
        );
    }


    const eventStyleGetter = () => {
        return {
            className: '',
            style: {
                width: 'auto',
                maxWidth:"100%",
                display: "inline-block",
                backgroundColor: 'transparent',
                border: 'none',
                boxShadow: 'none',
                padding: 0,
            },
        };
    };

    // ToolBar ---------------------------------------------------------------------------------------------
    function CustomToolbar({ label, onNavigate, onView, view, views }) {
        return (
            <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-2 select-none">

                {/* Left Controls */}
                <div className="flex items-center gap-[1px]">
                    <button
                        onClick={() => onNavigate('PREV')}
                        className="w-[1.75rem] bg-[#F4F4F5] h-[2.4rem]  flex justify-center items-center rounded-s-[.4rem]"
                    >
                        <IoIosArrowBack className='text-[1rem] font-bold' />
                    </button>
                    <button
                        onClick={() => onNavigate('TODAY')}
                        className="w-[4.4rem] bg-[#F4F4F5] text-[.87rem] text-[#52525B]  h-[2.4rem] flex justify-center items-center"
                    >
                        Today
                    </button>
                    <button
                        onClick={() => onNavigate('NEXT')}
                        className="w-[1.75rem] bg-[#F4F4F5] h-[2.4rem] py-[.46rem] flex justify-center items-center rounded-e-[.4rem]"
                    >
                        <IoIosArrowForward className='text-[1rem] font-bold' />
                    </button>
                </div>

                {/* Right View Switcher */}
                <div className=" w-[12rem] h-[2.3rem] bg-[#F3F3F4] rounded-[.5rem] flex justify-between items-center gap-[3px] px-[.25rem] py-[.25rem] select-none">
                    {views.map((v) => (
                        <p
                            key={v}
                            onClick={() => onView(v)}
                            className={` w-[3.68rem] h-[100%] text-[.93rem] rounded-[.5rem] capitalize ${view === v
                                ? 'bg-[#ffffff] text-[#000000] shadow-[0px_6px_21px_-11px_rgba(66,68,90,1)]'
                                : 'bg-transparent  text-[#52525B]'
                                } flex justify-center items-center cursor-pointer`}
                        >
                            {v}
                        </p>
                    ))}
                </div>

                {/* Center Label */}
                <div className="text-lg w-[20%] font-semibold text-gray-700 flex justify-between items-center">
                    <p className='text-[.9rem] text-[#000000] font-normal'>{label}</p>
                    <button className='text-[.93rem] text-[#ffffff] bg-[#2597F0] rounded-[.5rem] border-none cursor-pointer px-[1rem] py-[.3rem]'>Create Post</button>
                </div>
            </div>
        );
    }




    return (
        <div className="p-4 w-[100%] h-[90vh] bg-[#f5f9ff] px-[.8rem] py-[1.25rem] rounded-tl-[.2rem]">
            <div className="innerCalendarContainer w-[100%] h-[100%] overflow-y-scroll bg-[#ffffff] pt-[.93rem] px-[1.06rem] no-scrollbar">

            

            <DnDCalendar
                localizer={localizer}
                events={events}
                date={date} // 👈 required for navigation
                onNavigate={(newDate) => setDate(newDate)}
                startAccessor="start"
                endAccessor="end"
                selectable
                onSelectSlot={handleSelectSlot}
                onSelectEvent={handleSelectEvent}
                view={activeView}
                onView={(view) => setActiveView(view)}
                views={['day', 'week', 'month']}
                step={30}
                popup
                style={{ height: '100%' }}
                draggableAccessor={() => true}
                onEventDrop={handleEventDrop}
                resizable
                components={{
                    toolbar: CustomToolbar,
                    month: {
                        dateHeader: CustomDateHeader,
                    },
                    dateCellWrapper: CustomDateCellWrapper,
                    event: CustomEvent,
                }}
                eventPropGetter={eventStyleGetter}
            />

            </div>
        </div>
    );
}
