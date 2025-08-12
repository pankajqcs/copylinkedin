'use client'
import React, { useContext, useEffect, useState } from 'react'
import { IoMdMenu } from "react-icons/io";
import Image from 'next/image'
import { IoIosSearch } from "react-icons/io";
import { FaQuestionCircle, FaBell } from "react-icons/fa";
import { motion, AnimatePresence } from 'framer-motion';
import userImage from '../../public/images/dashboardImages/userImage.png'
import mainLogo from '../../public/images/mainLogo.png'
import { userContext } from '@/Context/user.context';
import Link from 'next/link';
import { uiContext } from '@/Context/ui.context';

const Navbar = () => {


  const {openMenu, setOpenMenu, setMenu} = useContext(uiContext);
  const [openSearch,setOpenSearch] = useState(false);



  return (
    <>
    {/* Navbar */}
      <header className='w-[100vw] h-[5rem] bg-[#ffffff]'>

        {/* Navbar inner Container */}
        <div className="innerNavContainer w-[100%] h-[100%] px-[1.5rem] py-[1.37rem] flex items-center justify-between">

          {/* Logo & menu button */}
          <div className="leftNavbarContainer h-[100%] flex items-center  gap-[1.25rem]">

            <div className="menuButtonContainer">
              <IoMdMenu className='text-[1.7rem] cursor-pointer' onClick={setMenu}/>
            </div>

            <div className="logoContainer">
              <Link href={`/dashboard`}>
              <Image src={`/newUi/images/navbarImages/logo.svg`} width={194} height={40} alt={"logo_image"} className='w-[12rem] h-[2.5rem] cursor-pointer select-none'/>
              </Link>
            </div>

          </div>

          {/* search bar */}
          <div className="centerNavbarContainer w-[34.12rem] h-[2.25rem] flex items-center  gap-[1.25rem] bg-[#F5F6F7] rounded-[0.5rem] justify-center">

            
            <div className="logoContainer flex items-center">

              <Image src={`/newUi/images/navbarImages/search.svg`} width={194} height={40} alt={"search_icons"} className='w-[1.25rem] h-[1.25rem] cursor-pointer select-none'/>
              <p className="searchText ml-[0.75rem] text-[#797F8F] text-[0.87rem] select-none">Search</p>
            </div>

          </div>

          {/* Profile & notification Container */}
          <div className="rightNavbarContainer h-[100%] flex items-center gap-[1.5rem]">

            {/* notification container */}
            <div className="notificationConatiner w-[1.4rem] h-[1.4rem] relative cursor-pointer">
              <Image src={`/newUi/images/navbarImages/notification.svg`} width={20} height={20} alt={"notificatio_icon"} className='w-[100%] h-[100%] cursor-pointer select-none'/>

              <div className="indicator w-[0.65rem] h-[0.625rem] rounded-[50%] bg-[#ffffff] absolute flex justify-center items-center top-[0rem] right-[0rem] p-[.1rem] ">
                <div className="colorIcon w-[100%] h-[100%] rounded-[50%] bg-[#f57600]"></div>
              </div>
            </div>

            {/* Profile Container */}
            <div className="profileContainer w-[14.37rem] h-[2.5rem] flex justify-between">

              {/* avatar Icon */}
              <div className="avatarContainer w-[2.5rem] h-[2.5rem] rounded-[50%] overflow-hidden">
                <Image src={`/newUi/images/navbarImages/avatar.svg`} width={194} height={40} alt={"logo_image"} className='w-[100%] h-[100%] cursor-pointer rounded-[50%] select-none'/>
              </div>

              {/* Detail container */}
              <div className="detailConatiner w-[8.125rem] h-[100%] flex flex-col">

                <p className="userName text-[0.87rem]">Natashia Bunny</p>
                <p className="userEmail text-[0.75rem]">natashiabunny@gmail.com</p>

              </div>

              {/* arrow down Icon */}
              <div className="avatarContainer w-[1.25rem] h-[100%]  overflow-hidden flex justify-center items-center">
                <Image src={`/newUi/images/navbarImages/arrowDown.svg`} width={194} height={40} alt={"down_image"} className='w-[100%] h-[100%] cursor-pointer select-none'/>
              </div>

            </div>

          </div>

        </div>

      </header>
    </>
  );
};

export default Navbar;
