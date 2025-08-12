"use client"
import Image from "next/image"
import { useContext, useEffect, useState, useRef } from "react";
import { TiArrowSortedDown } from "react-icons/ti";
import { RxCross2 } from "react-icons/rx";
import { MdCancel } from "react-icons/md";
import TextEditor from "@/components/common/TextEditor";
import { FaUser } from "react-icons/fa";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { FaEarthAmericas } from "react-icons/fa6";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import PostPreview from "./PostPreview";
import { userContext } from "@/Context/user.context";
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';

import "primereact/resources/themes/lara-light-cyan/theme.css";
import postContext from "@/Context/post.context";



const CreatePost = () => {
    const toast = useRef(null);

    // Use States -----------------------------------------


    const [selectedAccount, setselectedAccount] = useState([]);

    const [connectedAccounts, setConnectedAccounts] = useState([]);

    const [selectedSocial, setSelectedSocial] = useState([]);


    const [activeInstruction, setActiveInstruction] = useState('Instagram');
    const [errorAlert, setErrorAlert] = useState({
        status: false,
        message: "",
        severity: "warn"
    })

    // text editor popup options
    const [openStorage, setOpenStorage] = useState(false);


    // preview section 
    const [activeSocialButton, setActiveSocialButton] = useState(1);

    const [socialButton, setsocialButton] = useState([
        {
            img: "/images/postImages/linkedin.png",
            social: "linkedin",
            id: 1
        },
        {
            img: "/images/postImages/instagram.svg",
            social: "instagram",
            id: 2
        }, {
            img: "/images/postImages/facebook.png",
            social: "facebook",
            id: 3
        }, {
            img: "/newUi/images/createPost/xLogo.svg",
            social: "x",
            id: 4
        }
    ]);



    // post form states ---------------------------------------------
    const [formImage, setFormImage] = useState([]);
    const [formVideo, setFormVideo] = useState([]);
    const [postCaption, setPostCaption] = useState("");


    // schedule post
    const [scheduleDate, setScheduleDate] = useState(new Date());
    const [scheduleTime, setScheduleTime] = useState(new Date());
    const [schedulePost, setSchedulePost] = useState(false);
    const [formattedDate, setFormattedDate] = useState(formatDate(new Date()));
    const [formattedTime, setFormattedTime] = useState(formatTime(new Date()));

    // preview states
    const [showText, setShowText] = useState(false);
    const [fileType, setFileType] = useState(false);
    const [postImages, setPostImages] = useState([]);
    const [postVideos, setPostVideos] = useState([]);


    // use contexts -------------------------------------------------
    const { clientData, getClientData } = useContext(userContext);
    const { loading, setLoading, error, setError, postLinkedin, postSchedule } = useContext(postContext);

    // use effects --------------------------------------------------
    useEffect(() => {
        getClientData();
    }, []);

    useEffect(() => {

        clientData?.platforms?.map((account) => {
            setConnectedAccounts(prev => {
                if (!prev.includes(account?.platformName)) {
                    return [...prev, account?.platformName]
                }
                return prev;
            });
        })
    }, [clientData]);

    useEffect(() => {
        console.log("connectedAccounts:", connectedAccounts);
    }, [connectedAccounts]);

    useEffect(() => {
        console.log("Selected Account's: ", selectedAccount);
    }, [selectedAccount]);

    // Select Account methods =================================
    const showWarn = () => {
        toast.current.show({ severity: 'warn', summary: 'Warning', detail: 'Message Content', life: 3000 });
    }


    const handleOption = (e) => {
        const selectedData = JSON.parse(e.target.value);
        console.log("Selected Data:", selectedData);
        let errorMessage = "";
        setErrorAlert({ status: false, message: "", severity: "", });

        setselectedAccount(prev => {
            let flagData = false;
            for (let index = 0; index < prev.length; index++) {
                if (prev[index].uniqueId === selectedData?.uniqueId) {
                    flagData = true;
                    errorMessage = "Account is already added.";
                }

                if (prev[index].platformName === selectedData?.platformName) {
                    flagData = true;
                    errorMessage = `An account from ${selectedData.platformName} is already selected.`;
                }
            }

            if (!flagData) {
                setSelectedSocial(prev => {
                    if (!prev.includes(selectedData?.platformName)) {
                        return [...prev, selectedData?.platformName];
                    }
                    return prev;
                });
                return [...prev, {
                    accessToken: selectedData?.accessToken,
                    accountType: selectedData?.accountType,
                    platformName: selectedData?.platformName,
                    uniqueId: selectedData?.uniqueId,
                    userName: selectedData?.userName
                }];
            } else {
                setErrorAlert({ status: true, message: errorMessage, severity: "warn", });
                return [...prev];
            }
        });
    }

    console.log("selected Social,", selectedSocial);

    const deleteselectedAccount = (accountName) => {
        setselectedAccount(prev => {
            const data = prev.filter(account => {
                if (accountName != account) {
                    return account;
                } else {
                    setSelectedSocial(prev => {
                        const data = prev.filter((social) => {
                            if (social != account.platformName) {
                                return social;
                            }
                        });
                        return [...data];
                    });
                }
            });
            return data;
        });
        setErrorAlert({ status: false, message: "", severity: "", });
    }

    const socialMedia = ['Instagram', 'Linkedin', 'Pinterest', 'Facebook', 'Snapchat', 'YouTube'];

    // Methods for post submition and image and video handling ------------------------------------
    // Post Submit 
    const HandleSubmit = () => {
        // console.log({ postCaption, privacy, formImage, selectedAccount, fileType, formVideo });
        if (!schedulePost) {
            console.log("Selected Accounts Data for publish:", selectedAccount);
            postLinkedin({ postCaption, formImage, selectedAccount, fileType, formVideo });
        } else if (schedulePost) {
            console.log("schedule date", scheduleDate);
            console.log("schedule time", scheduleTime);
            const [hours, minutes] = scheduleTime.split(":").map(Number); // Convert to numbers
            const selectedDate = new Date(scheduleDate); // Convert string to Date

            // Set hours and minutes
            selectedDate.setHours(hours);
            selectedDate.setMinutes(minutes);
            selectedDate.setSeconds(0);

            const timeStamp = selectedDate.getTime();

            // alert(timeStamp);
            console.log("Time Stamp", timeStamp);
            postSchedule({ postCaption, formImage, selectedAccount, fileType, formVideo, timeStamp });
        }
    }

    // Image Upload handle
    const handleFileChange = async (e) => {
        try {

            const images = Array.from(e.target.files);

            const imagesUrl = images.map(file => URL.createObjectURL(file));
            setPostImages(prev => [...prev, ...imagesUrl]);
            setFileType("image");

            // Convert images to base64 string
            const base64Images = await Promise.all(
                images.map(async (file) => {
                    const base64 = await convertToBase64(file); // Convert each file to base64
                    return { imageFile: base64 };
                })
            );

            setFormImage(prev => [...prev, ...base64Images]);
            setFormVideo([]);


        } catch (error) {
            console.log("Unable to upload Images Please Try again Later");

        }
    }

    // Video Upload handle
    const handleVideoFileChange = async (e) => {
        try {
            // converting file type into array
            const videos = Array.from(e.target.files);

            // Converting videos to url:
            const videoUrl = videos.map((file) => URL.createObjectURL(file));
            setPostVideos(prev => [...prev, ...videoUrl]);
            setFileType("video");

            // Converting video into base64 
            const base64Videos = await Promise.all(
                videos.map(async (file) => {
                    const base64Data = await convertToBase64(file);
                    return { videoFile: base64Data };
                })
            );

            setFormVideo(prev => [...prev, ...base64Videos]);
            setFormImage([]);


        } catch (error) {
            console.log("Unable to upload Video File.");
        }
    }

    // Function to convert a file to a Base64 string
    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result); // On success, resolve with base64 string
            reader.onerror = reject; // Reject on error
            reader.readAsDataURL(file); // Read the file as base64
        });
    };

    // schedule post ---------------------------------------------------------

    // Date Change
    const handleDateChange = (e) => {
        setScheduleDate(e.target.value);
        const selectedDate = new Date(e.target.value);
        alert(selectedDate);
        alert(e.target.value);
        console.log("Date Schedule : ", e.target.value);
        if (!isNaN(selectedDate)) {
            setFormattedDate(formatDate(selectedDate));
        }
    }

    function formatDate(date) {
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    }



    // Time change
    const handleTimeChange = (e) => {
        setScheduleTime(e.target.value);
        setFormattedTime(e.target.value);
    };

    function formatTime(date) {
        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",

            hour12: true,
        });
    }


    // Cancel method ----------------------------------------------------------------------------
    const [cancelData, setCancelData] = useState(false);
    const cancelAll = () => {

        setCancelData(true);
        setPostVideos([]);
        setPostImages([]);
        setFileType(false);
        setShowText(false);
        setPostCaption("");
        setFormVideo([]);
        setFormImage([]);
        setSelectedSocial([]);
        setActiveSocialButton(1);
        setErrorAlert({
            status: false,
            message: "",
            severity: "warn"
        });
        setselectedAccount([]);



        setTimeout(() => {
            setCancelData(false);
        }, 2000);
    }



    // ===================================== (Main Methods) ==========================================
    return (
        <>
            {/* Main Container */}
            <section className="createPostMainContainer w-[100%] h-[100%]" >
                <Toast ref={toast} />


                {/* Inner Container */}
                <div className="createPostInnerContainer w-[100%] h-[100%] pt-[1.87rem] px-[1.3rem] flex gap-[0.62rem]">

                    {/* Left Section */}
                    <div className="leftContainer relative md:w-[70%] w-full  h-[100%] bg-[#ffffff]  px-4 pt-[1.56rem] overflow-hidden overflow-y-scroll no-scrollbar">

                        {/* Heading section =========================================== */}
                        <div className="createPostHeadingContainer ">
                            <p className="text-[1.125rem] font-extrabold">Create Post</p>
                        </div>
                        <hr className="mt-2" />

                        {/* Form section ============================================== */}
                        <form className="createPostFormContainer w-[100%]">

                            {/* Select Account Field */}
                            <div className="selectAccountField mt-[0.75rem] w-[100%]">
                                <label htmlFor="selectAccount">Select Social</label>

                                {/* Field  */}
                                <div className="fieldContainer w-[100%] rounded-[.3rem] px-[.5rem] py-[0.3rem] border border-[#e6e6e6] mt-[0.5rem] flex justify-between">

                                    {/* Social Icons */}
                                    <div className="socialIcons h-[100%] flex gap-2 md:gap-[1rem]">
                                        {
                                            socialButton?.map((data) => {
                                                return <Image src={data.img} width={25} height={25} alt={`${data.social}_logo`} className={`w-[1.5rem] h-[1.5rem] ${!connectedAccounts.includes(data.social) && 'grayscale'}`} />
                                            })
                                        }

                                        {/* <Image src={`/newUi/images/createPost/facebook.svg`} width={25} height={25} alt="linkedin_logo" className="w-[1.5rem] h-[1.5rem] grayscale" />
                                    <Image src={`/newUi/images/createPost/pinterest.svg`} width={25} height={25} alt="linkedin_logo" className="w-[1.5rem] h-[1.5rem] grayscale" /> */}
                                    </div>

                                    {/* select field */}
                                    <div className="selectField relative w-[50%]">
                                        {/* Select option */}
                                        {(clientData) && <select name="selectAccount" id="selectAccount" className="appearance-none w-full outline-none text-transparent bg-transparent cursor-pointer" defaultValue={'Select Account'} onChange={handleOption}>
                                            <option value={'Select Account'} disabled selected className="text-[#000000]">Select Account</option>
                                            {clientData?.platforms?.map((account, index) => {
                                                return <option key={index} value={JSON.stringify(account)} className="text-[#000000]">
                                                    {account?.userName}
                                                </option>
                                            })}
                                        </select>}

                                        {/* Text */}
                                        <div className="absolute md:right-[12%] lg:right-[7%] right-[15%] top-[50%] -translate-y-1/2 pointer-events-none text-black">
                                            Select Account
                                        </div>

                                        {/* Custom arrow */}
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                                            <TiArrowSortedDown />
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Selected Accounts */}
                            <div className={`selectedAccounts w-[100%] ${selectedAccount.length > 0 && 'mt-[0.87rem]'}  flex flex-wrap gap-[0.43rem]`}>

                                {/* item */}
                                {selectedAccount.map((item, index) => {
                                    return <div key={index} className="accountName bg-[#F4F4F5] px-[1rem] py-[0.46rem] rounded-[2rem] flex items-center gap-[.5rem] select-none">
                                        <FaUser className="text-[.7rem] text-[#000000]" />
                                        <p className="accountName  text-[#000000]">{item.userName}</p>
                                        <MdCancel className="text-[#000000] cursor-pointer" onClick={() => deleteselectedAccount(item)} />
                                    </div>
                                })}


                            </div>

                            {errorAlert.status && <div className="w-[100%]">

                                <p className={`${errorAlert?.severity === "warn" && "text-[red]"} `}>{errorAlert.message}</p>

                            </div>}

                            {/* Heading section */}
                            <div className="heading mt-[1.5rem]">
                                <label htmlFor="selectAccount ">Post Description</label>
                            </div>

                            <div className="textEditor relative w-[100%] h-[16.5rem] mt-[.6rem] border border-[#e6e6e6] rounded-[0.62rem]  flex flex-col justify-between py-[.5rem] px-[.5rem] ">
                                <TextEditor setPostCaption={setPostCaption} postCaption={postCaption} openStorage={openStorage} setOpenStorage={setOpenStorage} handleFileChange={handleFileChange} handleVideoFileChange={handleVideoFileChange} cancelData={cancelData} />
                            </div>

                        </form>

                        {/* Platform Instructions section ============================= */}
                        <div className="heading mt-[1.5rem]">
                            <label htmlFor="selectAccount ">Platform Instructions</label>
                        </div>

                        <div className="platformInstructions  h-[16.5rem] mt-[.6rem] border border-[#e6e6e6] rounded-[0.62rem] no-scrollbar flex py-[.5rem] px-[.5rem] ">

                            <div className="socialMediaAccounts h-[2.3rem] p-[0.25rem]  w-full md:w-auto rounded-[.5rem] md:bg-[#F3F3F4]">
                                    {/* tab to desktop view-------- */}
                                <ul className="w-[100%] h-[100%] md:block hidden md:flex gap-[0.18rem] select-none">
                                    {
                                        socialMedia.map((data, index) => {
                                            return <li key={index} className={`activeTab px-[1rem] py-[.6rem] rounded-[.5rem] ${activeInstruction === data && 'bg-[#ffffff]'} text-[.93rem] flex justify-center items-center cursor-pointer`} onClick={() => setActiveInstruction(data)}>{data}</li>
                                        })
                                    }

                                </ul>
                                {/* mobile view------- */}
                                <select
                                    className="block md:hidden w-full px-4 py-2 border border-gray-300 rounded-md text-[.93rem]"
                                    value={activeInstruction}
                                    onChange={(e) => setActiveInstruction(e.target.value)}
                                >
                                    {socialMedia.map((data, index) => (
                                        <option key={index} value={data}>
                                            {data}
                                        </option>
                                    ))}
                                </select>

                            </div>

                        </div>

                        {/* Submit button */}
                        <div className="actionButton   sticky bottom-[0.0rem] w-[100%] bg-[#ffffff] h-[2.5rem] py-[.31rem] px-[.62rem] gap-2 flex justify-between">

                            {/* Left Container */}
                            <div className='leftContainer'>
                                <button className="md:outlineButton blackColor px-2 py-[3px] md:py-[2px] rounded-md text-[14px] md:text-base " onClick={cancelAll}>Cancel</button>
                            </div>

                            {/* Right Container */}
                            <div className='rightContainer flex gap-2 md:gap-[1rem]'>
                                <button className="md:outlineButton grayColor  px-2 rounded-md text-[14px] leading-[1] md:text-base ">Schedule for Later</button>
                                <button className="md:solidButton bg-[#2597F0]  px-2 rounded-md text-[14px] leading-[1] text-[#fff] md:text-base" onClick={HandleSubmit}>Publish Now</button>
                            </div>

                        </div>
                    </div>

                    {/* right section */}
                    <div className="rightContainer  md:block hidden w-[33.54%] py-[1.5rem] h-[100%] bg-[#ffffff] md:flex flex-col items-center">

                        {/* heading */}
                        <div className="heading w-[94%] "><p className="text-[1.12rem]  text-left font-extrabold mb-[1.18rem]">Previewing on</p></div>

                        {/* options */}
                        <div className="options w-[94%] h-[2.6rem] rounded-[.3rem] bg-[#ffffff] px-[0.6rem]  py-[0.56rem] border border-[#000000]/10 flex items-center gap-[.8rem] mb-[0.62rem]">
                            {
                                socialButton.map((data, index) => {
                                    return <Image key={index} onClick={() => setActiveSocialButton(data.id)} src={data.img} width={30} height={30} alt="instagram" className={` ${data.id === activeSocialButton ? "w-[1.8rem] h-[1.8rem]" : "w-[1.5rem] h-[1.5rem] "} object-fill cursor-pointer ${!selectedSocial.includes(data.social) && "grayscale"}`} />
                                })
                            }
                        </div>

                        {/* Post Instagram */}
                        <PostPreview features={{ activeSocialButton, postCaption, setShowText, showText, postImages, postVideos, fileType, selectedSocial }} />




                    </div>


                </div>

            </section >
        </>
    )
}

export default CreatePost