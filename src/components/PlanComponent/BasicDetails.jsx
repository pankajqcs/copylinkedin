'use client'
import React, { useState } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';

const BasicDetails = ({ onNext, onBack }) => {
  const [formData, setFormData] = useState({
    brandName: '',
    industry: '',
    contact: '',
    websiteUrl: ''
  })

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("data: ", formData);
    onNext();
  }

  return (
    <>
      <div className='space-y-2'>
        <form onSubmit={handleSubmit}>
          <div className='flex flex-col justify-between space-y-6'>
            <div className='relative'>
              <label htmlFor='brandName' className=' labelbox  ms-3 px-2  '>Business/Brand Name</label>
              <input
                name='brandName'
                type="text"
                onChange={handleChange}
                value={formData.brandName}
                className=' border  border-gray-300 w-full h-[52px] focus:outline-none px-5 rounded-lg'
                // required
              />
            </div>
            <div>
              <label htmlFor='industry' className=' labelbox  ms-3 px-2  '>Business Type/Industry</label>
              <input
                name='industry'
                type='text'
                onChange={handleChange}
                value={formData.industry}
                className='border border-gray-300 w-full h-[52px] focus:outline-none px-5 rounded-lg'
                // required
              />
            </div>
            <div>
              <label htmlFor='contact' className=' labelbox  ms-3 px-2  '>Contact Number</label>
              <input
                name='contact'
                type='tel'
                onChange={handleChange}
                value={formData.contact}
                className='border border-gray-300 w-full h-[52px] focus:outline-none px-5 rounded-lg'
                // required
              />
            </div>
            <div>
              <label htmlFor='websiteUrl' className=' labelbox  ms-3 px-2  '>Website Url</label>
              <input
                name='websiteUrl'
                type='text'
                onChange={handleChange}
                value={formData.websiteUrl}
                className='border border-gray-300 w-full h-[52px] focus:outline-none px-5 rounded-lg'
                // required
              />
            </div>
          </div>
          {/* <button onclick */}
          <div className='flex justify-between lg:mt-10'>
            <button onClick={onBack} className='flex items-center gap-4 border border-gray-400 rounded-lg px-10 py-2'><span><FaArrowLeft className='text-[20px]' /></span>Back</button>
            <button type='submit' className='flex items-center gap-4 border border-gray-400 rounded-lg px-10 py-2'>Continue Setup<span><FaArrowRight className='text-[20px]' /></span></button>
          </div>
        </form >
      </div>
    </>
  )
}

export default BasicDetails