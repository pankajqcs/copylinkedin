import connectDB from "@/libs/mongodb";
import User from "@/models/user.schema";
import { getCookie } from "@/utils/getCookie";
import { verifyToken } from "@/utils/tokenGenerator";
import jwt from "jsonwebtoken";
import { sendMail } from "../subscription/webhook/route";

import nodemailer from "nodemailer";

export const PATCH = async (req) => {
  try {
    await connectDB();

    // getting data
    const data = await req.json();
    const { recoveryEmail } = data;
    console.log("User Data Pass : ", data);

    const jwt_data = await getCookie("access_token");
    const token = await verifyToken(jwt_data.value);
    const userId = token?.userId;

    const userData = await User.findByIdAndUpdate(
      userId,
      { recoveryEmail: data },
      { new: true }
    );
    console.log("User Updated : ", userData);

    const { password, ...user_data } = userData._doc;
    console.log("User Data without Password:", user_data);

    return Response.json(
      {
        message: "User Data Updated Successfully",
        data: user_data,
        success: true,
        status: 200,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Unable to update User Data (Backend) : ", error);
    return Response.json(
      {
        message: "Server Error Unable to update user data",
        success: false,
        status: 500,
      },
      { status: 500 }
    );
  }
};


export const PUT = async (req) => {
  try {
    await connectDB();

    // getting data
    const data = await req.json();
    const { queryToken } = data;
    console.log("User Data Pass: ", data);

    const token_Data = jwt.verify(queryToken,process.env.ACCESS_TOKEN_SECRET);

    console.log("JWT TOKEN DATA: ",token_Data);
    const {id,email} = token_Data;


    const userData = await User.findById(id);

    if(userData.recoveryEmail.email !== email){
        return Response.json({message: "Unable to verify!",data: user_data,success: true,status: 400,},{ status: 400 });
    }

    const updatedUserdata = await User.findByIdAndUpdate(userData._id,{recoveryEmail:{email,verified:true}},{new:true});


    console.log("User Updated : ", updatedUserdata);

    const { password, ...user_data } = updatedUserdata._doc;
    console.log("User Data without Password:", updatedUserdata);

    return Response.json(
      {
        message: "User Data Updated Successfully",
        data: updatedUserdata,
        success: true,
        status: 200,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Unable to update User Data (Backend) : ", error);
    return Response.json(
      {
        message: "Server Error Unable to update user data",
        success: false,
        status: 500,
      },
      { status: 500 }
    );
  }
};

export const POST = async (req) => {
  try {
    await connectDB();

    // getting data
    const data = await req.json();
    console.log("User Data Pass : ", data);
    const { _id, email } = data;

    const TOKEN = jwt.sign(
      { id: _id, email },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1h" }
    );

    const VERIFICATION_URL = `${process.env.URL}/verifyemail?token=${TOKEN}`;
    console.log("TOKEN :", VERIFICATION_URL);

    const htmlTemplate = `<div style="background-color: #0f172a; padding: 50px 0; font-family: 'Segoe UI', 'Inter', sans-serif;">
        <div style="max-width: 600px; margin: auto; background-color: #1e293b; border-radius: 12px; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2); overflow: hidden;">

        <!-- Header -->
        <div style="background: linear-gradient(90deg, #3b82f6, #6366f1); padding: 30px; text-align: center;">
            <h2 style="color: #fff; margin: 0; font-size: 22px;">Verify Your Email Address</h2>
            <p style="color: #e2e8f0; margin-top: 8px; font-size: 14px;">You're almost there! Click the button below to verify your account.</p>
        </div>

        <!-- Verification Button Section -->
        <div style="padding: 40px 30px; text-align: center;">
            <a href="${VERIFICATION_URL}" style="display: inline-block; background-color: #3b82f6; color: #ffffff; padding: 14px 28px; font-size: 16px; font-weight: 600; border-radius: 8px; text-decoration: none; margin: 16px 0;">
            Verify My Email
            </a>
            <p style="font-size: 14px; color: #94a3b8; margin-top: 24px;">
            This verification link will expire in <strong>1 hour</strong>.
            </p>
        </div>

        <!-- Footer -->
        <div style="padding: 0 30px 30px 30px; text-align: center; border-top: 1px solid #334155;">
            <p style="font-size: 13px; color: #64748b; margin: 20px 0 8px;">If you didn’t request this, no action is required.</p>
            <p style="font-size: 13px; color: #64748b; margin: 0;">QuantumCrafters Studio</p>
        </div>
        </div>

        <div style="text-align: center; font-size: 12px; color: #94a3b8; margin-top: 24px;">
        Need help? <a href="mailto:support@quantumcrafters.com" style="color: #60a5fa; text-decoration: underline;">Contact Support</a>
        </div>
    </div>`;

    const subject = `Verify Your QuantumCrafters Account - Link Expires in 1 Hour`

    // Mail System
    const mail = await sendEmail(email, process.env.EMAIL_USER, subject, htmlTemplate);

    if(!mail){
        return Response.json({ message: "Unable to verify, try again later", success: false, status: 500 },{ status: 500 });
    }

    return Response.json({ message: "User Data Updated Successfully", success: true, status: 200 },{ status: 200 });
    } catch (error) {
        console.log("Unable to update User Data (Backend) : ", error);
        return Response.json({message: "Server Error Unable to update user data",success: false,status: 500,},{ status: 500 });
    }
};

export const sendEmail = async (toMail, fromMail, subject, htmlTemplate) => {
    try {
        const transporter = nodemailer.createTransport({
            host: "smtpout.secureserver.net",
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const mail = await transporter.sendMail({
            from: fromMail,
            to: toMail,
            subject: subject,
            html: htmlTemplate,
        });

        console.log("Mail send response: ",mail);
        return true;

    } catch (error) {
        console.log("Unable to send Mail :", error);
        return false;
    }
};
