"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ChartDataContext = createContext();

export const useChartData = () => useContext(ChartDataContext);

export const ChartDataProvider = ({ id, token, selectedTime, customTime, children }) => {
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        let start, end;

        if (selectedTime?.name === "Custom") {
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
                })
            ]);

            const viewsJson = await viewsRes.json();
            const followersJson = await followersRes.json();
            const engagementJson = await engagementRes.json();

            const viewTransformed = viewsJson?.elements?.map(item => ({
                date: new Date(item.timeRange.start).toISOString(),
                views: item.totalPageStatistics?.views?.allPageViews?.pageViews || 0,
                unique: item.totalPageStatistics?.views?.allPageViews?.uniquePageViews || 0
            })) || [];

            const followerTransformed = followersJson?.elements?.map(item => ({
                date: new Date(item.timeRange.start).toISOString(),
                organic: item.followerGains?.organicFollowerGain || 0,
                paid: item.followerGains?.paidFollowerGain || 0
            })) || [];

            const engagementTransformed = engagementJson?.data?.elements?.map(item => ({
                date: new Date(item.timeRange.start).toISOString(),
                likes: item.totalShareStatistics?.likeCount || 0,
                comments: item.totalShareStatistics?.commentCount || 0,
                clicks: item.totalShareStatistics?.clickCount || 0,
                impressions: item.totalShareStatistics?.impressionCount || 0,
                uniqueImpressions: item.totalShareStatistics?.uniqueImpressionsCount || 0
            })) || [];

            const allDates = new Set([
                ...viewTransformed.map(d => d.date),
                ...followerTransformed.map(d => d.date),
                ...engagementTransformed.map(d => d.date)
            ]);

            const merged = Array.from(allDates).map(date => {
                const view = viewTransformed.find(v => v.date === date) || { views: 0, unique: 0 };
                const follower = followerTransformed.find(f => f.date === date) || { organic: 0, paid: 0 };
                const engagement = engagementTransformed.find(e => e.date === date) || {
                    likes: 0, comments: 0, clicks: 0, impressions: 0, uniqueImpressions: 0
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
                    uniqueImpressions: engagement.uniqueImpressions
                };
            });

            setChartData(merged);
        } catch (err) {
            console.error("Failed to fetch chart data:", err);
        } finally {
            setLoading(false);
        }
    };

    const getEngagementData = () => {
        return chartData.map(item => ({
            date: new Date(item.date).toISOString().split('T')[0],
            count: item.likes + item.comments + item.clicks
        }));
    };

    useEffect(() => {
        if (id && token && selectedTime) {
            fetchData();
        }
    }, [id, token, selectedTime, customTime]);

    return (
        <ChartDataContext.Provider value={{ chartData, loading, getEngagementData }}>
            {children}
        </ChartDataContext.Provider>
    );
};
