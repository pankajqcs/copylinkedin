"use client";

import React, { useContext, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import analyticsContext from "@/Context/analytics.context";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const CombinedFollowersChart = ({ enabledChart, selectedTime }) => {
  const { allFollowers, allViews, allEngagementData } = useContext(analyticsContext);
  const [chartData, setChartData] = useState([]);

  const getValidDate = (rawDate) => {
    const timestamp = isNaN(Number(rawDate)) ? Date.parse(rawDate) : Number(rawDate);
    const d = new Date(timestamp);
    return isNaN(d.getTime()) ? null : d.toISOString().split("T")[0];
  };

  useEffect(() => {
    const map = {};

    const mergeData = (items, fields) => {
      (items || []).forEach((item) => {
        const date = getValidDate(item.date);
        if (!date) return;
        if (!map[date]) map[date] = { date };
        fields.forEach((field) => {
          map[date][field] = (map[date][field] || 0) + (item[field] || 0);
        });
      });
    };

    if (enabledChart.enableFollowers) {
      mergeData(allFollowers?.dailyCombinedFollowers, ["organic", "paid"]);
    }

    if (enabledChart.enableViews) {
      mergeData(allViews, ["views"]);
    }

    mergeData(allEngagementData, [
      "likes",
      "comments",
      "clicks",
      "impressions",
      "uniqueImpressions",
      "engagement"
    ]);

    const combinedData = Object.values(map).sort((a, b) => new Date(a.date) - new Date(b.date));
    setChartData(combinedData);
  }, [allFollowers, allViews, allEngagementData, enabledChart]);

  const getMaxValue = () => {
    return Math.max(
      ...chartData.flatMap((d) => {
        const values = [];
        if (enabledChart.enableFollowers) values.push((d.organic || 0) + (d.paid || 0));
        if (enabledChart.enableViews) values.push(d.views || 0);
        if (enabledChart.enableLikes) values.push(d.likes || 0);
        if (enabledChart.enableComments) values.push(d.comments || 0);
        if (enabledChart.enableClicks) values.push(d.clicks || 0);
        if (enabledChart.enableUniqueImpressions) values.push(d.uniqueImpressions || 0);
        if (enabledChart.enableImpression) values.push(d.impressions || 0);
        if (enabledChart.enableEngagement) values.push((d.engagement || 0) * 100);
        return values;
      }),
      1
    );
  };

  const yaxisMax = Math.max(5, Math.ceil(getMaxValue() * 1.2));

  const getTickAmount = (time) => {
    if (time <= 7 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 1);
    if (time <= 30 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 3);
    if (time <= 90 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 5);
    if (time > 90 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 30);
    return Math.ceil(chartData.length / 1);
  };

  const chartOptions = {
    chart: {
      id: "followers-chart",
      toolbar: { show: true },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 800,
      },
    },
    xaxis: {
      categories: chartData.map((d) => d.date),
      labels: {
        rotate: -45,
        formatter: (value) => {
          const date = new Date(value);
          return isNaN(date.getTime()) ? value : `${date.getDate()} ${date.toLocaleString("default", { month: "short" })}`;
        },
        style: { fontSize: "12px" },
      },
      tickAmount: getTickAmount(selectedTime.time),
      title: { text: "Date", style: { fontWeight: 600 } },
    },
    yaxis: {
      min: 0,
      max: yaxisMax,
      tickAmount: 5,
      labels: {
        formatter: (val) => Math.round(val),
      },
    },
    stroke: { curve: "smooth", width: 2 },
    tooltip: { shared: true, intersect: false },
    legend: { position: "top", horizontalAlign: "center" },
    grid: { borderColor: "#e0e0e0", strokeDashArray: 4 },
    colors: [
      "#10b981", // Followers
      "#8b5cf6", // Views
      "#f59e0b", // Likes
      "#ef4444", // Comments
      "#3b82f6", // Clicks
      "#6366f1", // Unique Impressions
      "#f97316", // Impressions
      "#14b8a6", // Engagement
    ],
  };

  const series = [];

const metricColors = {
  "Followers": "#2ECC71",
  "Views": "#1E90FF",
  "Likes": "#E74C3C",
  "Comments": "#8E44AD",
  "Clicks": "#898989",
  "Unique Impressions": "#1Ef0FF",
  "Impressions": "#000000",
  "Engagement": "#F68233",
};

const pushSeries = (enabled, name, accessor) => {
  if (enabled) {
    series.push({
      name,
      data: chartData.map(accessor),
      color: metricColors[name], // assign consistent color
    });
  }
};


  pushSeries(enabledChart.enableFollowers, "Followers", (d) => (d.organic || 0) + (d.paid || 0));
  pushSeries(enabledChart.enableViews, "Views", (d) => d.views || 0);
  pushSeries(enabledChart.enableLikes, "Likes", (d) => d.likes || 0);
  pushSeries(enabledChart.enableComments, "Comments", (d) => d.comments || 0);
  pushSeries(enabledChart.enableClicks, "Clicks", (d) => d.clicks || 0);
  pushSeries(enabledChart.enableUniqueImpressions, "Unique Impressions", (d) => d.uniqueImpressions || 0);
  pushSeries(enabledChart.enableImpression, "Impressions", (d) => d.impressions || 0);
  pushSeries(enabledChart.enableEngagement, "Engagement (%)", (d) => (d.engagement || 0) * 100);

  return (
    <div className="p-6 bg-white/50 backdrop-blur-xl shadow-2xl rounded-2xl border border-white/40">
      <h2 className="text-2xl font-bold mb-2 text-gray-800">
        LinkedIn Analytics Overview
      </h2>

      {series.length > 0 ? (
        <Chart
          key={series.map((s) => s.name).join("-")}
          className="bg-white/60"
          options={chartOptions}
          series={series}
          type="line"
          height={380}
        />
      ) : (
        <div className="mt-4 p-4 text-center text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
          Please select at least one metric to display the chart.
        </div>
      )}
    </div>
  );
};

export default CombinedFollowersChart;
