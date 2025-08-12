import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Image from 'next/image';

const InstagramPreview = ({data}) => {

    const {postCaption, setShowText, showText, postImages, postVideos, fileType} = data;
    return (
        <>
            <div className="post w-[94%] min-h-[30rem] bg-[#ffffff] rounded-[.5rem] shadow-[0px_0px_16px_1px_rgba(0,_0,_0,_0.1)]    " >

                {/* User Detail */}
                <div className="upperContainer h-[3.12rem] py-[.81rem] pl-[.43rem] pr-[.6rem] flex items-center justify-between">

                    <div className="leftPostDetail flex items-center">

                        <div className="avatar w-[2.25rem] h-[2.25rem] rounded-[50%] ">
                            <Image src="/images/postImages/avatar.png" width={36} height={36} alt="avatar" className="w-[100%] h-[100%] object-fill" />
                        </div>

                        <div className="name text-[0.8rem] ml-[.5rem]"><span className="text-[#000000] font-bold">qcsstudio</span> • just now</div>
                    </div>

                    <div className="rightPostDetail">
                        <p className="more text-[1rem] cursor-pointer select-none">•••</p>
                    </div>

                </div>

                <div className={`postTextContent px-[.43rem] py-[.3rem]  ${showText ? "" : "postText"} `} dangerouslySetInnerHTML={{ __html: postCaption }}>
                </div>
                {postCaption.length > 165 &&
                    <span className="text-[#4d7ef9] select-none cursor-pointer px-[.43rem]" onClick={() => setShowText(!showText)}>{showText ? "less" : "more"}</span>
                }

                {/* User Post Image */}
                <div className={`middleContainer w-[100%] h-[24.3rem] ${postImages.length <= 0 ? "bg-[#E0E0E0]/40" : "bg-transparent"}`}>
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

                <div className="lowerContainer h-[2.75rem] px-[.75rem] flex items-center justify-between">

                    <div className="leftContainer w-[70%] h-[100%] flex items-center gap-[1rem]">
                        <Image src="/images/postImages/like.png" width={24} height={24} alt="avatar" className="w-[1.5rem] h-[1.5rem] cursor-pointer" />
                        <Image src="/images/postImages/comment.png" width={24} height={24} alt="avatar" className="w-[1.5rem] h-[1.5rem] cursor-pointer" />
                        <Image src="/images/postImages/share.png" width={24} height={24} alt="avatar" className="w-[1.5rem] h-[1.5rem] cursor-pointer" />
                    </div>

                    <div className="rightContainer">
                        <Image src="/images/postImages/save.png" width={24} height={24} alt="avatar" className="w-[1.2rem] h-[1.5rem] cursor-pointer" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default InstagramPreview