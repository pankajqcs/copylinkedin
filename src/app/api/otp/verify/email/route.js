import { NextResponse } from "next/server";
import { OTP_Store2 } from "../../route";
import User from "@/models/user.schema";
import { generateToken } from "@/utils/tokenGenerator";
import { serialize } from "cookie";
import connectDB from "@/libs/mongodb";

export const POST = async(req)=>{
    try {
        await connectDB();
        
        const data = await req.json();
        const {OTP,email} = data;
        console.log("DATA PASS",data);

        
        const otpData = OTP_Store2.get(email);

        console.log("OTP DATA HERE",otpData);

        if (!otpData) {
            return Response.json({ message: "Invalid User", status: 400, success: false }, { status: 400 });
        }
        console.log("otp  Data",otpData.expiresAt);

        if(!otpData){
            return Response.json({message:"Invalid User",status:400,success:false},{status:400});
        }
        console.log("otp data 2");

        if(Date.now() > otpData.expiresAt){
            OTP_Store2.delete(email);
            return Response.json({message:"OTP Expires!",status:401,success:false},{status:401});
        }
        console.log("otp expiry Pass");

        if(otpData.OTP != OTP){
            return Response.json({message:"Invalid OTP!",status:400,success:false},{status:400});
        }

        console.log("otp Pass")

        OTP_Store2.delete(email);

        // Jwt Create

        const userExist = await User.findOne({email});
        const userId = userExist._id

        const token = await generateToken({ userId });
    
        if (!token) {
            return NextResponse.json(
            { message: "Server Not Able To Generate Token" },
            { status: 500 }
            );
        }
    
        
    
        const cookie = serialize("access_token", token, {
            httpOnly: true,
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24,
        });
    
        const UserIdCookie = serialize("user_id", userId, {
            httpOnly: true,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });
    
        // sending response
        const { password, ...userData } = userExist._doc;
    
        const response = NextResponse.json(
            { message: "User Logined In Successfully", data: userData },
            { status: 200 }
        );
    
        response.headers.set("Set-Cookie", [cookie, UserIdCookie]);
    
        return response;

    } catch (error) {
        console.log("Unable to generate otp !",error);
        return Response.json({message:"Server Error ! Unable to generate otp! ",status:500,success:true,error:error},{status:500});
    }
}

