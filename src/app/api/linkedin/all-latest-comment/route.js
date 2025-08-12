export const POST = async (request) => {
  try {
    const organizationAccounts = await request.json();

    console.log("organizationAccounts size:", request.json());

    let commentsData = [];

    console.log("organizationAccounts size:", organizationAccounts);

    for (let index = 0; index < organizationAccounts?.length; index++) {
      const { uniqueId, accessToken } = organizationAccounts[index];
console.log("uniqueId====>",uniqueId)
      const postResponse = await fetch(
        `https://api.linkedin.com/v2/shares?q=owners&owners=urn:li:organization:104146717&count=50&start=0`,
        {
          headers: {
            Authorization: `Bearer AQUnweGatPWxb0Su-b5YOf0EDzTdDhaYGtG4g0r3meZ-MZqOhIyAxOkZbjei6iObqMBWBDiNgYskgv1pdimlKlBYVwLnpb2OWd-8X4tpucskqvnX0iXSAN2IYkCroeHdSrIT_hzXYHMDVpoYWzny3Gg5GMZbD518I6KV55ezD8B3FfagcPV3ka4ISlue6sYKPhYOGPJjXb9_4BT8y-9tt0aeb3dWn24iGctJSs9mpxeLsbA8D6YduqeILNJzqgnku7qi3nLve9TS27BC9zyhxB2lMo5TWyjH3amdOQQSWb8lkm9BQ2mRljHmrGevLGBGpegP6sF52DFX4jpDsn-ZYxEoSWH6PQ`,
          },
        }
      );

      if (postResponse.status === 200) {
        console.log("Post Data fetch Successfully");
      }

      const postData = await postResponse.json();

      const commentsForPosts = await Promise.all(
        postData.elements.map(async (item) => {
          const activityUrnId = item.activity;
          const activityId = activityUrnId.split(":")[3];

          const commentResponse = await fetch(
            `https://api.linkedin.com/v2/socialActions/urn:li:activity:${activityId}/comments`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          if (!commentResponse.ok) {
            console.log(`Failed to fetch comments for activity ${activityId}`);
            return null;
          }

          const commentData = await commentResponse.json();

          if (commentData.elements.length > 0) {
            const latestComment = commentData.elements.sort(
              (a, b) => b.created.time - a.created.time
            )[0];
            return latestComment;
          }

          return null;
        })
      );

      // Filter out nulls
      const validComments = commentsForPosts.filter((c) => c !== null);
      commentsData.push(...validComments);
    }

    // Sort final comments by created time
    commentsData.sort((a, b) => b.created.time - a.created.time);

    console.log("Comment Data: ", commentsData);

    return Response.json(
      {
        message: "Latest comments fetched successfully",
        success: true,
        status: 200,
        data: commentsData,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Server Error: Unable to fetch latest comments", error);
    return Response.json(
      {
        message: "Server error: unable to fetch comments",
        success: false,
        error: error,
        status: 500,
      },
      { status: 500 }
    );
  }
};
