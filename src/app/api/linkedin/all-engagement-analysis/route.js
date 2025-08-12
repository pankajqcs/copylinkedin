export const POST = async (req) => {
  try {
    const { selectedTime, organizations ,customTime } = await req.json();
    console.log("selectedTime:", selectedTime);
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

    console.log("start:",start,", end:",end);

    console.log("organizations :",organizations);

    const results = await Promise.all(
  organizations.map(async (item) => {
    const res = await fetch(
      `https://api.linkedin.com/rest/organizationalEntityShareStatistics?q=organizationalEntity&organizationalEntity=urn:li:organization:${item.uniqueId}&timeIntervals.timeGranularityType=DAY&timeIntervals.timeRange.start=${start}&timeIntervals.timeRange.end=${end}`,
      {
        headers: {
          Authorization: `Bearer ${item.accessToken}`,
          "LinkedIn-Version": "202411",
        },
      }
    );

    if (res.status === 200) {
      const json = await res.json();
      
      return json.elements || [];
    } else {
      return [];
    }
  })
);

console.log("Results:",results);


    // Flatten and combine all results
    const combined = {};

    results.flat().forEach((entry) => {
      const date = entry.timeRange.start;

      if (!combined[date]) {
        combined[date] = {
          likes: 0,
          comments: 0,
          shares: 0,
          clicks: 0,
          uniqueImpressions: 0,
          impressions: 0,
          engagement:0
        };
      }

      const metrics = entry.totalShareStatistics || {};

      combined[date].likes += metrics.likeCount || 0;
      combined[date].comments += metrics.commentCount || 0;
      combined[date].shares += metrics.shareCount || 0;
      combined[date].clicks += metrics.clickCount || 0;
      combined[date].impressions += metrics.impressionCount || 0;
      combined[date].uniqueImpressions += metrics.uniqueImpressionsCount || 0;
      combined[date].engagement += metrics.engagement || 0;
    });

    // Convert to array for frontend charting
    const formatted = Object.keys(combined).map((date) => ({
      date,
      ...combined[date],
    }));

    console.log("formatted data: ",formatted);

    return Response.json(
      { message: "Combined Analytics Data", data: formatted, success: true },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error combining analytics data:", err);
    return Response.json(
      { message: "Server error", success: false },
      { status: 500 }
    );
  }
};
