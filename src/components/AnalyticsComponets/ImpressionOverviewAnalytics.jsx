  "use client";

  import { useEffect, useState } from "react";
  import dynamic from "next/dynamic";

  const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

  export default function ImpressionsOverview({ id, token, selectedTime, enabledChart, setEnableChart,customTime }) {
    const [chartData, setChartData] = useState([]);
    const [viewData, setViewData] = useState([]);
    const [followerData, setFollowerData] = useState([]);


    const fetchData = async () => {

      let start;
      let end;

      if(selectedTime.name == "Custom"){
        start = customTime.start;
        end = customTime.end;
      }else{
        const now = Date.now();
        start = now - selectedTime.time;
        end = now;
      }

      try {
        let viewTransformedData = [];
        let followerTransformedData = [];
        let likesTransformedData = [];
        let commentsTransformedData = [];
        let clickTransformedData = [];
        let impressionTransformedData = [];
        let uniqueImpressionsTransformedData = [];
        let engagementTransformedData = [];

        if (enabledChart?.enableViews) {
          const res = await fetch(`/api/linkedin/page-views?start=${start}&end=${end}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });

          const data = await res.json();
          viewTransformedData =
            data?.elements?.map((item) => {
              const date = new Date(item.timeRange.start).toISOString();
              return {
                date,
                views: item.totalPageStatistics?.views?.allPageViews?.pageViews || 0,
                unique: item.totalPageStatistics?.views?.allPageViews?.uniquePageViews || 0,
              };
            }) || [];

          setViewData(viewTransformedData);
        }

        if (enabledChart?.enableFollowers) {
          const followerRes = await fetch(`/api/linkedin/linkedin-followers?start=${start}&end=${end}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });

          const followerJson = await followerRes.json();
          followerTransformedData =
            followerJson?.elements?.map((item) => {
              const date = new Date(item.timeRange.start).toISOString();
              return {
                date,
                organic: item.followerGains?.organicFollowerGain || 0,
                paid: item.followerGains?.paidFollowerGain || 0,
              };
            }) || [];

          setFollowerData(followerTransformedData);
        }

        if (enabledChart?.enableLikes) {
          const engagementData = await fetch(`/api/linkedin/engagement-analysis?start=${start}&end=${end}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });

          // resultEngagementData.data.elements[0].
          const resultEngagementData = await engagementData.json();
          console.log("Engagement Like Data:",resultEngagementData.data.elements);

          
          likesTransformedData = resultEngagementData.data.elements.map((item)=>{
            const date = new Date(item.timeRange.start).toISOString();
            return {
                date,
                likes: item.totalShareStatistics?.likeCount || 0,
              };
          });


        }

        if (enabledChart?.enableComments) {
          const engagementData = await fetch(`/api/linkedin/engagement-analysis?start=${start}&end=${end}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });

          // resultEngagementData.data.elements[0].
          const resultEngagementData = await engagementData.json();
          console.log("Engagement Like Data:",resultEngagementData.data.elements);

          
          commentsTransformedData = resultEngagementData.data.elements.map((item)=>{
            const date = new Date(item.timeRange.start).toISOString();
            return {
                date,
                comments: item.totalShareStatistics?.commentCount || 0,
              };
          });


        }

        if (enabledChart?.enableClicks) {
          const engagementData = await fetch(`/api/linkedin/engagement-analysis?start=${start}&end=${end}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });

          // resultEngagementData.data.elements[0].
          const resultEngagementData = await engagementData.json();
          console.log("Engagement Like Data:",resultEngagementData.data.elements);

          
          clickTransformedData = resultEngagementData.data.elements.map((item)=>{
            const date = new Date(item.timeRange.start).toISOString();
            return {
                date,
                clicks: item.totalShareStatistics?.clickCount || 0,
              };
          });


        }

        if (enabledChart?.enableImpression) {
          const engagementData = await fetch(`/api/linkedin/engagement-analysis?start=${start}&end=${end}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });

          // resultEngagementData.data.elements[0].
          const resultEngagementData = await engagementData.json();
          console.log("Engagement Like Data:",resultEngagementData.data.elements);

          
          impressionTransformedData = resultEngagementData.data.elements.map((item)=>{
            const date = new Date(item.timeRange.start).toISOString();
            return {
                date,
                impressions: item.totalShareStatistics?.impressionCount || 0,
              };
          });


        }

        if (enabledChart?.enableUniqueImpressions) {
          const engagementData = await fetch(`/api/linkedin/engagement-analysis?start=${start}&end=${end}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });

          // resultEngagementData.data.elements[0].
          const resultEngagementData = await engagementData.json();
          console.log("Engagement Like Data:",resultEngagementData.data.elements);

          
          uniqueImpressionsTransformedData = resultEngagementData.data.elements.map((item)=>{
            const date = new Date(item.timeRange.start).toISOString();
            return {
                date,
                uniqueImpressions: item.totalShareStatistics?.uniqueImpressionsCount || 0,
              };
          });


        }

        if (enabledChart?.enableEngagement) {
          const engagementData = await fetch(`/api/linkedin/engagement-analysis?start=${start}&end=${end}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token, id }),
          });

          // resultEngagementData.data.elements[0].
          const resultEngagementData = await engagementData.json();
          console.log("Engagement Like Data:",resultEngagementData.data.elements);

          
          engagementTransformedData = resultEngagementData.data.elements.map((item)=>{
            const date = new Date(item.timeRange.start).toISOString();
            return {
                date,
                engagement: (item.totalShareStatistics?.engagement || 0) * 100,
              };
          });


        }

        const allDates = new Set([
          ...viewTransformedData.map((d) => d.date),
          ...followerTransformedData.map((d) => d.date),
          ...likesTransformedData.map((d) => d.date),
          ...commentsTransformedData.map((d) => d.date),
          ...clickTransformedData.map((d) => d.date),
          ...impressionTransformedData.map((d) => d.date),
          ...uniqueImpressionsTransformedData.map((d) => d.date),
          ...engagementTransformedData.map((d) => d.date),
        ]);

        const merged = Array.from(allDates).map((date) => {
          const view = viewTransformedData.find((v) => v.date === date) || { views: 0, unique: 0 };
          const follower = followerTransformedData.find((f) => f.date === date) || { organic: 0, paid: 0 };
          const engagement = likesTransformedData.find((e) => e.date === date) || { likes: 0, comments: 0 };
          const comments = commentsTransformedData.find((e) => e.date === date) || { likes: 0, comments: 0 };
          const clicks = clickTransformedData.find((e) => e.date === date) || { clicks: 0 };
          const impressions = impressionTransformedData.find((e) => e.date === date) || { impressions: 0 };
          const uniqueImpressions = uniqueImpressionsTransformedData.find((e) => e.date === date) || { uniqueImpressions: 0 };
          const engagementData = engagementTransformedData.find((e) => e.date === date) || { engagement: 0 };

          return {
            date,
            views: view.views,
            unique: view.unique,
            organic: follower.organic,
            paid: follower.paid,
            likes: engagement.likes,
            comments: comments.comments,
            clicks: clicks.clicks,
            impressions: impressions.impressions,
            uniqueImpressions: uniqueImpressions.uniqueImpressions,
            engagement: engagementData.engagement,
          };
        });

        setChartData(merged);
      } catch (err) {
        console.error("Error loading data:", err);
      }
    };

    useEffect(() => {
      fetchData();
    }, [selectedTime, id, token, enabledChart,customTime]);

    let maxY = 1;

    if (enabledChart?.enableViews) {
      const maxViews = Math.max(...chartData.map((d) => d.views), 0);
      const maxUnique = Math.max(...chartData.map((d) => d.unique), 0);
      maxY = Math.max(maxY, maxViews, maxUnique);
    }

    if (enabledChart?.enableFollowers) {
      const maxFollowers = Math.max(...chartData.map((d) => d.organic + d.paid), 0);
      maxY = Math.max(maxY, maxFollowers);
    }

  if (enabledChart?.enableLikes) {
    const maxLikes = Math.max(...chartData.map((d) => d.likes), 0);
    maxY = Math.max(maxY, maxLikes);
  }

  if (enabledChart?.enableComments) {
    const maxComments = Math.max(...chartData.map((d) => d.comments), 0);
    maxY = Math.max(maxY, maxComments);
  }

  if (enabledChart?.enableClicks) {
    const maxClicks = Math.max(...chartData.map((d) => d.clicks), 0);
    maxY = Math.max(maxY, maxClicks);
  }

  if (enabledChart?.enableImpression) {
    const maxImpressions = Math.max(...chartData.map((d) => d.impressions), 0);
    maxY = Math.max(maxY, maxImpressions);
  }

  if (enabledChart?.enableUniqueImpressions) {
    const maxUniqueImpressions = Math.max(...chartData.map((d) => d.uniqueImpressions), 0);
    maxY = Math.max(maxY, maxUniqueImpressions);
  }

  if (enabledChart?.enableEngagement) {
    const maxEngagement = Math.max(...chartData.map((d) => d.engagement), 0);
    maxY = Math.max(maxY, maxEngagement);
  }


    const yaxisMax = maxY < 5 ? 5 : Math.ceil(maxY * 1.2);

    const getTickAmount = (time) => {
      if (time <= 7 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 1);
      if (time <= 30 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 3);
      if (time <= 90 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 5);
      if (time > 90 * 24 * 60 * 60 * 1000) return Math.ceil(chartData.length / 30);
      return Math.ceil(chartData.length / 1);
    };

    

    const metricColors = {
      "Total Views": "#1E90FF",
      "Followers": "#2ECC71",
      "Likes": "#E74C3C",
      "Comments": "#8E44AD",
      "Clicks": "#898989",
      "Impressions": "#1Ef0FF",
      "UniqueImpressions": "#000000",
      "Engagement": "#F68233",
    };

    const rawSeries = [
      {
        name: "Total Views",
        enabled: enabledChart?.enableViews,
        data: chartData.map((d) => d.views),
      },
      {
        name: "Followers",
        enabled: enabledChart?.enableFollowers,
        data: chartData.map((d) => d.organic),
      },
      {
        name: "Likes",
        enabled: enabledChart?.enableLikes,
        data: chartData.map((d) => d.likes),
      },
      {
        name: "Comments",
        enabled: enabledChart?.enableComments,
        data: chartData.map((d) => d.comments),
      },
      {
        name: "Clicks",
        enabled: enabledChart?.enableClicks,
        data: chartData.map((d) => d.clicks),
      },
      {
        name: "Impressions",
        enabled: enabledChart?.enableImpression,
        data: chartData.map((d) => d.impressions),
      },
      {
        name: "UniqueImpressions",
        enabled: enabledChart?.enableUniqueImpressions,
        data: chartData.map((d) => d.uniqueImpressions),
      },
      {
        name: "Engagement",
        enabled: enabledChart?.enableEngagement,
        data: chartData.map((d) => d.engagement),
      },
    ];

    const filteredSeries = rawSeries.filter((s) => s.enabled);
    const series = filteredSeries;
    const colors = filteredSeries.map((s) => metricColors[s.name]);

    const chartOptions = {
      chart: {
        id: "page-views-chart",
        toolbar: {
          show: true,
          tools: {
            download: true,
            reset: true,
            zoom: true,
            pan: true,
          },
        },
        animations: {
          enabled: true,
          easing: "easeinout",
          speed: 800,
        },
      },
      colors: colors,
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
            return `${date.getDate()} ${date.toLocaleString("default", {
              month: "short",
            })}`;
          },
          show: true,
          style: { fontSize: "12px" },
        },
        tickAmount: getTickAmount(selectedTime.time),
        title: {
          text: "Date",
          style: { fontWeight: 600 },
        },
      },
      yaxis: {
        min: 0,
        max: yaxisMax,
        tickAmount: 5,
        title: { text: "Page Views", style: { fontWeight: 600 } },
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
      legend: { position: "top", horizontalAlign: "center" },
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

    return (
      <div className="p-6 bg-white/50 backdrop-blur-xl shadow-2xl rounded-2xl border border-white/40">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Metrics</h2>
        {series.length === 0 ? (
          <p className="text-center text-gray-500">Select a chart metric to display data.</p>
        ) : (
          <Chart
            className="bg-white/60"
            options={chartOptions}
            series={series}
            type="area"
            height={400}
          />
        )}
      </div>
    );
  }
