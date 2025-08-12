"use client"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { sideBarData } from "@/data/sideBar.data"
import { useContext, useEffect, useState } from "react";
import { FaChevronLeft } from "react-icons/fa6";
import { IoLogOut } from "react-icons/io5";
import { logOut } from "@/utils/logout";
import { FaUsers } from "react-icons/fa";
import { userContext } from "@/Context/user.context"
import { uiContext } from "@/Context/ui.context"
import { SlArrowLeft } from "react-icons/sl";


const SideBar = () => {
  const { openMenu, setOpenMenu, activeUrl, setActiveUrl, showSettingsMenu, setShowSettingsMenu } = useContext(uiContext);

  // for mobile and tabview--------------
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    // Check screen size on mount and resize
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    // Set initial value
    handleResize();
    // Add event listener
    window.addEventListener('resize', handleResize);
    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  //-------------------
  const router = useRouter();

  useEffect(() => {

    const storageVal = localStorage.getItem('openMenu');
    console.log("Storage val from context:", storageVal);

    if (storageVal != null) {
      if (storageVal === 'true') {
        setOpenMenu(true);
      } else {
        setOpenMenu(false);
      }
    } else {
      localStorage.setItem('openMenu', true);
    }
  }, []);


  // Change Tab
  const changeTab = (tabName) => {
    if (tabName === 'settings') {
      setShowSettingsMenu(true);
      return;
    }
    setShowSettingsMenu(false);
    setActiveUrl(tabName);
    switch (tabName) {
      case 'home':
        router.push('/dashboard')
        break;
      case 'createPost':
        router.push('/dashboard/create-post');
        break;
      case 'calendar':
        router.push('/dashboard/schedule-post');
        break;
      case 'analytics':
        router.push('/dashboard/analytics');
        break;
      case 'inboxAndListing':
        router.push('/dashboard/inbox');
        break;
      case 'influencerSpace':
        router.push('/dashboard/influencer-space');
        break;
      case 'automationRules':
        router.push('/dashboard/automation-rules');
        break;
      case 'home':
        router.push('/dashboard');
        break;
      case 'account-setting':
        router.push('/dashboard/settings/account-setting');
        setShowSettingsMenu(true);
        break;
      case 'security':
        router.push('/dashboard/settings/security');
        setShowSettingsMenu(true);
        break;
      case 'user-roles':
        router.push('/dashboard/settings/user-roles');
        setShowSettingsMenu(true);
        break;
      case 'channel':
        router.push('/dashboard/settings/channel');
        setShowSettingsMenu(true);
        break;
      case 'billing':
        router.push('/dashboard/settings/billing');
        setShowSettingsMenu(true);
        break;
      case 'notification':
        router.push('/dashboard/settings/notification');
        setShowSettingsMenu(true);
        break;
      case 'help&support':
        router.push('/dashboard/settings/help&support');
        setShowSettingsMenu(true);
        break;
      // case 'settings':
      //   setShowSettingsMenu(true);
      //   break;
      default:
        router.push('/dashboard');
        break;

    }
  }



  return <>

    <nav className={`sidebar transition-all ease-linear duration-300   ${openMenu ? 'w-[100%]' : 'w-[100%]'} h-[100vh] bg-[#fff] overflow-hidden select-none`}>
      {/* Big Sidebar */}

      {openMenu && !showSettingsMenu &&
        <ul className={`w-[100%] h-[100%]  py-[1.5rem] flex flex-col gap-[.5rem] ${isMobile ? 'pr-[0rem]' : 'pl-[0.93rem'}`}>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'home' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('home')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'home' ? <Image src={'/newUi/images/sidebarImages/white/homeWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/homeBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Home</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'createPost' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('createPost')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'createPost' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="createPost_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="createPost_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Create Post</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'calendar' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('calendar')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'calendar' ? <Image src={'/newUi/images/sidebarImages/white/calendarWhite.svg'} width={20} height={20} alt="calendar_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/calendarBlack.svg'} width={20} height={20} alt="calender_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Calender</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'contentLibrary' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('contentLibrary')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'contentLibrary' ? <Image src={'/newUi/images/sidebarImages/white/contentLibraryWhite.svg'} width={20} height={20} alt="contentLibrary_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/contentLibraryBlack.svg'} width={20} height={20} alt="contentLibrary_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Content Library</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'analytics' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('analytics')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'analytics' ? <Image src={'/newUi/images/sidebarImages/white/analyticsWhite.svg'} width={20} height={20} alt="analytics_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/analyticsBlack.svg'} width={20} height={20} alt="analytics_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Analytics</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'inboxAndListing' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('inboxAndListing')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'inboxAndListing' ? <Image src={'/newUi/images/sidebarImages/white/inboxWhite.svg'} width={20} height={20} alt="Inbox_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/inboxBlack.svg'} width={20} height={20} alt="inbox_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Inbox & Listening</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'reportsAndExports' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('reportsAndExports')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'reportsAndExports' ? <Image src={'/newUi/images/sidebarImages/white/settingsWhite.svg'} width={20} height={20} alt="Inbox_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/settingsBlack.svg'} width={20} height={20} alt="inbox_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Reports & Exports</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'influencerSpace' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('influencerSpace')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'influencerSpace' ? <Image src={'/newUi/images/sidebarImages/white/settingsWhite.svg'} width={20} height={20} alt="Inbox_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/settingsBlack.svg'} width={20} height={20} alt="inbox_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span> Influencer Space</span>
          </li>

          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'automationRules' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('automationRules')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'automationRules' ? <Image src={'/newUi/images/sidebarImages/white/automationRulesWhite.svg'} width={20} height={20} alt="Inbox_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/automationRulesBlack.svg'} width={20} height={20} alt="inbox_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span> Automation Rules</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'settings' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('settings')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'settings' ? <Image src={'/newUi/images/sidebarImages/white/settingsWhite.svg'} width={20} height={20} alt="Inbox_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/settingsBlack.svg'} width={20} height={20} alt="inbox_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Settings</span>
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'support' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('support')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'support' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="Inbox_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="inbox_icon" className="w-[100%] h-[100%]" />}
            </div>
            <span>Support</span>
          </li>
        </ul>}

      {/* settings tab */}
      {openMenu && showSettingsMenu && (
        <ul className={`w-[100%] h-[100%]  py-[1.5rem] flex flex-col gap-[.5rem] ${isMobile ? 'pr-[0rem]' : 'pl-[0.93rem'}`}>
          <li className={`transition-all duration-500  w-[100%] flex justify-center items-center gap-4 my-5 text-[20px]`} onClick={() => setShowSettingsMenu(false)}>
            <span><SlArrowLeft /></span> Settings</li>

          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'account-setting' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
            onClick={() => changeTab('account-setting')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'account-setting' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'}
                width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> :
                <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'}
                  width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            Account Settings
          </li>

          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'security' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
               onClick={() => changeTab('security')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'security' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            Security</li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'user-roles' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
           onClick={() => changeTab('user-roles')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'user-roles' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            User & Roles</li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'channel' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
           onClick={() => changeTab('channel')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'channel' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            Channel
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'billing' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
           onClick={() => changeTab('billing')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'billing' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            Billing
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'notification' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
          onClick={() => changeTab('notification')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'notification' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            Notification
          </li>
          <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'help&support' ?
            `bg-[#2597f0] ${isMobile ? 'active-mobile rounded-e-[3rem] ' :
              'active rounded-s-[3rem] '} text-[#fff]` : 'text-[#64748B] bg-[#ffffff]'}
              h-[2.76rem] py-[0.75rem] pl-[1.8rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem] `}
           onClick={() => changeTab('help&support')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'help&support' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            Help & Support
          </li>
          {/* <li className={`transition-all duration-500  w-[100%] ${activeUrl === 'signout' ? 'text-[#ffffff] bg-[#2597f0] active' : 'text-[#64748B] bg-[#ffffff]'} h-[2.76rem] py-[0.75rem] pl-[1.8rem] rounded-s-[3rem] text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem]`} onClick={() => changeTab('signout')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'signout' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>
            Sign Out
          </li> */}

        </ul>
      )}

      {/* small settings sidebar */}
      {!openMenu && showSettingsMenu ? (<ul className="w-[100%] h-[100%] px-[1.62rem] py-[1.5rem] flex flex-col gap-[.5rem]">
        <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'account-setting' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('account-setting')}>
          <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
            {activeUrl === 'account-setting' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
          </div>

        </li>
        <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'security' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('security')}>
          <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
            {activeUrl === 'security' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
          </div>

        </li>
        <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'user-roles' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('user-roles')}>
          <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
            {activeUrl === 'user-roles' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
          </div>

        </li>
        <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'channel' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('channel')}>
          <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
            {activeUrl === 'channel' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
          </div>

        </li>
        <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'billing' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('billing')}>
          <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
            {activeUrl === 'billing' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
          </div>

        </li>
        <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'notification' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('notification')}>
          <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
            {activeUrl === 'notification' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
          </div>

        </li>
        <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'help&support' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('help&support')}>
          <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
            {activeUrl === 'help&support' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
          </div>

        </li>

      </ul>
      ) :
        !openMenu && (<ul className="w-[100%] h-[100%] px-[1.62rem] py-[1.5rem] flex flex-col gap-[.5rem]">

          {/* <li className={`transition-all duration-500 w-[100%] ${activeUrl === 'home' ? 'bg-[#2597f0] active  text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'} h-[2.76rem] py-[0.75rem] pl-[1.8rem] rounded-s-[3rem]  text-[0.87rem] cursor-pointer flex items-center gap-[0.75rem]`} onClick={()=>changeTab('home')}>
          <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
            {activeUrl === 'home' ? <Image src={'/newUi/images/sidebarImages/white/homeWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]"/> :<Image src={'/newUi/images/sidebarImages/black/homeBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]"/>}
          </div>
          Home
        </li> */}

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'home' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('home')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'home' ? <Image src={'/newUi/images/sidebarImages/white/homeWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/homeBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'createPost' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('createPost')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'createPost' ? <Image src={'/newUi/images/sidebarImages/white/createPostWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/createPostBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'calendar' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('calendar')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'calendar' ? <Image src={'/newUi/images/sidebarImages/white/calendarWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/calendarBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'contentLibrary' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('contentLibrary')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'contentLibrary' ? <Image src={'/newUi/images/sidebarImages/white/contentLibraryWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/contentLibraryBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'analytics' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('analytics')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'analytics' ? <Image src={'/newUi/images/sidebarImages/white/analyticsWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/analyticsBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'inboxAndListing' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('inboxAndListing')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'inboxAndListing' ? <Image src={'/newUi/images/sidebarImages/white/inboxWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/inboxBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'reportsAndExports' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('reportsAndExports')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'reportsAndExports' ? <Image src={'/newUi/images/sidebarImages/white/settingsWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/settingsBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'influencerSpace' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('influencerSpace')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'influencerSpace' ? <Image src={'/newUi/images/sidebarImages/white/settingsWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/settingsBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'automationRules' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('automationRules')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'automationRules' ? <Image src={'/newUi/images/sidebarImages/white/automationRulesWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/automationRulesBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'settings' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('settings')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'settings' ? <Image src={'/newUi/images/sidebarImages/white/settingsWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/settingsBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

          <li className={`transition-all duration-500 w-[2.5rem] h-[2.76rem] flex justify-center items-center ${activeUrl === 'support' ? 'bg-[#2597f0]   text-[#fff]' : 'text-[#64748B] bg-[#ffffff]'}  cursor-pointer gap-[0.75rem] rounded-[.5rem] py-[0.75rem]`} onClick={() => changeTab('support')}>
            <div className="iconContainer w-[1.25rem] h-[1.25rem] flex justify-center items-center">
              {activeUrl === 'support' ? <Image src={'/newUi/images/sidebarImages/white/supportWhite.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" /> : <Image src={'/newUi/images/sidebarImages/black/supportBlack.svg'} width={20} height={20} alt="home_icon" className="w-[100%] h-[100%]" />}
            </div>

          </li>

        </ul>
        )}


    </nav>

  </>
};

export default SideBar;
