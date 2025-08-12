"use client"
import { userContext } from '@/Context/user.context';
import React, { useContext, useEffect, useState } from 'react';

const AuthenticationSettings = () => {
  const [authentication, setAuthentication] = useState(false);
  const [lastPasswordChangeDate, setLastPasswordChangeDate] = useState("");

  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [sessionTimeOut, setSessionTimeOut] = useState("1");

  const { userData, setTwoFactorAuthentication, openRecoveryMail,
    setOpenRecoveryMail, setUserRecoveryEmail, verifyRecoveryEmail,sessionTimeOutFunction } = useContext(userContext);



  const handleToggle = () => {
    setTwoFactorAuthentication({ twoFactorAuth: !authentication });
    setAuthentication(prev => !prev);
  };

  const handleVerify = () => {
    // if (userData.recoveryEmail === "") {
    verifyRecoveryEmail({ _id: userData._id, email: userData.recoveryEmail.email });
    // }
  }
  const handleRecoveryEmail = () => {
    if (recoveryEmail != "") {
      console.log("recovery Email", recoveryEmail);
      setUserRecoveryEmail({ email: recoveryEmail, verified: false });
    }
  }

  const getUpdatedDate = async (updatedDate) => {
    const date = new Date(updatedDate);

    const Dates = date.getDate();
    const Month = date.getMonth();
    const Year = date.getFullYear();
    console.log("Date", Dates);
    console.log("Month", Month);
    console.log("Year", Year);


    const months = {
      "1": "Jan",
      "2": "Feb",
      "3": "Mar",
      "4": "Apr",
      "5": "May",
      "6": "Jun",
      "7": "Jul",
      "8": "Aug",
      "9": "Sep",
      "10": "Oct",
      "11": "Nov",
      "12": "Dec",
    }


    const updatedStringDate = Dates + "-" + months[Month] + "-" + Year;
    // const updatedStringDate = "123";
    return updatedStringDate;
  }


  useEffect(() => {
    const dates = async () => {
      if (userData) {

        const date = await getUpdatedDate(userData?.passwordDetail.updatedAt);
        setLastPasswordChangeDate(date);
        setSessionTimeOut(userData?.sessionTimeOut);
        console.log("Two Factor Auth: ", userData?.twoFactorAuth);
        // alert(userData?.twoFactorAuth);
        setAuthentication(userData?.twoFactorAuth);

      }
    }

    dates();
  }, [userData]);

  const handleChangeEmail = () => {

    if (!openRecoveryMail) {
      setOpenRecoveryMail(true)
    } else {
      if (recoveryEmail != "") {
        console.log("recovery Email", recoveryEmail);
        setUserRecoveryEmail({ email: recoveryEmail, verified: false });
      }
    }

  }

  console.log("SessionTimeOut:",sessionTimeOut);

  const handleSessionTimeOut = (e)=>{
    setSessionTimeOut(e.target.value);
    sessionTimeOutFunction({sessionTimeOut:Number(e.target.value)});
  }

  return (
    <div className="bg-white/40 rounded-lg mt-6 w-full ">
      {/* <h2 className="text-2xl font-semibold ">Authentication Settings</h2> */}
      <h2 className="text-[18px] font-semibold ">Security Status</h2>
      <div className="w-full rounded-lg bg-white/40 mt-4 space-y-4 ">
        {/* Two-Factor Authentication */}
        <div className="flex justify-between items-center px-4 h-[72px] border border-gray-200 rounded-lg">
          <div>
            <h3 className="text-[15px]">Two-Factor Authentication</h3>
            <p className="text-[12px] text-gray-600">Add an extra layer of security to your account</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={authentication}
              onChange={handleToggle}
            />
            <div
              className={`w-12 h-7 bg-gray-300 flex items-center rounded-full transition-colors duration-300 ease-in-out 
                ${authentication ? 'bg-green-500' : 'bg-gray-300'} 
                peer-focus:outline-none peer-focus:ring-green-300`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full border border-gray-300 transition-transform 
                  duration-300 ease-in-out 
                  ${authentication ? 'translate-x-5' : 'translate-x-0'}`}
              />
            </div>
          </label>
        </div>

        {/* Password */}
        <div className="flex justify-between items-center px-4 h-[72px] rounded-lg border border-gray-200">
          <div>
            <h3 className="text-[15px] ">Password</h3>
            {!!userData && <p className="text-[12px] text-gray-600">Last changed on {lastPasswordChangeDate}</p>}
          </div>
          <button
            className="text-[#30333D] text-sm  py-2 px-6 items-center text-center border rounded-lg border-[#30333D]"
            // onClick={hanldePassword}
          >Change Password</button>
         </div>

        {/* Recovery Email
        <div className="flex flex-col gap-[1rem] py-4 border-b-4 border-gray-200 ">
          <div className="innerConatinerForMail w-[100%] flex justify-between items-center">

            <div>
              <h3 className="text-lg font-bold">Recovery Email</h3>
              {userData?.recoveryEmail?.email !== "" && <p className="text-sm text-gray-600">{userData && userData?.recoveryEmail?.email.split('@')[0].slice(0, 2) + "*****" + "@" + userData?.recoveryEmail?.email.split('@')[1]} {!userData?.recoveryEmail?.verified && "(Not verified)"}</p>}
            </div>

            <div className="buttonContainer flex items-center gap-[2rem]"> */} 

              {/* Cancel Button */}
              {/* {userData?.recoveryEmail?.email === "" && openRecoveryMail && <button
                className="bg-[#E5E7EB] hover:bg-[#c6c7c8] text-[#111111] font-medium py-2 px-4 rounded"
                onClick={() => setOpenRecoveryMail(false)}
              >
                Cancel
              </button>} */}

              {/* Add Button */}
              {/* {userData?.recoveryEmail?.email === "" && !openRecoveryMail && <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={() => setOpenRecoveryMail(true)}
              >
                Add
              </button>} */}

              {/* Save Button */}
              {/* {userData?.recoveryEmail?.email === "" && openRecoveryMail && <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={handleRecoveryEmail}
              >
                Save
              </button>}
            </div> */}

            {/* Verify Button */}
            {/* {userData?.recoveryEmail.email !== "" && !userData?.recoveryEmail?.verified && <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              onClick={handleVerify}
            >
              Verify
            </button>} */}

            {/* Change Button */}
            {/* {userData?.recoveryEmail.email !== "" && userData?.recoveryEmail?.verified && <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              onClick={handleChangeEmail}
            >
              {openRecoveryMail ? "Save" : "Change"}
            </button>}
          </div>
          {openRecoveryMail && <div className="bottomContainer w-[100%]">
            <div className="inputField w-[100%] h-[3rem] flex flex-col justify-center items-center relative">


              <input type="email" value={recoveryEmail} onChange={(e) => setRecoveryEmail(e.target.value)} name="firstName" id="firstName" className={`border-[.1rem]  px-[.5rem] py-[.5rem]  outline-none w-[100%] h-[100%] rounded-[.4rem] `} placeholder="joe@example.com" required />

            </div>

          </div>}
        </div> */}

        {/* Session Timeout */}
        {/* <div className="flex justify-between items-center py-4">
          <div>
            <h3 className="text-lg font-bold">Session Timeout</h3>
            <p className="text-sm text-gray-600">Automatically log out after inactivity</p>
          </div>
          {userData && <select onChange={handleSessionTimeOut} value={sessionTimeOut} className="bg-gray-200 border-gray-300 rounded px-4 py-2">
            <option value="30">30 Minutes</option>
            <option value="60">1 Hour</option>
            <option value="120">2 Hours</option>
          </select>}
        </div> */}


      </div>
    </div>
  );
};

export default AuthenticationSettings;
