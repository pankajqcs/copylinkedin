"use client";
import Image from "next/image";
import { IoEyeSharp, IoEyeOff } from "react-icons/io5";
import Link from "next/link";
import { useState } from "react";
import mainLogo from "../../../public/images/mainLogo.png";
import { useContext } from "react";
import { userContext } from "@/Context/user.context";
import Spinner from "../Spinner";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();
  // States
  const { loginAPI, loginError, loginSpinner, setLoginError, showOTP, setShowOTP, verifyTwoFactorAuthOTP } = useContext(userContext);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [OTP, setOTP] = useState("");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handelSubmit = async (e) => {
    
    e.preventDefault();
        router.push("/dashboard");

    return
    setLoginError(null);
    loginAPI(formData);
  };
  const handelOTPSubmit = async (e) => {
    e.preventDefault();
    const otpRes = await verifyTwoFactorAuthOTP({ OTP });
    console.log(otpRes, "otpResffffff")
    if (otpRes?.success) {
      router.push("/dashboard"); // sirf sahi OTP pe jao
    } else {
      setLoginError(otpRes?.message || "Galat OTP, dobara try karo");
    }
  };


  return (
    <>
      {/* Main Login Container */}
      <div className=" w-[100%] h-[100vh] select-none  flex text-black bg-[#FFFFFF] ">
        {/* Left Container */}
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
        {/* Right Container */}
        <div className="rightContainer absolute right-0 w-[100%] xl:w-[65%] rounded-s-[50px] h-[100%]  p-2 md:p-6 lg:p-10 from-purple-300 flex flex-col justify-center items-center  to-blue-200  bg-white  ">
          {/* Form Container */}{" "}
          <div className="block xl:hidden absolute top-0 left-10">
            <Image src={mainLogo} height={200} width={200} alt="" />
          </div>
          <form
            method="POST"
            onSubmit={showOTP ? handelOTPSubmit : handelSubmit}
            className="formContainer w-[70%] p-0 md:p-[1rem] lg:p-[2rem] justify-center items-start  flex flex-col gap-[1rem]"
          >
            <p className="heading text-[1.9rem] font-bold text-center">
              Sign-in
            </p>

            <div className="inputContainer w-full h-[4rem] border-b border-gray-300 bg-[#FFFFFF]/30 flex items-center gap-[3rem]">
              <input
                id="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                name="email"
                className="w-[100%] h-[100%]  text-[#9D9D9D] bg-transparent focus:outline-none"
                // required
              />
            </div>
            {/* Password Field */}

            <div className="inputContainer w-full  border-b border-gray-300 h-[4rem] bg-[#FFFFFF]/30 flex items-center gap-[3rem]">
              <input
                id="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                type={showPassword ? "text" : "password"}
                name="password"
                className="w-[100%] h-[100%] text-[#9D9D9D] bg-transparent focus:outline-none "
                // required
              />
              {showPassword ? (
                <IoEyeOff
                  className="text-[2.5rem] text-gray-400 cursor-pointer  "
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <IoEyeSharp
                  className="text-[2.5rem] text-gray-400 cursor-pointer "
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>
            <div className="inputContainer w-[100%] gap-2  justify-end text-[16px]  flex items-center ">
              <Link href="#">
                <p className="ForgetpasswordLink  cursor-pointer">
                  Forget Password{" "}
                </p>
              </Link>
            </div>
            {/* OTP Field */}
            {showOTP && <>
              <label htmlFor="otp">OTP</label>
              <div className="inputContainer w-full h-[4rem] px-[1.3rem]  rounded-[.5rem] border border-white bg-[#FFFFFF]/30 flex items-center gap-[3rem]">
                <input
                  id="otp"
                  placeholder="Enter OTP"
                  value={OTP}
                  onChange={(e) => setOTP(e.target.value)}
                  type="text"
                  name="otp"
                  className="otp w-[100%] h-[100%] border-none bg-transparent focus:outline-none"
                />
              </div>
            </>}
            {/* Remind me field */}
            {/* <div className="inputContainer w-[100%] py-[1rem]  flex items-center justify-between">
              <div className="labelContainer flex items-center gap-[1rem]">
                <input
                  type="checkbox"
                  name="rememberMe"
                  className="w-[20px] h-[20px] rounded-xl focus:border-none active:border-none accent-purple-500 cursor-pointer"
                />
                <label htmlFor="checkbox">Remember Me</label>
              </div>
            </div> */}
            {/* <p className="forgetPassword text-[red] cursor-pointer">Forgot Password?</p> */}
            {/* Form submit button */}
            {showOTP ?
              <button className="inputContainer w-[100%] py-[1.3rem] px-[1.3rem]  rounded-[.5rem] bg-white 
               text-[#7967D6] flex justify-center items-center gap-[3rem] mt-[1rem]">
                Verify OTP
              </button> : <>
                <button className="inputContainer w-[100%] py-[1.3rem] px-[1.3rem]  rounded-[.5rem] bg-[#2597F0] 
                 text-white text-[16px] flex justify-center items-center gap-[3rem] mt-[1rem] select-none">
                  {
                    loginSpinner ? <Spinner />
                      : "Login"
                  }
                </button>
                <div className="inputContainer w-[100%] gap-2  justify-center text-[16px]  flex items-center ">
                  <p className="forgetPassword">Don't have account ?</p>
                  <Link href="/register">
                    <p className="signUpLink text-[#5B86E5] cursor-pointer">
                      Signup Here{" "}
                    </p>
                  </Link>
                </div>
                {loginError &&
                  <div className="text-red-500 font-bold text-sm py-1" >
                    {loginError}
                  </div>
                }
              </>
            }
          </form>
        </div>
      </div>
    </>
  );
};
export default LoginForm;














