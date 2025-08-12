import Image from 'next/image'
import React from 'react'
import { BsFillReplyAllFill } from 'react-icons/bs'
import { CiSearch } from 'react-icons/ci'
import { FiArchive, FiClock, FiCornerUpLeft, FiMoreVertical, FiTrash2 } from 'react-icons/fi'

const InboxContainer = () => {
    return (
        <>
            <div className='bg-[#FFFFFF]  mx-5 my-10 h-[100vh] flex '>
                {/* -----------Inbox left-container ------------- */}
                <div className=' w-[40%] '>
                    <div className=' inbox-head flex justify-between items-center px-4 py-3'>
                        <h3 className='text-lg font-bold text-[#000000] '>Inbox</h3>
                        <div className='flex bg-[#F3F3F4] gap-3 p-2 rounded-lg'>
                            <button>Inbox</button>
                            <button> Comment</button>
                        </div>
                    </div>
                    <hr className='my-2 border-gray-500' />

                    <div className='px-4 space-y-3 '>
                        <div className='search '>
                            <div className='lg:flex  border md:flex hidden  h-[43px] justify-between items-center  gap-3 bg-[#FFFFFF] rounded-lg  px-4'>
                                <CiSearch className='text-2xl' />
                                <input type="text" className='text-lg w-full  focus:outline-none bg-[#FFFFFF]' placeholder='Search' />
                            </div>
                        </div>
                        <div className='overflow-y-scroll no-scrollbar space-y-3 h-[350px] '>
                            <div className='rounded-lg p-4 space-y-2 border'>
                                <h3 className='text-[16px] font-bold text-[#18181B]'>Alice Smith</h3>
                                <p className='text-[15px] text-[#71717A]'>A SaaS (Software as a Service) platform offers cloud-based software solutions, accessible via the internet. But</p>
                                <div className='flex gap-4'>
                                    <button className='bg-[#181818] text-white text-[14px] px-4  py-2 rounded-lg'>Meeting</button>
                                    <button className='text-[14px] px-4  py-2'>Work</button>
                                </div>

                            </div>
                            <div className='rounded-lg p-4 space-y-2 border'>
                                <h3 className='text-[16px] font-bold text-[#18181B]'>Alice Smith</h3>
                                <p className='text-[15px] text-[#71717A]'>A SaaS (Software as a Service) platform offers cloud-based software solutions, accessible via the internet. But</p>
                                <div className='flex gap-4'>
                                    <button className='bg-[#181818] text-white text-[14px] px-4  py-2 rounded-lg'>Meeting</button>
                                    <button className='text-[14px] px-4  py-2'>Work</button>
                                </div>

                            </div>
                            <div className='rounded-lg p-4 space-y-2 border'>
                                <h3 className='text-[16px] font-bold text-[#18181B]'>Alice Smith</h3>
                                <p className='text-[15px] text-[#71717A]'>A SaaS (Software as a Service) platform offers cloud-based software solutions, accessible via the internet. But</p>
                                <div className='flex gap-4'>
                                    <button className='bg-[#181818] text-white text-[14px] px-4  py-2 rounded-lg'>Meeting</button>
                                    <button className='text-[14px] px-4  py-2'>Work</button>
                                </div>

                            </div>
                            <div className='rounded-lg p-4 space-y-2 border'>
                                <h3 className='text-[16px] font-bold text-[#18181B]'>Alice Smith</h3>
                                <p className='text-[15px] text-[#71717A]'>A SaaS (Software as a Service) platform offers cloud-based software solutions, accessible via the internet. But</p>
                                <div className='flex gap-4'>
                                    <button className='bg-[#181818] text-white text-[14px] px-4  py-2 rounded-lg'>Meeting</button>
                                    <button className='text-[14px] px-4  py-2'>Work</button>
                                </div>

                            </div>
                        </div>
                    </div>


                </div>
                {/* ----------Right-Container-------------- */}
                <div className=' w-[60%]'>
                    <div className="w-full  mx-auto border rounded shadow-md bg-white font-sans">
                        {/* Header Icons */}
                        <div className="flex items-center justify-between px-4 py-2 border-b">
                            <div className="flex gap-4 text-gray-600 text-lg">
                                <FiTrash2 />
                                <FiArchive />
                                <FiClock />
                            </div>
                            <div className="flex gap-4 text-gray-600 text-lg">
                                <BsFillReplyAllFill />
                                <FiCornerUpLeft />
                                <FiMoreVertical />
                            </div>
                        </div>

                        {/* Sender Info */}
                        <div className="px-4 py-2 border-b text-[#18181B] flex items-center gap-4">
                            <Image src='/images/dashboardImages/inbox.png' width={42} height={42} alt='inbox' />
                            <div className='w-full'>
                                <div className='flex justify-between items-center '>
                                    <h2 className="text-sm font-medium text-[#18181B]">Alice Smith</h2>
                                    <p className="text-xs ">Mar 25, 2025, 1:15:00 PM</p>
                                </div>
                                <p className="text-xs ">Re: Project Update</p>
                                <p className="text-xs ">Re: alicesmith@example.com</p>
                            </div>
                        </div>

                        {/* Message Body */}
                        <div className="px-4 py-3 space-y-4 text-sm text-[#000000] text-[15px] leading-relaxed">
                            <p>
                                Hi, let's have a meeting tomorrow to discuss the project. I've been reviewing the project details and have some ideas I'd like to share. It's crucial that we align on our next steps to ensure the project's success.
                            </p>
                            <p>
                                Hi, let's have a meeting tomorrow to discuss the project. I've been reviewing the project details and have some ideas I'd like to share. It's crucial that we align on our next steps to ensure the project's success.
                            </p>
                            <p>
                                Hi, let's have a meeting tomorrow to discuss the project. I've been reviewing the project details and have some ideas I'd like to share. It's crucial that we align on our next steps to ensure the project's success.
                            </p>
                            <p>Thanks, Emily</p>
                        </div>

                        {/* Reply Section */}
                        <div className="px-4 py-3 border-t">
                            <input
                                type="text"
                                placeholder="Reply Emily Davis.."
                                className="w-full border rounded px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-gray-400"
                            />
                            <div className="flex justify-between items-center mt-2">
                                <div className="flex items-center gap-2">
                                    <input type="checkbox" id="mute" />
                                    <label htmlFor="mute" className="text-xs text-gray-600">Mute this thread</label>
                                </div>
                                <button className="bg-gray-800 text-white text-xs px-4 py-1 rounded hover:bg-gray-700">
                                    Send
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default InboxContainer