import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Image from 'next/image';
import { FaEarthAmericas } from 'react-icons/fa6';

const XPreview = ({ data }) => {
    const { postCaption, setShowText, showText, postImages, postVideos, fileType } = data;

    return (
        <>
            <div className="post w-[94%] min-h-[24rem] bg-[#ffffff] rounded-[.5rem] shadow-[0px_0px_16px_1px_rgba(0,_0,_0,_0.1)]    flex" >

                <div className="left h-[100%] w-[15%] flex justify-center mt-[1.06rem]">
                    <div className="avatar w-[2.25rem] h-[2.25rem] rounded-[50%] ">
                        <Image src="/images/postImages/avatar.png" width={36} height={36} alt="avatar" className="w-[100%] h-[100%] object-fill" />
                    </div>
                </div>

                {/* User Detail */}
                <div className="right w-[83%] h-[100%] mt-[1.06rem]">


                    <div className="upperContainer h-[1rem] pr-[.6rem] flex items-center justify-between">

                        <div className="leftPostDetail flex items-center">



                            <div className="name text-[0.8rem]  flex">
                                <span className="text-[#000000] flex items-center gap-[.5rem] leading-tight font-bold text-[.93rem]">QuantumCrafter Studios 
                                    <span>
                                        <Image src={`/newUi/images/createPost/verified.svg`} width={18} height={18} alt={`verified_logo`} className='w-[1.12rem] h-[1.12rem]' />
                                    </span>

                                    <span className={`text-[#697785] text-[.9rem] font-normal`}>
                                        @qcsstudio
                                    </span>
                                </span>
                                
                            </div>
                        </div>


                    </div>

                    <div className={`postTextContent px-[.43rem] py-[.3rem]  ${showText ? "" : "postText"} `} dangerouslySetInnerHTML={{ __html: postCaption }}>
                    </div>
                    {postCaption.length > 165 &&
                        <span className="text-[#4d7ef9] select-none cursor-pointer px-[.43rem]" onClick={() => setShowText(!showText)}>{showText ? "less" : "more"}</span>
                    }

                    {/* User Post Image */}
                    <div className={`middleContainer w-[100%] h-[16.6rem] rounded-[1.25rem] ${postImages.length <= 0 ? "bg-[#E0E0E0]/40" : "bg-transparent"}`}>
                        <Swiper pagination={true} navigation={true} modules={[Pagination, Navigation]} className="mySwiper w-[100%] h-[24.3rem] ">

                            {
                                fileType === "image" ? (
                                    postImages.length === 0 ? (
                                        <div className="w-[100%] h-[100%] bg-[#E0E0E0] rounded-[1.25rem]"></div>
                                    ) : (
                                        postImages.map((item, index) => {
                                            console.log("item data", item)
                                            return <SwiperSlide key={index}>
                                                <Image
                                                    src={item}
                                                    width={390}
                                                    height={390}
                                                    alt="post"
                                                    className="w-[100%] h-[100%] object-fill rounded-[1.25rem]"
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
                                                <video width="320" height="240" controls className="w-[100%] h-[100%] object-fill rounded-[1.25rem]">
                                                    <source src={item} type="video/mp4 " />
                                                </video>
                                            </SwiperSlide>
                                        ))
                                    )
                                )
                            }
                        </Swiper>
                    </div>

                    <div className="lowerContainer h-[4.5rem] flex flex-col  ">

                        <div className="leftContainer w-[100%] h-[48%] flex items-center gap-[1rem] justify-between">
                            <div className="icons w-[90%] flex gap-[2rem] items-center ">

                                <div className="item flex gap-[.5rem] items-center">
                                    <Image src="/newUi/images/createPost/xComment.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                    <p className="text-[0.8rem] font-medium text-[#61676F]">2.5K</p>

                                </div>
                                <div className="item flex gap-[.5rem] items-center">
                                    <Image src="/newUi/images/createPost/xRetweet.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                    <p className="text-[0.8rem] font-medium text-[#61676F]">2K</p>

                                </div>
                                <div className="item flex gap-[.5rem] items-center">
                                    <Image src="/newUi/images/createPost/xLike.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                    <p className="text-[0.8rem] font-medium text-[#61676F]">27.7K</p>

                                </div>
                                <div className="item flex gap-[.5rem] items-center">
                                    <Image src="/newUi/images/createPost/xShare.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />

                                </div>
                            </div>
                        </div>

                        

                        <div className="rightContainer w-[100%] h-[38%] flex items-center ">
                            <div className="icons w-[90%] flex  items-center ">

                                <div className="item flex gap-[.5rem] items-center">
                                    <Image src="/newUi/images/createPost/xArrow.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                    <p className="text-[0.8rem] font-medium text-[#61676F]">Promoted</p>

                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default XPreview