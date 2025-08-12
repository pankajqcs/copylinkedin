"use client"
import { useContext, useEffect } from "react";
import BlogCard from "./BlogCard"
import RecentBlogCard from "./RecentBlogCard"
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { BlogDataContext } from "@/Context/Blogs.context";

const AllBlogs = () => {

    const {GetBlogData ,multipleBlogData} = useContext(BlogDataContext);

    useEffect(()=>{
        GetBlogData();
    },[]);


    return (
        <>
            <div className="blogContainer px-[3.375rem] w-[100%] h-[100%] py-[2rem] z-[20]">

                {/* Inner Container */}
                <div className="blogInnerContainer w-[100%] h-[100%] p-[3.125rem] bg-[#ffffff]/35 rounded-[0.8rem] flex flex-col ">

                <div className="headingContainer w-[100%] flex justify-center">
                    <p className="heading text-[1.8rem] text-[#000000]" >Beyond the Canvas Stories from QuantumCrafter Studio</p>
                </div>

                <div className="lowerContainer  flex w-[100%] justify-between">

                    {/* Left Container */}
                    <div className="leftConatiner w-[66%] h-[100%]  mt-[3.43rem]  flex  gap-[1.5rem] flex-wrap ">
                        
                        {multipleBlogData && multipleBlogData.map((blog,index)=>{
                            return <BlogCard blog={blog} key={index}/>
                        })}
                        
                        {/* <BlogCard/>
                        <BlogCard/>
                        <BlogCard/>
                        <BlogCard/> */}

                    </div>

                    {/* Right Container */}
                    <div className="rightConatiner w-[33%] mt-[3.43rem] h-[32rem] bg-[#ffffff] rounded-[0.75rem] pt-[3.12rem] pl-[1.56rem] pr-[1.8rem] pb-[1.87rem] ">
                        
                        <div className="headingContainer">

                            <p className="heading font-extrabold text-[1.62rem] text-[#000000]">Recent Post’s</p>

                            <div className="blogConatiner w-[100%] h-[100%] flex flex-col gap-[1.5rem] mt-[1.87rem]">
                                {
                                    multipleBlogData && multipleBlogData.slice(0,5).map((blog,index)=>{
                                        return <RecentBlogCard blog={blog} key={index}/>
                                    })
                                }
                                
                                {/* <RecentBlogCard/>
                                <RecentBlogCard/>
                                <RecentBlogCard/>
                                <RecentBlogCard/> */}

                            </div>

                        </div>

                    </div>

                </div>

                {/* <div className="paginationContainer w-[100%] mt-[3.125rem] flex justify-center items-center">

                    <div className="pagination flex gap-[0.5rem]">

                        <div className="paginationButton w-[2rem] h-[2rem] rounded-[0.25rem] bg-[#ffffff] text-[#000000] text-[0.875rem] flex justify-center items-center cursor-pointer border-[2px] border-[#DFE3E8]"><IoIosArrowBack /></div>
                        <div className="paginationButton w-[2rem] h-[2rem] rounded-[0.25rem] bg-[#ffffff] text-[#000000] text-[0.875rem] font-bold flex justify-center items-center cursor-pointer border-[2px] border-[#4200FF] "> 1 </div>
                        <div className="paginationButton w-[2rem] h-[2rem] rounded-[0.25rem] bg-[#ffffff] text-[#000000] text-[0.875rem] font-bold flex justify-center items-center cursor-pointer border-[2px] border-[#DFE3E8]"> 2 </div>
                        <div className="paginationButton w-[2rem] h-[2rem] rounded-[0.25rem] bg-[#ffffff] text-[#000000] text-[0.875rem] font-bold flex justify-center items-center cursor-pointer border-[2px] border-[#DFE3E8]"> ... </div>
                        <div className="paginationButton w-[2rem] h-[2rem] rounded-[0.25rem] bg-[#ffffff] text-[#000000] text-[0.875rem] font-bold flex justify-center items-center cursor-pointer border-[2px] border-[#DFE3E8]"> 9 </div>
                        <div className="paginationButton w-[2rem] h-[2rem] rounded-[0.25rem] bg-[#ffffff] text-[#000000] text-[0.875rem] font-bold flex justify-center items-center cursor-pointer border-[2px] border-[#DFE3E8]"> 10 </div>
                        <div className="paginationButton w-[2rem] h-[2rem] rounded-[0.25rem] bg-[#ffffff] text-[#000000] text-[0.875rem] flex justify-center items-center cursor-pointer border-[2px] border-[#DFE3E8]"> <IoIosArrowForward/> </div>
 
                    </div>

                </div> */}

                </div>

            </div>
        </>
    )
}

export default AllBlogs