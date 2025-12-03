import { Request, Response } from "express";

import { authService } from "./auth.service";

const loginUser=async(req:Request,res:Response)=>{
    const{email,password}=req.body;
    try {
        const result=await authService.loginUser(email,password);
        res.status(200).json({
            success:true,
            message:"login successful",
            data:result
        })
    } catch (error) {
        res.status(404).json({
            success:false,
            message:"login denied"
        })
    }
}
export const authController={
    loginUser
}