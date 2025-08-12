import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Image from 'next/image';
import { FaEarthAmericas } from 'react-icons/fa6';

const FacebookPreview = ({data}) => {

    const {postCaption, setShowText, showText, postImages, postVideos, fileType} = data;

    return (
        <>
            <div className="post w-[94%] min-h-[24rem] bg-[#ffffff] rounded-[.5rem] shadow-[0px_0px_16px_1px_rgba(0,_0,_0,_0.1)]    " >

                {/* User Detail */}
                <div className="upperContainer h-[3.1rem] py-[.81rem] pl-[.43rem] pr-[.6rem] flex items-center justify-between">

                    <div className="leftPostDetail flex items-center">

                        <div className="avatar w-[2.25rem] h-[2.25rem] rounded-[50%] ">
                            <Image src="/images/postImages/avatar.png" width={36} height={36} alt="avatar" className="w-[100%] h-[100%] object-fill" />
                        </div>

                        <div className="name text-[0.8rem] ml-[.5rem] flex flex-col">
                            <span className="text-[#405893] leading-tight font-bold text-[.93rem]">QuantumCrafter Studios Pvt. Ltd</span>
                            <span className="text-[#61676F] leading-tight text-[0.8rem] font-medium flex items-center ">Suponsored • <span className="ml-[.2rem]"><FaEarthAmericas className="text-[.8rem]" /></span></span>
                        </div>
                    </div>

                    <div className="rightPostDetail ">
                        <p className="more text-[1rem] cursor-pointer select-none">•••</p>
                    </div>

                </div>

                <div className={`postTextContent px-[.43rem] py-[.3rem]  ${showText ? "" : "postText"} `} dangerouslySetInnerHTML={{ __html: postCaption }}>
                </div>
                {postCaption.length > 165 &&
                    <span className="text-[#4d7ef9] select-none cursor-pointer px-[.43rem]" onClick={() => setShowText(!showText)}>{showText ? "less" : "more"}</span>
                }

                {/* User Post Image */}
                <div className={`middleContainer w-[100%] h-[16.3rem] ${postImages.length <= 0 ? "bg-[#E0E0E0]/40" : "bg-transparent"}`}>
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

                <div className="lowerContainer h-[4.5rem] px-[.75rem] flex flex-col items-center justify-between">

                    <div className="leftContainer w-[100%] h-[48%] flex items-center gap-[1rem] justify-between">
                        <div className="left flex items-center ">
                            <Image src="/newUi/images/createPost/facebookLikeCount.svg" width={24} height={24} alt="avatar" className="w-[1.5rem] h-[1.5rem] cursor-pointer" />
                            <p className="ml-[.5rem] text-[0.8rem] font-medium text-[#61676F]">223</p>
                        </div>

                        <div className="right flex ">
                            <p className="ml-[.5rem] text-[0.8rem] font-medium text-[#61676F]">133 Comments</p>
                            <p className="ml-[.5rem] text-[0.8rem] font-medium text-[#61676F]">23 Shares</p>
                        </div>
                    </div>

                    <div className="line w-[100%] h-[1px] bg-[#d4d4d4]/50"></div>

                    <div className="rightContainer w-[100%] h-[48%] flex justify-between items-center ">
                        <div className="icons w-[90%] flex justify-evenly items-center ">

                            <div className="item flex gap-[.5rem] items-center">
                                <Image src="/newUi/images/createPost/facebookLike.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                <p className="text-[0.8rem] font-medium text-[#61676F]">Like</p>

                            </div>
                            <div className="item flex gap-[.5rem] items-center">
                                <Image src="/newUi/images/createPost/facebookComment.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                <p className="text-[0.8rem] font-medium text-[#61676F]">Comment</p>

                            </div>
                            <div className="item flex gap-[.5rem] items-center">
                                <Image src="/newUi/images/createPost/facebookShare.svg" width={24} height={24} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />
                                <p className="text-[0.8rem] font-medium text-[#61676F]">Share</p>

                            </div>
                        </div>

                        <div className="item flex gap-[.5rem] items-center">
                            <Image src="/newUi/images/createPost/avatar.svg" width={1024} height={1024} alt="avatar" className="w-[1.125rem] h-[1.125rem] cursor-pointer" />

                        </div>


                    </div>

                </div>
            </div>
        </>
    )
}

export default FacebookPreview