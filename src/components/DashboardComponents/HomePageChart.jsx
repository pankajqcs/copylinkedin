"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import HeatMapAnalytics from "../AnalyticsComponets/HeatMapAnalytics";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function HomePageChart({ id, token, selectedTime, customTime }) {

  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getEngagementData = () => {
    if (!chartData.length) return [];

    return chartData.map((item) => ({
      date: new Date(item.date).toISOString().split("T")[0],
      count: item.likes + item.comments + item.clicks,
    }));
  };

  const fetchData = async () => {
    let start, end;

    if (selectedTime.name === "Custom") {
      start = customTime.start;
      end = customTime.end;
    } else {
      const now = Date.now();
      start = now - selectedTime.time;
      end = now;
    }

    try {
      const [viewsRes, followersRes, engagementRes] = await Promise.all([
        fetch(`/api/linkedin/page-views?start=${start}&end=${end}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, id }),
        }),
        fetch(`/api/linkedin/linkedin-followers?start=${start}&end=${end}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, id }),
        }),
        fetch(`/api/linkedin/engagement-analysis?start=${start}&end=${end}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, id }),
        }),
      ]);

      const viewsJson = await viewsRes.json();
      const followersJson = await followersRes.json();
      const engagementJson = await engagementRes.json();

      console.log(viewsJson,"======j")
      return
      const viewTransformedData = viewsJson?.elements?.map((item) => {
        const date = new Date(item.timeRange.start).toISOString();
        return {
          date,
          views: item.totalPageStatistics?.views?.allPageViews?.pageViews || 0,
          unique: item.totalPageStatistics?.views?.allPageViews?.uniquePageViews || 0,
        };
      }) || [];

      const followerTransformedData = followersJson?.elements?.map((item) => {
        const date = new Date(item.timeRange.start).toISOString();
        return {
          date,
          organic: item.followerGains?.organicFollowerGain || 0,
          paid: item.followerGains?.paidFollowerGain || 0,
        };
      }) || [];

      const engagementTransformedData = engagementJson?.data?.elements?.map((item) => {
        const date = new Date(item.timeRange.start).toISOString();
        return {
          date,
          likes: item.totalShareStatistics?.likeCount || 0,
          comments: item.totalShareStatistics?.commentCount || 0,
          clicks: item.totalShareStatistics?.clickCount || 0,
          impressions: item.totalShareStatistics?.impressionCount || 0,
          uniqueImpressions: item.totalShareStatistics?.uniqueImpressionsCount || 0,
        };
      }) || [];

      const allDates = new Set([
        ...viewTransformedData.map((d) => d.date),
        ...followerTransformedData.map((d) => d.date),
        ...engagementTransformedData.map((d) => d.date),
      ]);

      const merged = Array.from(allDates).map((date) => {
        const view = viewTransformedData.find((v) => v.date === date) || { views: 0, unique: 0 };
        const follower = followerTransformedData.find((f) => f.date === date) || { organic: 0, paid: 0 };
        const engagement = engagementTransformedData.find((e) => e.date === date) || {
          likes: 0,
          comments: 0,
          clicks: 0,
          impressions: 0,
          uniqueImpressions: 0,
        };

        return {
          date,
          views: view.views,
          uniqueViews: view.unique,
          organicFollowers: follower.organic,
          paidFollowers: follower.paid,
          likes: engagement.likes,
          comments: engagement.comments,
          clicks: engagement.clicks,
          impressions: engagement.impressions,
          uniqueImpressions: engagement.uniqueImpressions,
        };
      });

      setChartData(merged.sort((a, b) => new Date(a.date) - new Date(b.date)));
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

console.log(chartData,"========>")

  useEffect(() => {
    fetchData();
  }, [id, token, selectedTime, customTime]);

  const maxY = Math.max(
    1,
    ...chartData.map((d) => d.views),
    ...chartData.map((d) => d.uniqueViews),
    ...chartData.map((d) => d.organicFollowers + d.paidFollowers),
    ...chartData.map((d) => d.likes),
    ...chartData.map((d) => d.comments),
    ...chartData.map((d) => d.clicks),
    ...chartData.map((d) => d.impressions),
    ...chartData.map((d) => d.uniqueImpressions)
  );

  const yaxisMax = maxY < 5 ? 5 : Math.ceil(maxY * 1.2);

  const getTickAmount = () => {
    const time = selectedTime.time;
    if (time <= 7 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 1);
    if (time <= 30 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 3);
    if (time <= 90 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 5);
    return Math.ceil(chartData.length / 30);
  };

  const metricColors = {
    "Total Views": "#1E90FF",
    "Unique Views": "#ADD8E6",
    "Organic Followers": "#2ECC71",
    "Paid Followers": "#27AE60",
    "Likes": "#E74C3C",
    "Comments": "#8E44AD",
    "Clicks": "#F39C12",
    "Impressions": "#3498DB",
    "Unique Impressions": "#2980B9",
  };

  const series = [
    { name: "Total Views", data: chartData.map((d) => d.views) },
    { name: "Unique Views", data: chartData.map((d) => d.uniqueViews) },
    { name: "Organic Followers", data: chartData.map((d) => d.organicFollowers) },
    { name: "Paid Followers", data: chartData.map((d) => d.paidFollowers) },
    { name: "Likes", data: chartData.map((d) => d.likes) },
    { name: "Comments", data: chartData.map((d) => d.comments) },
    { name: "Clicks", data: chartData.map((d) => d.clicks) },
    { name: "Impressions", data: chartData.map((d) => d.impressions) },
    { name: "Unique Impressions", data: chartData.map((d) => d.uniqueImpressions) },
  ];

  const chartOptions = {
    chart: {
      id: "all-metrics-chart",
      toolbar: { show: true },
      animations: { enabled: true, easing: "easeinout", speed: 800 },
    },
    colors: Object.values(metricColors),
    fill: {
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.3,
        opacityTo: 0.1,
        stops: [0, 90, 100],
      },
    },
    xaxis: {
      categories: chartData.map((d) => d.date),
      labels: {
        rotate: -45,
        formatter: (value) => {
          const date = new Date(value);
          return `${date.getDate()} ${date.toLocaleString("default", { month: "short" })}`;
        },
        show: true,
        style: { fontSize: "12px" },
      },
      tickAmount: getTickAmount(),
    },
    yaxis: {
      min: 0,
      max: yaxisMax,
      tickAmount: 5,
      labels: {
        formatter: (val) => Math.round(val),
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (val, { seriesIndex, w }) => {
          return `${val} ${w.globals.seriesNames[seriesIndex].toLowerCase()}`;
        },
      },
    },
    grid: {
      borderColor: "#e0e0e0",
      strokeDashArray: 4,
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: "smooth",
      width: 2,
    },
  };

  const today = chartData.at(-1);
  console.log("today: ",today)
  const todayImpressions = today?.impressions || 0;
  const uniqueImpressions = today?.uniqueImpressions || 0;
  const organic = today?.organicFollowers || 0;
  const paid = today?.paidFollowers || 0;
  const netFollowers = organic + paid;
  const engagementRate = today?.impressions
    ? ((today.likes + today.comments + today.clicks) / today.impressions) * 100
    : 0;

  const metrics = [
    { label: "Today's Impressions", value: todayImpressions },
    { label: "Net Followers", value: netFollowers },
    { label: "Engagement Rate", value: `${engagementRate.toFixed(2)}%` },
    { label: "Unique Impressions", value: uniqueImpressions },
  ];

  return (
    <>
      <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 ">
        {metrics.map((item, index) => (
          <div
            key={index}
            className="text-center bg-white rounded-lg py-3 leading-tight h-28 flex flex-col justify-center items-center"
          >
            <span className="text-[#2597F0] text-[28px] font-extrabold">{item.value}</span>
            <p className="text-[#484848] text-[15px] font-extrabold">{item.label}</p>
          </div>
        ))}
      </div>

      <div>
        {chartData.length === 0 ? (
          <div>Loading...</div>
        ) : (
          <div className="space-y-3 lg:flex gap-4 mt-4">
            <div className="w-full lg:w-[65%] p-5 bg-white rounded-xl">
              <Chart options={chartOptions} series={series} type="area" height={398} />
            </div>

            <div className=" w-full lg:w-[35%] bg-white rounded-xl p-5">
              <h3 className="font-bold text-[18px] text-[#000000]">Content Heatmap</h3>
              <p className="text-[13px] text-[#484848]">Last 28 Days Performance</p>
              <HeatMapAnalytics data={getEngagementData()} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}


// old data---------------------------

// <div className="p-6 bg-white/50 backdrop-blur-xl rounded-2xl border border-white/40">
//     <h2 className="text-[18px] font-bold  text-[#000000]">Dashboard Overview</h2>
//     <p className="text-[#484848] text-[13px]">Search Across Your Dashboard</p>
//     {chartData.length === 0 ? (
//         <div className="flex justify-center items-center h-96">
//             <p className="text-center text-gray-500">Loading metrics data...</p>
//         </div>
//     ) : (
//         <Chart
//             className="bg-white/60"
//             options={chartOptions}
//             series={series}
//             type="area"
//             height={398}
//         />
//     )}
// </div>

