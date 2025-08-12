"use client";
import Image from "next/image";
import { useState, useContext, useEffect } from "react";
import dynamic from "next/dynamic";
import { userContext } from "@/Context/user.context";
import AnalyticsChart from "./AnalyticsChart";
import analyticsContext from "@/Context/analytics.context";
import PostCard from "./PostCard";
import TopPost from "./TopPost";
import { Dropdown } from "primereact/dropdown";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import { CiCircleRemove } from "react-icons/ci";
import HomePageChart from "./HomePageChart";
import { dashboardContext } from "@/Context/Dashboard.context";
import TimeAgo from 'javascript-time-ago'
import en from 'javascript-time-ago/locale/en'
import HeatMapAnalytics from "../AnalyticsComponets/HeatMapAnalytics";
TimeAgo.addDefaultLocale(en)

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});


const HomeComponent = () => {
  const timeAgo = new TimeAgo('en-US');
  const [selectedaccount, setSelectedaccount] = useState(null);
  const [organizationAccounts, setOrganizationAccounts] = useState(null);
  const [metrics, setMetrics] = useState({
    impressionsToday: 0,
    netFollowers: 0,
    engagementRate: 0,
    scheduledPosts: 12500
  });
  const [chartData, setChartData] = useState([]);

  const [selectedData, setSelectedData] = useState({ name: 'Followers', code: 'followers' });
  const dataOptions = [
    { name: 'Followers', code: 'followers' },
    { name: 'Views', code: 'views' },
    { name: 'Clicks', code: 'clicks' },
    { name: 'Likes', code: 'likes' },
    { name: 'Comments', code: 'comments' },
    { name: 'Unique Impressions', code: 'unique_impressions' },
    { name: 'Impressions', code: 'impressions' }
  ];

  const {
    getOrganizationAnalyticsData,
    oneOrganizationAnalticsData,
    organizationFollowerCount,
    linkedinOrganizationData,
    getAllOrganizationsData,
    views,
    clientData,
    getClientData,
    getUserLinkedinProfiles,
    linkedinAccounts,
    getLinkedinOrganizationsProfiles,
    linkedinOrganizationId,
  } = useContext(userContext);
  
  const {
    GetGrowthDataAPI,
    growthData,
    GetAllViewsAPI,
    GetAllFollowersAPI,
    GETHeatMapAPI,
    heatMapData,
    GetAllEngagementAPI,
    GetLinkedinRecentsPost, recentPosts, GetTopPostsAPI, topPostsData
  } = useContext(analyticsContext);

  const { latestComments,
    setLatestComments,
    getLatestComments } = useContext(dashboardContext);

  useEffect(() => {
    if (selectedaccount) {
      console.log("Selected Account:", selectedaccount);
      const { uniqueId, accessToken } = selectedaccount;
      getOrganizationAnalyticsData({ id: uniqueId, token: accessToken });
      GetGrowthDataAPI({ id: uniqueId, token: accessToken });
      GETHeatMapAPI({ id: uniqueId, token: accessToken });
    }
  }, [selectedaccount]);

  const accountOptionTemplate = (option) => (
    <div className="flex items-center justify-between w-full px-2 py-1">
      <span className="font-medium">{option.userName}</span>
    </div>
  );

  const selectedTime = { name: "7 Days", time: 7 * 24 * 60 * 60 * 1000 };

  const selectedaccountTemplate = (option) => {
    if (!option) return <span>Select an account</span>;
    return (
      <div className="flex items-center gap-2 overflow-x-auto">
        <img
          src="/images/createPostImages/linkdin.png"
          alt="linkedin"
          className="w-5 h-5 rounded-full"
        />
        <span className="font-medium">{option.userName}</span>
        <button
          className="text-gray-500 hover:text-red-500"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedaccount(null);
            getAllOrganizationsData(linkedinOrganizationData);
          }}
        >
          <CiCircleRemove />
        </button>
      </div>
    );
  };

  useEffect(() => {
    getLatestComments(organizationAccounts);
  }, [organizationAccounts]);

  // React Charts:
  const [state, setState] = useState({
    series: [
      {
        name: "series1",
        data: [31, 40, 28, 51, 42, 109, 100],
      },
      {
        name: "series2",
        data: [11, 32, 45, 32, 34, 52, 41],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "area",
      },
      colors: ["#B0F8FF", "#D8C5E4"],
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        width: 2,
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.4,
          opacityTo: 0,
          stops: [0, 90, 100],
          colorStops: [
            {
              offset: 0,
              color: "#B0F8FF",
              opacity: 0.4,
            },
            {
              offset: 100,
              color: "#D8C5E4",
              opacity: 0,
            },
          ],
        },
      },
      xaxis: {
        type: "datetime",
        categories: [
          "2018-09-19T00:00:00.000Z",
          "2018-09-19T01:30:00.000Z",
          "2018-09-19T02:30:00.000Z",
          "2018-09-19T03:30:00.000Z",
          "2018-09-19T04:30:00.000Z",
          "2018-09-19T05:30:00.000Z",
          "2018-09-19T06:30:00.000Z",
        ],
      },
      tooltip: {
        x: {
          format: "dd/MM/yy HH:mm",
        },
      },
    },
  });

  //pie chart
  const [options, setOptions] = useState({
    series: [5623],
    chart: {
      height: 400,
      type: "radialBar",
      toolbar: {
        show: true,
      },
    },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 225,
        hollow: {
          margin: 0,
          size: "65%",
          background: "transparent",
          dropShadow: {
            enabled: true,
            top: 3,
            left: 0,
            blur: 4,
            opacity: 0.5,
          },
        },
        track: {
          background: "#ffffff00",
          strokeWidth: "100%",
          dropShadow: {
            enabled: true,
            top: -3,
            left: 0,
            blur: 4,
            opacity: 0.7,
          },
        },
        dataLabels: {
          show: true,
          name: {
            offsetY: -10,
            show: true,
            color: "#888",
            fontSize: "17px",
          },
          value: {
            formatter: function (val) {
              return parseInt(val);
            },
            color: "#111",
            fontSize: "36px",
            show: true,
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: ["#ABE5A1"],
        inverseColors: true,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },
    stroke: {
      lineCap: "round",
    },
    labels: ["Percent"],
  });

  useEffect(() => {
    getClientData();
  }, []);

  useEffect(() => {
    const platforms = clientData?.platforms;
    const orgAccounts = platforms?.filter(
      (acc) => acc.accountType === "organization"
    );

    if (orgAccounts !== undefined) {
      setSelectedaccount(orgAccounts[0]);
    }

    setOrganizationAccounts(orgAccounts);
  }, [clientData]);

  useEffect(() => {
    if (linkedinAccounts) {
      getUserLinkedinProfiles();
    }
  }, [linkedinAccounts]);

  useEffect(() => {
    if (linkedinOrganizationId) {
      getLinkedinOrganizationsProfiles();
    }
  }, [linkedinOrganizationId]);

  useEffect(() => {
    if (organizationAccounts) {
      console.log("Organizational Data : ", organizationAccounts);
      getAllOrganizationsData(organizationAccounts);
      GetLinkedinRecentsPost(organizationAccounts);
      GetTopPostsAPI({ data: organizationAccounts });
    }
  }, [organizationAccounts]);

  useEffect(() => {
    console.log("Selected data is here:", selectedData);
  }, [selectedData]);

  // Calculate metrics when chart data changes
  useEffect(() => {
    if (chartData.length > 0) {
      const latest = chartData[chartData.length - 1];
      const engagement = latest.likes + latest.comments + latest.clicks;
      const engagementRate = latest.impressions > 0 
        ? Math.round((engagement / latest.impressions) * 100) 
        : 0;
      
      setMetrics({
        impressionsToday: latest.uniqueImpressions,
        netFollowers: latest.organicFollowers + latest.paidFollowers,
        engagementRate,
        scheduledPosts: 12500
      });
    }
  }, [chartData]);

  return (
    <>
      <div className="flex flex-col z-[100] overflow-y-auto scrollbar-hide max-h-[80vh]   ">
        <div className="flex items-center gap-1 py-2">
          <h1 className="font-bold text-[14px] md:text-[30px] text-nowrap">Welcome QCS,</h1>
          <p className="text-[#9E9E9E] text-[11px] md:text-[22px] tracking-wide text-nowrap">
            Let's optimize your social media today
          </p>
        </div>
        <div className="">
          <h1 className="font-semibold text-[18px]">Dashboard Overview</h1>
          <p className="text-[#9E9E9E] text-[13px]">
            Search Across Your Dashboard
          </p>
        </div>
        
        {/* Metrics Cards */}
        {/* <div className="grid grid-cols-4 gap-3">
          <div className="text-center bg-white rounded-lg py-3 leading-tight">
            <span className="text-[#2597F0] text-[36px] font-extrabold">
              {metrics.impressionsToday.toLocaleString()}
            </span>
            <p className="text-[#484848] text-[15px] font-extrabold">Impressions Today</p>
          </div>
          <div className="text-center bg-white rounded-lg py-3 leading-tight">
            <span className="text-[#2597F0] text-[36px] font-extrabold">
              {metrics.netFollowers.toLocaleString()}
            </span>
            <p className="text-[#484848] text-[15px] font-extrabold">Net Followers</p>
          </div>
          <div className="text-center bg-white rounded-lg py-3 leading-tight">
            <span className="text-[#2597F0] text-[36px] font-extrabold">
              {metrics.engagementRate}%
            </span>
            <p className="text-[#484848] text-[15px] font-extrabold">Engagement Rate</p>
          </div>
          <div className="text-center bg-white rounded-lg py-3 leading-tight">
            <span className="text-[#2597F0] text-[36px] font-extrabold">
              {metrics.scheduledPosts.toLocaleString()}
            </span>
            <p className="text-[#484848] text-[15px] font-extrabold">Scheduled Post (7D)</p>
          </div>
        </div> */}
        
        {/* Chart Container */}
        <div className="my-4">
          {/* <div className="optionContainer w-[100%] flex items-center gap-[1rem]">
            {organizationAccounts && (
              <Dropdown
                value={selectedaccount}
                onChange={(e) => setSelectedaccount(e.value)}
                options={organizationAccounts}
                optionLabel="vanityName"
                placeholder="Select Platforms"
                className="w-[50%]"
                itemTemplate={accountOptionTemplate}
                valueTemplate={(option) =>
                  option ? selectedaccountTemplate(option) : <span>Select an account</span>
                }
              />
            )}
            <Dropdown 
              value={selectedData} 
              onChange={(e) => setSelectedData(e.value)} 
              options={dataOptions} 
              optionLabel="name"
              placeholder="Select Metric type" 
              className="w-[50%] md:w-14rem" 
            />
          </div> */}
          <div className="flex items-center gap-2"></div>
          <div className="z-40 object-contain rounded-lg">
            <div id="chart">
              {selectedaccount && <HomePageChart
                id={selectedaccount.uniqueId}
                token={selectedaccount.accessToken}
                selectedTime={selectedTime}
                selectedData={selectedData}
                onDataLoaded={setChartData}
              />}
            </div>
            {/* <div id="html-dist"></div> */}
          </div>
        </div>
        
        {/* <div className="flex justify-start gap-[1.8rem] z-[100] mt-5">
          <div className="bg-[#ffffff]/60 flex flex-col gap-2 rounded-xl p-5 w-[30%] flex-grow-0 z-[100]">
            <div>
              <h1 className="font-semibold text-[18px]">Recent Posts</h1>
              <p className="text-[#9E9E9E] text-[13px]">
                Search Across Your Dashboard
              </p>
            </div>
            <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
              {recentPosts && (
                <div className="flex flex-col gap-3">
                  {recentPosts.flatMap((org) =>
                    org.posts.map((post, index) => (
                      <PostCard
                        key={`${org.organizationId}-${index}`}
                        post={post}
                      />
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="bg-[#ffffff]/60 flex flex-col gap-2 rounded-xl p-5 w-[20%] z-[100]  flex-grow-0">
            <div>
              <h1 className="font-semibold text-[18px]">Growth Goal</h1>
              <p className="text-[#9E9E9E] text-[13px]">Track Your Goal’s</p>
              <div className="flex items-center gap-2">
                <p className="text-[13px] font-semi-bold">This Month</p>
                <Image
                  src={"/images/dashboardImages/dropdownicon.png"}
                  width={1024}
                  height={1024}
                  className="w-2 h-2  object-cover"
                  alt="dwa"
                />
              </div>
              <div>
                <ReactApexChart2
                  options={options}
                  series={options.series}
                  type="radialBar"
                  height={600}
                />
              </div>
              <div className="flex justify-between items-center">
                <Image
                  src={`/images/dashboardImages/insta-icon.png`}
                  width={1024}
                  height={1024}
                  className="w-[1.8rem] h-[1.8rem]"
                  alt="dwa"
                />
                <Image
                  src={`/images/dashboardImages/fb-icon.png`}
                  width={1024}
                  height={1024}
                  className="w-[1.8rem] h-[1.8rem]"
                  alt="daw"
                />
                <Image
                  src={`/images/dashboardImages/twitter-icon.png`}
                  width={1024}
                  height={1024}
                  className="w-[1.8rem] h-[1.8rem]"
                  alt="dwa"
                />
                <Image
                  src={`/images/dashboardImages/linkdin-icon.png`}
                  width={1024}
                  height={1024}
                  className="w-[1.8rem] h-[1.8rem]"
                  alt="daw"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-row justify-between z-[100]">
          <div className="bg-[#ffffff]/60  rounded-xl p-5 ml-0 w-[63%] flex-grow-0">
            <div className="flex flex-col gap-2">
              <div>
                <h1 className="font-semibold text-[18px]">
                  Mentions & Comments
                </h1>
                <p className="text-[#9E9E9E] text-[13px]">
                  Search Across Your Dashboard
                </p>
              </div>
              {latestComments && latestComments?.slice(0, 3).map((item, index) => {
                return <div className="flex justify-between text-[14px] items-center p-2 bg-white rounded-lg ">
                  <Image
                    src={`/images/dashboardImages/profile.png`}
                    width={30}
                    height={30}
                    className="w-[1.8rem] h-[1.8rem] mr-[.5rem]"
                    alt="profilePic"
                  />
                  <p className="comment-text">
                    {item?.message?.text}
                    <span className="text-[#9E9E9E] mr-[50px] ">
                      ({timeAgo.format(item?.created?.time)})
                    </span>
                  </p>
                  <div className="flex gap-2">
                    <button className="w-[55px] h-[30px] text-white text-[12px] bg-blue-500 rounded-md">
                      Reply
                    </button>
                    <button className="w-[65px] bg-gray-100 text-gray-500 text-[10px] rounded-md">
                      View Post
                    </button>
                  </div>
                </div>
              })}
              <div className="flex flex-row justify-between">
                <button className="text-center text-[14px] w-[45%] items-center pt-1 pb-1 p-2 bg-slate-50 rounded-lg">
                  See All Mentions
                </button>
                <button className="text-center text-[14px] w-[45%] items-center pt-1 pb-1 p-2 bg-white rounded-lg">
                  View All Comments
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[#ffffff]/60 flex flex-col justify-evenly rounded-xl p-5 w-[34%]">
            {topPostsData && <TopPost data={topPostsData[0]} />}
          </div>
        </div> */}
      </div>
    </>
  );
};

export default HomeComponent;