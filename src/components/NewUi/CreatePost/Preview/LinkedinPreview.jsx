import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Image from 'next/image';
import { FaEarthAmericas } from 'react-icons/fa6';

const LinkedinPreview = ({data}) => {
    const {postCaption, setShowText, showText, postImages, postVideos, fileType} = data;
    
        return (
            <>
                <div className="post w-[94%] min-h-[26.18rem] bg-[#ffffff] rounded-[3px] shadow-[0px_0px_16px_1px_rgba(0,_0,_0,_0.1)]" >
    
                    {/* User Detail ======================================================== */}
                    <div className="upperContainer w-[100%] h-[3.6rem] py-[.81rem] pl-[.43rem] pr-[.6rem] flex items-center justify-between">
    
                        <div className="leftPostDetail w-[100%] h-[100%] flex items-center">
    
                            <div className="avatar w-[2.5rem] h-[2.5rem] rounded-[.18rem] ">
                                <Image src="/newUi/images/createPost/linkedinAvatar.svg" width={36} height={36} alt="avatar" className="w-[100%] h-[100%] object-fit" />
                            </div>
    
                            <div className="name text-[0.8rem] ml-[.5rem] flex flex-col">
                                <span className="text-[#000000] leading-tight font-bold text-[.93rem]">QuantumCrafter Studios Pvt. Ltd</span>
                                <span className="text-[#666666] leading-tight text-[0.75rem] font-medium flex items-center ">57 Followers</span>
                                <span className="text-[#666666] leading-tight text-[0.75rem] font-medium flex items-center ">Promoted</span>
                            </div>
                        </div>
    
                        <div className="rightPostDetail ">
                            <p className="more text-[1rem] cursor-pointer select-none">•••</p>
                        </div>
    
                    </div>
    
                    {/*  text contianer ====================================================== */}

                    <div className={`postTextContent px-[.43rem] py-[.3rem]  ${showText ? "" : "postText"} `} dangerouslySetInnerHTML={{ __html: postCaption }}>
                    </div>

                    {postCaption.length > 165 &&
                        <span className="text-[#4d7ef9] select-none cursor-pointer px-[.43rem]" onClick={() => setShowText(!showText)}>{showText ? "less" : "more"}</span>
                    }
    
                    {/* User Post Image ============================================================= */}
                    <div className={`middleContainer w-[100%] h-[18rem] ${postImages.length <= 0 ? "bg-[#E0E0E0]/40" : "bg-transparent"}`}>
                        <Swiper pagination={true} navigation={true} modules={[Pagination, Navigation]} className="mySwiper w-[100%] h-[24.3rem]">
    
                            {
                                fileType === "image" ? (
                                    postImages.length === 0 ? (
                                        <div className="w-[100%] h-[100%] bg-[#E0E0E0]"></div>
                                    ) : (
                                        postImages.map((item, index) => {
                                            console.log("item data", item)
                                            return <SwiperSlide key={index}>
                                                <Image
                                                    src={item}
                                                    width={390}
                                                    height={390}
                                                    alt="post"
                                                    className="w-[100%] h-[100%] object-fill "
                                                />
                                            </SwiperSlide>
                                        })
                                    )
                                ) : (
                                    postVideos.length === 0 ? (
                                        <div className="w-[100%] h-[100%] bg-[#E0E0E0]">data</div>
                                    ) : (
                                        postVideos.map((item, index) => (
                                            <SwiperSlide key={index}>
                                                <video width="320" height="240" controls className="w-[100%] h-[100%] object-fill">
                                                    <source src={item} type="video/mp4" />
                                                </video>
                                            </SwiperSlide>
                                        ))
                                    )
                                )
                            }
                        </Swiper>
                    </div>
    

                    {/*  lower contianer ====================================================== */}
                    <div className="lowerContainer h-[4.5rem] px-[.75rem] flex flex-col items-center justify-between select-none">
    
                        <div className="upperContainer w-[100%] h-[48%] flex items-center ">
                            <div className="left flex justify-center items-center ">
                                <Image src="/newUi/images/createPost/linkedinLikeCount.svg" width={24} height={24} alt="avatar" className="w-[1rem] h-[1rem] cursor-pointer" />
                            </div>
    
                            <div className="right flex items-center">
                                <p className="ml-[.5rem] text-[0.8rem] font-medium text-[#61676F]">15 Comments •</p>
                                <p className="ml-[.2rem] text-[0.8rem] font-medium text-[#61676F]">2 Shares</p>
                            </div>
                        </div>
    
                        <div className="line w-[100%] h-[1px] bg-[#d4d4d4]/50"></div>
    
                        <div className="lowerContainer w-[100%] h-[48%] flex justify-between items-center ">
                            <div className="icons w-[65%] flex justify-between items-center select-none">
    
                                <div className="item flex gap-[.5rem] items-center">
                                    <Image src="/newUi/images/createPost/linkedinLike.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                    <p className="text-[0.8rem] font-bold text-[#61676f]">Like</p>
    
                                </div>
                                <div className="item flex gap-[.5rem] items-center">
                                    <Image src="/newUi/images/createPost/linkedinComment.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                    <p className="text-[0.8rem] font-bold text-[#61676f]">Comment</p>
    
                                </div>
                                <div className="item flex gap-[.5rem] items-center">
                                    <Image src="/newUi/images/createPost/linkedinShare.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                    <p className="text-[0.8rem] font-bold text-[#61676f]">Share</p>
    
                                </div>
                            </div>
    
    
    
                        </div>
    
                    </div>
                </div>
            </>
        )
}

export default LinkedinPreview