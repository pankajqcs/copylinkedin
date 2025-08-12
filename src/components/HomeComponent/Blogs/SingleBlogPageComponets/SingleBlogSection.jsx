import React from 'react'
import Image from 'next/image'



const DetailedBlog = ({ blogData }) => {
  return (
    <div className="chooseUsContainer pt-[25%] md:pt-[15%] xl:pt-[8%] w-full px-4 lg:px-[3.37rem] md:px-[3.12rem] z-[10]">
      {blogData && <div className="innerContainer w-full h-full bg-[#FFFFFF]/35 rounded-[.5rem] z-[10] px-4 py-4 md:px-[3.12rem]  lg:px-[3.12rem] lg:py-[3.12rem] flex flex-col items-start gap-5">

        {/* Image Placeholder */}
        <div className="w-full flex justify-start items-start">
          
          {!!blogData?.thumbnail && <Image src={`${blogData?.thumbnail}`} alt={'blog_Image'} width={1024} height={1024} className='w-[100%]  md:w-[80%] lg:w-[60%] aspect-video rounded-lg shadow-md' />}
          
        </div>

        {/* Heading */}
        <div className="textSection text-[#0E1C29] text-lg md:text-5xl font-semibold">
          {blogData?.heading?.replace(/_/g, " ")
            .split(" ")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")}
        </div>

        
        {/* <div className="shortDesc text-sm md:text-lg text-[#212121]">
          {getFirstSentence(blogData?.description)}
        </div> */}

       
        <div
          className="fullDesc text-lg md:text-xl text-[#212121]"
          dangerouslySetInnerHTML={{
            __html: blogData?.description || "",
          }}
        ></div>
      </div>}
    </div>
  );
};

export default DetailedBlog;
