export const POST = async (req) => {
  try {
    const { searchParams } = new URL(req.url);
    const start = searchParams.get("start");
    const end = searchParams.get("end");

    const data = await req.json();

    const { token, id } = data;

    const response = await fetch(
      `https://api.linkedin.com/rest/organizationalEntityShareStatistics?q=organizationalEntity&organizationalEntity=urn:li:organization:${id}&timeIntervals.timeGranularityType=DAY&timeIntervals.timeRange.start=${start}&timeIntervals.timeRange.end=${end}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "LinkedIn-Version": "202411",
        },
      }
    );

    if (response.status === 200) {
      const resultData = await response.json();

      console.log("resultData:", resultData);

      return Response.json({message:"Analytics Data:",data:resultData,success:true,status:200},{status:200});

    } else {
      return Response.json(
        { message: "Unable to fetch Data", success: false, status: 500 },
        { status: 500 }
      );
    }
  } catch (error) {
    console.log("Unable to fetch Analytics Data.", error);
    return Response.json(
      {
        message: "Server Error Unbale to Fetch Data",
        success: false,
        status: 500,
      },
      { status: 500 }
    );
  }
};
