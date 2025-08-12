'use client';

import dynamic from 'next/dynamic';
import React from 'react';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const HeatMapAnalytics = ({ data = [] }) => {
  // ✅ Generate last 28 days ending at today
  const generateLast28Days = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = [];
    for (let i = 27; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      days.push(date.toISOString().split('T')[0]); // YYYY-MM-DD
    }
    return days;
  };

  const last28Days = generateLast28Days();

  // 📌 Prepare calendar data
  const calendarData = last28Days.map(date => {
    const match = data.find(d => d.date === date);
    return {
      date: date.split('-')[2], // Day only
      fullDate: date,
      count: match ? match.count : 0,
    };
  });

  // ✅ Reverse so today is last
  const reversed = [...calendarData].reverse();

  // 🔁 Slice horizontally (4 rows of 7 days)
  const rows = [];
  for (let i = 0; i < 4; i++) {
    rows.push(reversed.slice(i * 7, (i + 1) * 7));
  }

  // ✅ Just reverse inner rows (left to right), not outer order
  const weeks = rows.map(row => row.reverse()); // Week 4 on top, Week 1 at bottom

  // 🔢 Final series (each row is one series)
  const series = weeks.map((week, idx) => ({
    name: `Week ${4 - idx}`, // Week 4 to Week 1
    data: week.map(day => day.count),
  }));

  const options = {
    chart: {
      type: 'heatmap',
      toolbar: { show: false },
    },
    plotOptions: {
      heatmap: {
        radius: 8,                 
        columnWidth: '70%',        
        rowHeight: '70%',
        shadeIntensity: 0.5,
        radius: 0,
        colorScale: {
          ranges: [
            { from: 0, to: 0, color: '#F0F0F0', name: 'None' },
            { from: 1, to: 10, color: '#B3D9FF', name: 'Low' },
            { from: 11, to: 25, color: '#80C7FF', name: 'Medium' },
            { from: 26, to: 50, color: '#4DB5FF', name: 'High' },
            { from: 51, to: 1000, color: '#2597F0', name: 'Max' },
          ],
        },
        columnWidth: '22%'
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ['#000'],
        fontSize: '12px',
        fontWeight: 'bold',
      },
      formatter: function (val, opts) {
        return weeks[opts.seriesIndex][opts.dataPointIndex].date;
      },
    },
    xaxis: {
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    grid: {
      padding: { top: 0, right: 0, bottom: 0, left: 0 },
      row: {
        colors: undefined,
        opacity: 0,
      },
    },
    tooltip: {
      custom: function ({ series, seriesIndex, dataPointIndex }) {
        const item = weeks[seriesIndex]?.[dataPointIndex];
        if (!item) return '';
        return `
          <div class="p-0 bg-white border border-gray-200 shadow-lg rounded-md">
            <strong>${new Date(item.fullDate).toDateString()}</strong>
            <div>Engagement: ${item.count}</div>
            <div>(Likes + Comments + clicks)</div>
          </div>
        `;
      },
    },
    stroke: {
      width: 7,
    },
  };

  return (
    <div className="flex flex-col gap-2 mt-3">
      <div className="bg-white/50 rounded-lg border">
        <Chart options={options} series={series} type="heatmap" height={260} />
      </div>

      <div className="flex justify-evenly ">
        <div className="font-medium flex flex-col">
          <span className='text-[18px] text-[#000000]'>{data.reduce((sum, d) => sum + d.count, 0)}</span>
          
          <span className='text-[13px] leading-tight text-[#484848]'>Total <br/> Activities</span>
        </div>
        <div className="font-medium flex flex-col">
          <span className='text-[18px] text-[#000000]'>{data.filter(d => d.count > 0).length}</span>
          <span className='text-[13px] leading-tight text-[#484848]'>Active <br/> Days</span>
        </div>
        <div className="font-medium flex flex-col">
          <span className='text-[18px] text-[#000000]'>{Math.round(data.reduce((sum, d) => sum + d.count, 0) / 28)}</span>
           <span className='text-[13px] leading-tight text-[#484848]'>Daily <br/>Average</span>
        </div>
      </div>
    </div>
  );
};

export default HeatMapAnalytics;







// 'use client'
// import dynamic from 'next/dynamic';
// import React from 'react';
// const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

// const HeatMapAnalytics = ({ data }) => {
//   console.log("heatmap data", data);

//   // Transform API response into ApexHeatmap format
//   const timeSlots = ["6:00 AM", "12:00 PM", "6:00 PM", "7:30 PM", "9:30 PM"];
//   const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

//   const chartSeries = timeSlots.map(slot => ({
//     name: slot,
//     data: weekDays.map(day => {
//       const dayData = data.find(d => d.day === day);
//       return dayData?.slots?.[slot] ?? 0;
//     }),
//   }));

//   const options = {
//     chart: { type: "heatmap" },
//     plotOptions: {
//       heatmap: {
//         shadeIntensity: 0.5,
//         colorScale: {
//           ranges: [
//             { from: 0, to: 100, color: "#9FC3F9", name: "Below Avg" },
//             { from: 101, to: 149, color: "#4185F4", name: "Average+" },
//             { from: 150, to: 199, color: "#0B57D0", name: "High" },
//             { from: 200, to: 999, color: "#003366", name: "Top" },
//           ],
//         },
//       },
//     },
//     dataLabels: {
//       enabled: true,
//       style: {
//         colors: ["#000000"],
//         fontSize: "12px",
//         fontWeight: "bold",
//       },
//       formatter: function (value) {
//         return `${value}%`;
//       },
//     },
//     xaxis: {
//       categories: weekDays,
//     },
//   };

//   return (
//     <div className="flex flex-col gap-2 ">
//       <h1 className="font-bold text-lg">Weekly Engagement Heatmap</h1>
//       <div className="bg-white/50 rounded-lg ">
//         <Chart options={options} series={chartSeries} type="heatmap" height={398} />
//       </div>
//     </div>
//   );
// };

// export default HeatMapAnalytics;
