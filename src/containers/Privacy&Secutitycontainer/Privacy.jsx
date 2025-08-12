import React from 'react'
import AuthenticationSetting from '@/components/privacy&security/AuthenticationSetting'
import PrivacySetting from '@/components/privacy&security/PrivacySetting'
import RecentDeviceActivity from '@/components/privacy&security/RecentDeviceActivity'
import SecurityStatus from '@/components/privacy&security/SecurityStatus'

const Privacy = () => {
  return (
    <>
<div className="w-[95%] sm:w-[95%] mx-auto mt-8 p-6 bg-white/30 md:rounded-2xl rounded-none shadow-md relative z-10 overflow-y-auto scrollbar-hide max-h-[80vh]">
      <h1 className="text-[18px] font-semibold  mb-6 font-telegraf">Report's</h1>
        <SecurityStatus/>
        <AuthenticationSetting/>
        {/* <PrivacySetting/> */}
        <RecentDeviceActivity/>
      </div>
    </>
  )
}

export default Privacy