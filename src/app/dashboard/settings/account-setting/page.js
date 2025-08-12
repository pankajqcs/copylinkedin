'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import { FaEnvelope } from 'react-icons/fa';

const page = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    businessName: '',
    role1: '',
    timezone: '',
    role2: '',
  });

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="max-w-6xl bg-white/60 mx-auto px-6 py-8">
      {/* Top Section */}
      <h2 className="text-[14px] font-bold mb-4">Personal Information</h2>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Image
            src="/images/dashboardImages/Ellipse 11.png"
            alt="Profile"
            width={93}
            height={93}
            className="md:w-[93px] md:h-[93px] w-[60px] h-[60px] rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-[15px]">Natashia Bunny</h3>
            <p className="text-sm text-gray-500">natashiabunny@gmail.com</p>
          </div>
        </div>
        <button className="bg-[#2196F3] text-white text-sm px-4 py-1.5 rounded-md hover:bg-blue-600">
          Edit
        </button>
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="border px-3 py-2 rounded-md text-sm w-full"
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="border px-3 py-2 rounded-md text-sm w-full"
        />
        <input
          type="text"
          name="businessName"
          placeholder="Business Name"
          value={formData.businessName}
          onChange={handleChange}
          className="border px-3 py-2 rounded-md text-sm w-full"
        />
        <input
          type="text"
          name="role1"
          placeholder="Role/Job Title"
          value={formData.role1}
          onChange={handleChange}
          className="border px-3 py-2 rounded-md text-sm w-full"
        />
        <input
          type="text"
          name="timezone"
          placeholder="Timezone"
          value={formData.timezone}
          onChange={handleChange}
          className="border px-3 py-2 rounded-md text-sm w-full"
        />
        <input
          type="text"
          name="role2"
          placeholder="Role/Job Title"
          value={formData.role2}
          onChange={handleChange}
          className="border px-3 py-2 rounded-md text-sm w-full"
        />
      </div>

      {/* Email Display Section */}
      <div className="mt-8">
        <p className="text-sm font-medium mb-2">My email Address</p>
        <div className="flex items-center gap-4 bg-[#f5f5f5] px-4 py-2 rounded-md max-w-md">
          <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
            <FaEnvelope />
          </div>
          <div>
            <p className="text-sm font-medium">natashiabunny@gmail.com</p>
            <p className="text-xs text-gray-500">1 month ago</p>
          </div>
        </div>
        <button className="mt-4 text-sm text-[#2196F3] hover:underline">
          + Add Email Address
        </button>
      </div>
    </div>
  );
};

export default page;
