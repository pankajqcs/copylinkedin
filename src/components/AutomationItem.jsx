'use client';
import Image from 'next/image';
import { useState } from 'react';
import { FaInstagram, FaLinkedin, FaFacebookF } from 'react-icons/fa';
import { FiLink2 } from 'react-icons/fi';

const platformIcons = {
  instagram: <FaInstagram className="text-[#E1306C]" />,
  linkedin: <FaLinkedin className="text-[#0e76a8]" />,
  facebook: <FaFacebookF className="text-[#3b5998]" />,
};

const AutomationItem = ({ item }) => {
  const [isActive, setIsActive] = useState(item.active);

  return (
    <div className="md:flex md:justify-between md:items-center grid grid-cols-1 p-4 border space-y-3  rounded-lg bg-white shadow-sm">
      {/* Left */}
      <div className="flex items-start w-full md:w-[40%] gap-3">
        <input type="checkbox" className="mt-1" />
        <div className=' '>
          <p className="font-medium text-sm text-gray-800">{item.title}</p>
          <p className="text-xs text-gray-500 mt-1">{item.time}</p>
        </div>
      </div>

      {/* Middle */}
      <div className="flex items-center  w-full md:w-[15%] gap-4 ms-5 md:ms-0">
        <div className="flex items-center w-full md:space-x-1 space-x-3 text-lg">
          {item.platforms.slice(0, 3).map((platform, idx) => (
            <span key={idx}>{platformIcons[platform]}</span>
          ))}
          {item.platforms.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-semibold">
              +{item.platforms.length - 3}
            </span>
          )}
        </div>
      </div>

       <div className="flex items-center text-xs gap-2 ms-5 md:ms-0 ">
          <p className="bg-red-100 text-red-500 px-2 py-0.5 rounded-full font-medium">{item.errorCount}</p>
          <p className="text-[#52525B] flex items-center gap-2 px-2 py-1 bg-[#F3F3F4] rounded-full">
            <span><Image src='/images/automation-rules/triggred.png' width={16} height={16} alt='trigger' /> </span>
            {item.totalTriggered}
          </p>
          <p className="text-[#52525B] flex items-center gap-2 px-2 py-1 bg-[#F3F3F4] rounded-full">
            <span><Image src='/images/automation-rules/iconsax-send.png' width={16} height={16} alt='trigger' /> </span>
            {item.totalUsers}
          </p>
          <p className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full">{item.mode}</p>
        </div>

      {/* Right */}
      <div className="flex items-center gap-3 ms-5 md:ms-0">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={isActive}
            onChange={() => setIsActive(!isActive)}
          />
          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-500 transition-all duration-300"></div>
          <div className="absolute left-1 top-0.5 w-4 h-4 bg-white border rounded-full transition-all duration-300 peer-checked:translate-x-4"></div>
        </label>
        <Image src="/images/automation-rules/icon-edit.png" width={24} height={24} alt='edit' />
        {/* <FiLink2 className="text-gray-500 cursor-pointer" /> */}
      </div>
    </div>
  );
};

export default AutomationItem;
