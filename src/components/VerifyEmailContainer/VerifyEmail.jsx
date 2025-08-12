"use client"
import { userContext } from "@/Context/user.context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react";
import { FaCheck } from "react-icons/fa";

const VerifyEmail = ({ queryToken }) => {

    const { verifyRecoveryToken, verifyingMail } = useContext(userContext);
    const router = useRouter();

    useEffect(() => {
        verifyRecoveryToken({ queryToken });
    }, [queryToken]);

    useEffect(() => {
        
        if(verifyingMail){
            setTimeout(()=>{
                router.push('/dashboard');
            },5000);
        }

    }, [verifyingMail]);

    return (
        <>
            <div className="verifyEmailContainer w-[100vw] h-[100vh] flex justify-center items-center">
                {verifyingMail &&

                    <div className="innerContainer w-[40%]  px-[2.5rem] py-[2rem] flex flex-col bg-[#ffffff] rounded-[.5rem]">

                        <div className="tickContainer w-[100%] flex justify-center items-center">

                            <div className="greenContainer rounded-[50%] w-[3rem] h-[3rem] bg-[#2EB179] flex justify-center items-center">
                                <FaCheck className="text-[#ffffff] text-[2rem]" />
                            </div>
                        </div>

                        <div className="headingContainer w-[100%] mt-[1rem] ">
                            <p className="heading text-center text-[1.7rem] text-[#2EB179]">Verified Successfully</p>
                        </div>

                        <div className="messageContainer w-[100%] mt-[.5rem] ">
                            <p className="message text-center">Your recovery email has been successfully verified. You can now use it to recover your account if you ever lose access to your primary email.</p>
                        </div>

                        <div className="buttonContainer w-[100%]  flex justify-center items-center mt-[1.5rem]">
                            <Link href={"/dashboard"} className="message text-center px-[6rem] py-[.7rem] rounded-[.5rem] border border-[#2EB179] text-[#2EB179] transition-all ease-in-out duration-500 hover:bg-[#2EB179] hover:text-[#ffffff]">Home</Link>
                        </div>

                    </div>
                }

            </div>
        </>
    )
}

export default VerifyEmail