import ConnectDB from "@/libs/mongodb";
import User from "@/models/user.schema";
import { getCookie } from "@/utils/getCookie";
import { verifyToken } from "@/utils/tokenGenerator";
import { NextResponse } from "next/server";

export const PATCH = async (req) => {
    try {
    await ConnectDB();
    const data = await req.json();
    const { sessionTimeOut } = data;

    const jwt_data = await getCookie("access_token");
    const token = await verifyToken(jwt_data.value);
    const userId = token?.userId;

    const user = await User.findByIdAndUpdate(userId,{sessionTimeOut},{new:true});

    

    return NextResponse.json(
        { message: "User successfully updated with new platform", data:user },
        { status: 200 }
    );
    } catch (error) {
        console.error("User edit error:", error);
        return NextResponse.json(
        { message: "User update failed", error: error.message },
        { status: 500 }
        );
    }
};