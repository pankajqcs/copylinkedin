"use client";
import Image from "next/image";
import { useState, useContext } from "react";
import { IoEyeSharp, IoEyeOff } from "react-icons/io5";
import Link from "next/link";
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide, } from "swiper/react";
import mainLogo from "../../../public/images/mainLogo.png";
import insta from "../../../public/images/loginImages/insta.png";
import facebook from "../../../public/images/loginImages/facebook.png";
import linkdin from "../../../public/images/loginImages/linkdin.png";
import pinterest from "../../../public/images/loginImages/pinterest.png";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { userContext } from "@/Context/user.context";
import logo from '../../../public/images/loginImages/logo.png'
import { Dropdown } from 'primereact/dropdown';
import { ChevronDownIcon } from 'primereact/icons/chevrondown';
import { ChevronRightIcon } from 'primereact/icons/chevronright';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { countryData } from "@/data/country.data";
const RegisterForm = () => {
  const { registerAPI } = useContext(userContext);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    acceptedTerms: false,
    noPromos: false,
  });
  const [selectedCity, setSelectedCity] = useState(null);
  const submitHandler = (e) => {
    e.preventDefault();
    if (form.password === form.confirm) {
      console.log("Form Data", form);
      form.country = selectedCity;
      registerAPI(form);
    } else {
      alert("Password and Confirm Password are not same");
    }
    console.log(form)
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirm: "",
      acceptedTerms: false,
      noPromos: false,
    });
  };
  const formHandler = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // const sliderParagraph = [
  //   { para: "Switching between social platforms is easier with ElevatrX than switching streaming shows on Netflix!", image: "/images/signUp1.svg" },
  //   { para: "Our analytics are so clear, even your grandparents would finally understand what you do for a living!", image: "/images/signUp2.svg" },
  //   { para: "ElevatrX was built after we spent one too many nights manually scheduling posts—because even marketers deserve weekends!", image: "/images/signUp3.svg" },
  //   { para: "Our security protocols are tighter than your favorite jeans after the holidays—keeping your data snug and safe!", image: "/images/signUp4.svg" },
  //   { para: "Early adopters don't just get special perks—they also earn eternal bragging rights at networking events!", image: "/images/signUp5.svg" },
  //   { para: "Our AI is smart because our engineers never settle for 'good enough'—except maybe when choosing pizza toppings.", image: "/images/signUp6.svg" },
  //   { para: "Media buzz for ElevatrX is louder than your notifications during a viral post—stay tuned!", image: "/images/signUp7.svg" },
  // ];
  return (
    <div className="registerForm w-full h-screen flex text-black bg-white overflow-y-hidden">
      <div className="leftContainer  hidden xl:flex  flex-col 
                bg-[rgba(37,151,240,0.51)] w-1/2 h-full relative">
        <ul className="text-[45px] text-white px-8 leading-[1.10]   mt-[100]" style={{ letterSpacing: "0.04em" }}>
          <li>Posting on multiple</li>
          <li>platforms?</li>
          <li className="text-[#2595ED] text-[55px] font-extrabold">ElevatrX</li>
          <li>handles it for you.</li>
        </ul>
        <div className="w-[390px] h-[227px] bg-[#2597F0] mt-[50px] rounded-e-full flex justify-center items-center">
          <Image
            src="/images/loginImages/Elevatrx-Loginlogo.png"
            width={163.91}
            height={183.08}
            alt="Elevatrx"
          />
        </div>
      </div>
      {/* Right container */}
      <div className="rightContainer absolute overflow-y-hidden right-0 w-[100%] xl:w-[65%] rounded-s-[50px]
       h-[100%]  p-2 md:p-6 lg:p-10 from-purple-300 flex flex-col justify-center items-center bg-white  ">
        <div className="block xl:hidden absolute top-0 left-10">
          <Image src={mainLogo} height={200} width={200} alt="" />
        </div>
        
        {/*---------------- Form ----------*/}
        <form onSubmit={submitHandler} className="formContainer w-[70%] p-0 md:p-[1rem] lg:p-[2rem] flex justify-center items-start  flex-col gap-[1rem]">
          <p className="heading text-[1.8rem] font-bold text-center">Create Account</p>
          {/* <p className="text-purple-500">Enter details to create your account</p> */}
          {/*---------- Name Fields------------ */}
          {/* <label htmlFor="password">Your Name</label> */}
          <div className="w-full h-[4rem] border-b border-gray-300 flex items-center gap-[3rem]">
            <input
              className="w-full h-14 rounded-lg  focus:outline-none"
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={formHandler}
              placeholder="First name"
              required
            />
            {/* <input
                className="w-full h-14  border rounded-lg bg-white/40 placeholder-gray-500"
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={formHandler}
                placeholder="Last name"
                required
              /> */}
          </div>
          {/* ----------Email Field------------- */}
          {/* <label htmlFor="email"  className={`absolute left-2 top-4 text-gray-400 text-sm transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-placeholder-shown:text-gray-400
          peer-focus:top-1
          peer-focus:text-sm
          peer-focus:text-[#2597F0]
        `}>Email</label> */}
          <div className="w-full h-[4rem] border-b border-gray-300 flex items-center gap-[3rem]">
            <input
              id="email"
              placeholder="Email"
              value={form.email}
              onChange={formHandler}
              type="email"
              name="email"
              className="w-full h-14 focus:outline-none" required />
          </div>
          {/* ------------Phone Field--------------- */}
          {/* <label htmlFor="phone">Phone</label>
          
          <input id="phone" placeholder="Enter Your Phone Number" value={form.phone} onChange={formHandler} type="text" name="phone" className="w-full h-14  border rounded-lg bg-white/40  focus:outline-none" required />
          <label htmlFor="phone">Country</label>
          <Dropdown value={selectedCity} onChange={(e) => setSelectedCity(e.value)} options={countryData} optionLabel="name" editable placeholder="Select a City" className="w-full md:w-14rem  h-14 bg-white/40" /> */}
          {/* --------------Password Field-------------------- */}
          {/* <label htmlFor="password">Password</label> */}
          <div className="w-full h-[4rem] border-b border-gray-300 flex items-center gap-[3rem]">
            <input
              id="password"
              placeholder="Password"
              value={form.password}
              onChange={formHandler}
              type={showPassword ? "text" : "password"}
              name="password"
              className="w-full h-full border-none bg-transparent focus:outline-none" required />
            {showPassword ? (
              <IoEyeOff className="text-2xl text-gray-400 cursor-pointer" onClick={() => setShowPassword(false)} />
            ) : (
              <IoEyeSharp className="text-2xl text-gray-400 cursor-pointer" onClick={() => setShowPassword(true)} />
            )}
          </div>
          {/* -------------Confirm Password Field ---------------------------*/}
          {/* <label htmlFor="password">password</label> */}
          <div className="w-full h-[4rem] border-b border-gray-300 flex items-center gap-[3rem]">
            <input
              id="password"
              placeholder="Confirm Password"
              value={form.confirm}
              onChange={formHandler}
              type={showPassword ? "text" : "password"}
              name="confirm"
              className="w-full h-full border-none bg-transparent focus:outline-none" required />
            {showPassword ? (
              <IoEyeOff className="text-2xl text-white cursor-pointer" onClick={() => setShowPassword(false)} />
            ) : (
              <IoEyeSharp className="text-2xl text-white cursor-pointer" onClick={() => setShowPassword(true)} />
            )}
          </div>
          {/* --------Note--------- */}
          <div className="text-[11px] text-gray-600 space-y-3">
            <p>
              <span className="font-semibold">Note:</span> ElevatrX uses your data for services and updates (with consent). Manage your rights anytime at{' '}
              <a href="mailto:info@qcastudio.com" className="text-[#2597F0] underline">
                info@qcastudio.com
              </a>{' '}
              or{' '}
              <a href="tel:+919771980778" className="text-[#2597F0] underline">
                +91-771-980-7778
              </a>
              .
            </p>
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                checked={form.acceptedTerms}
                onChange={(e) =>
                  setForm({ ...form, acceptedTerms: e.target.checked })
                }
                className="mt-1"
              />
              <label htmlFor="terms">
                I have read and accept the{' '}
                <span className="text-[#2597F0] underline"><Link href="https://www.qcsstudio.com/privacy-policy">Legal Terms</Link>  </span> of ElevatrX.
              </label>
            </div>
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="promos"
                checked={form.noPromos}
                onChange={(e) =>
                  setForm({ ...form, noPromos: e.target.checked })
                }
                className="mt-1"
              />
              <label htmlFor="promos">
                I do not wish to receive news or promotional communications from ElevatrX.
              </label>
            </div>
          </div>
          {/* -----------Submit button------------- */}
          <button
            className="w-full py-4  rounded bg-[#2597F0] text-white flex justify-center items-center mt-[.5rem]"
          >
            Create Account
          </button>
           <div className="inputContainer w-full gap-2 justify-center flex items-center ">
          <p className="forgetPassword">Already have an account?</p>
          <Link href="/login">
            <p className="signUpLink text-[#2597F0] cursor-pointer">Sign In Here</p>
          </Link>
        </div>
        </form>
      </div >
    </div >
  );
};
export default RegisterForm;