"use client";
import React, { useContext, useEffect, useState } from "react";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { CiCircleRemove } from "react-icons/ci";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";

// Components
import BestToPost2Analytics from "@/components/AnalyticsComponets/BestTimeToPost2Analytics";
import BestTimeToPostAnalytics from "@/components/AnalyticsComponets/BestTimeToPostAnalytics";
import HeatMapAnalytics from "@/components/AnalyticsComponets/HeatMapAnalytics";
import ImpressionOverviewAnalytics from "@/components/AnalyticsComponets/ImpressionOverviewAnalytics";
import ReadyToScdeduleAnalytics from "@/components/AnalyticsComponets/ReadyToScdeduleAnalytics";
import TotalOverview from "@/components/AnalyticsComponets/TotalOverviewAnalytics";
import CombinedFollowersChart from "@/components/AnalyticsComponets/FollowersChart";
import Loader from "../Loader/Loader";

// Contexts
import { userContext } from "@/Context/user.context";
import analyticsContext from "@/Context/analytics.context";

const AnalyticsContianer = () => {
  const [selectedaccount, setSelectedaccount] = useState(null);
  const [organizationAccounts, setOrganizationAccounts] = useState(null);

  const [selectedTime, setSelectedTime] = useState({
    name: "7 Days",
    time: 7 * 24 * 60 * 60 * 1000,
  });

  const [customRange, setCustomRange] = useState(null);
  const [appliedRange, setAppliedRange] = useState(null);
  const [showCustomRange, setShowCustomRange] = useState(false);
  const [customTime,setCustomTime] = useState({
    start:"",
    end:""
  })

  useEffect(() => {
    console.log("Selected range:", appliedRange);
  }, [appliedRange])

  const [enableFollowers, setEnableFollowers] = useState(false);
  const [enabledChart, setEnableChart] = useState({
    enableFollowers: true,
    enableViews: false,
    enableLikes: false,
    enableComments: false,
    enableImpression: false,
    enableClicks: false,
    enableUniqueImpressions: false,
    enableEngagement: false,
  });

  const timeOptions = [
    { name: "7 Days", time: 7 * 24 * 60 * 60 * 1000 },
    { name: "1 Month", time: 30 * 24 * 60 * 60 * 1000 },
    { name: "3 Month", time: 90 * 24 * 60 * 60 * 1000 },
    { name: "Custom", time: null },
  ];

  useEffect(() => {
    if(appliedRange?.end != undefined && appliedRange?.start != undefined){

      const startDate  = new Date(appliedRange?.end);
      const start = startDate.getTime();

      const endDate  = new Date(appliedRange?.start);
      const end = endDate.getTime();
      setCustomTime({
        start,end
      });

    }
  }, [appliedRange,selectedTime]);

  const {
    getOrganizationAnalyticsData,
    oneOrganizationAnalticsData,
    organizationFollowerCount,
    linkedinOrganizationData,
    getAllOrganizationsData,
    views,
    clientData,
    getClientData,
  } = useContext(userContext);

  const {
    GetGrowthDataAPI,
    growthData,
    GetAllViewsAPI,
    GetAllFollowersAPI,
    GETHeatMapAPI,
    heatMapData,
    GetAllEngagementAPI,
  } = useContext(analyticsContext);

  useEffect(() => {
    getClientData();
  }, []);

  useEffect(() => {
    const platforms = clientData?.platforms;
    const orgAccounts = platforms?.filter(
      (acc) => acc.accountType === "organization"
    );
    setOrganizationAccounts(orgAccounts);
  }, [clientData]);

  useEffect(() => {
    if (selectedaccount) {
      const { uniqueId, accessToken } = selectedaccount;
      getOrganizationAnalyticsData({ id: uniqueId, token: accessToken });
      GetGrowthDataAPI({ id: uniqueId, token: accessToken });
      GETHeatMapAPI({ id: uniqueId, token: accessToken });
    }
  }, [selectedaccount]);

  useEffect(() => {
    if (organizationAccounts) {
      if (selectedTime.name === "Custom" && (customTime.start !== "" && customTime.end !== "")) {
        GetAllViewsAPI(organizationAccounts,selectedTime, customTime);
        GetAllFollowersAPI(organizationAccounts,selectedTime, customTime);
        GetAllEngagementAPI(organizationAccounts,selectedTime, customTime);
      } else {
        getAllOrganizationsData(organizationAccounts);
        GetAllViewsAPI(organizationAccounts, selectedTime,customTime);
        GetAllFollowersAPI(organizationAccounts, selectedTime,customTime);
        GetAllEngagementAPI(organizationAccounts, selectedTime,customTime);
      }
    }
  }, [organizationAccounts, selectedTime,customTime]);

  const accountOptionTemplate = (option) => (
    <div className="flex items-center justify-between w-full px-2 py-1">
      <span className="font-medium">{option.userName}</span>
    </div>
  );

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

  const handleDownloadPDF = async () => {
    const input = document.getElementById("analytics-pdf-container");
    if (!input) return;

    try {
      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
        scrollX: 0,
        scrollY: 0,
        onclone: (clonedDoc) => {
          const element = clonedDoc.getElementById("analytics-pdf-container");
          element.style.background = "#fff";
          element.style.width = "fit-content";
          clonedDoc.querySelectorAll("button").forEach((el) => (el.style.display = "none"));
        },
      });

      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgRatio = canvas.width / canvas.height;
      const imgWidth = pageWidth;
      const imgHeight = imgWidth / imgRatio;

      let position = 0;
      let remainingHeight = imgHeight;

      while (remainingHeight > 0) {
        pdf.addImage(canvas, "PNG", 0, position, imgWidth, imgHeight);
        remainingHeight -= pageHeight;
        position -= pageHeight;
        if (remainingHeight > 0) pdf.addPage();
      }

      pdf.save("analytics-report.pdf");
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Error generating PDF. Please try again.");
    }
  };

  const handleTimeChange = (e) => {
    const selected = e.value;
    if (selected.name === "Custom") {
      setShowCustomRange(true);
      setCustomRange(null);
    } else {
      setShowCustomRange(false);
      setSelectedTime(selected);
    }
  };

  const onCustomRangeChange = (e) => {
    setCustomRange(e.value);
  };

  return (
    <div className="p-8 flex flex-col gap-2 relative overflow-y-auto scrollbar-hide max-h-[80vh]">
      <div className="flex py-5 items-center justify-between">
        <h1 className="font-semibold text-xl">
          Hi, QCS <span className="text-lg font-thin">keep Moving Forward</span>
        </h1>

        <button
          onClick={handleDownloadPDF}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={!oneOrganizationAnalticsData}
        >
          Download PDF
        </button>

        <div className="w-[30%]">
          {organizationAccounts && (
            <Dropdown
              value={selectedaccount}
              onChange={(e) => setSelectedaccount(e.value)}
              options={organizationAccounts}
              optionLabel="vanityName"
              placeholder="Select Platforms"
              className="w-full"
              itemTemplate={accountOptionTemplate}
              valueTemplate={(option) =>
                option ? selectedaccountTemplate(option) : <span>Select an account</span>
              }
            />
          )}
        </div>
      </div>

      <div id="analytics-pdf-container" className="p-6 flex flex-col gap-3 z-10 rounded-lg bg-white">
        <div className="flex flex-col md:flex-row justify-between">
          <h1 className="font-bold text-lg mb-2 md:mb-0">Social Media Engagement</h1>

          <div className="relative w-[14rem]">
            <Dropdown
              value={selectedTime}
              onChange={handleTimeChange}
              options={timeOptions}
              optionLabel="name"
              className="w-full border border-[#e5e6e5]"
              placeholder="Select Time Range"
            />
            {showCustomRange && (
              <div className="mt-2 z-20 bg-white border border-gray-300 rounded shadow-md absolute right-0 p-2">
                <Calendar
                  value={customRange}
                  onChange={onCustomRangeChange}
                  selectionMode="range"
                  maxDate={new Date()}
                  readOnlyInput
                  numberOfMonths={1}
                  dateFormat="mm/dd/yy"
                  inline
                />
                <button
                  className="bg-blue-500 text-white px-4 py-1 mt-2 rounded hover:bg-blue-600 w-full"
                  onClick={() => {
                    if (customRange?.[0] && customRange?.[1]) {
                      const diff = customRange[1].getTime() - customRange[0].getTime();

                      setAppliedRange({
                        start: customRange[0],
                        end: customRange[1],
                      });

                      setSelectedTime({
                        name: `Custom: ${customRange[0].toLocaleDateString()} - ${customRange[1].toLocaleDateString()}`,
                        time: diff,
                        customStart: customRange[0],
                        customEnd: customRange[1],
                      });

                      setShowCustomRange(false);
                    }
                  }}
                >
                  Apply
                </button>
              </div>
            )}
          </div>
        </div>

        {oneOrganizationAnalticsData && (
          <TotalOverview
            data={oneOrganizationAnalticsData[0]?.totalShareStatistics}
            followers={organizationFollowerCount}
            growthData={growthData}
            views={views}
            enableFollowers={enableFollowers}
            setEnableFollowers={setEnableFollowers}
            setEnableChart={setEnableChart}
            enabledChart={enabledChart}
          />
        )}

        {!selectedaccount && (
          <CombinedFollowersChart
            enabledChart={enabledChart}
            selectedTime={selectedTime}
          />
        )}

        {selectedaccount && (
          <ImpressionOverviewAnalytics
            id={selectedaccount.uniqueId}
            token={selectedaccount.accessToken}
            selectedTime={selectedTime}
            enableFollowers={enableFollowers}
            enabledChart={enabledChart}
            setEnableChart={setEnableChart}
            customTime={customTime}
          />
        )}

        <div className="bg-white/50 flex flex-col gap-5 rounded-lg p-5">
          <BestTimeToPostAnalytics />
          {heatMapData && <HeatMapAnalytics data={heatMapData} />}
          <BestToPost2Analytics />
          <ReadyToScdeduleAnalytics />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsContianer;
