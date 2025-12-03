import { Request, Response } from "express";
import { pool } from "../../config/db";
import { userService } from "./user.service";

const createUser=async(req:Request, res:Response)=>{
  // console.log(req.body);
  // const{name,email}=req.body;
  try {
    const result= await userService.createUser(req.body)
    // console.log(result.rows[0])
    res.status(201).json({
      success:true,
      message:"inserted data successfully",
      data:result.rows[0]
    })
  } 
  catch (error:any) {
      res.status(404).json({
      success:true,
      message:error.message
    })
  }
  
}
const getUser=async(req:Request,res:Response)=>{
    try {
      const result= await userService.getUser()
        res.status(200).json({
          success:true,
          message:"found all data",
          data:result.rows
        })
    } catch (error) {
      res.status(404).json({
        success:false,
        message:error
      })
    }
}
const getSingleUser=async(req:Request,res:Response)=>{
 try {
    const id=Number(req.params.id);
    const result=await userService.getSingleUser(id)
      if(result.rows.length===0){
        res.status(404).json({
        success:false,
        message:"data not found"
      })
      }else{
        res.status(200).json({
        success:true,
        message:"find the single data",
        data:result.rows[0]
      })
      }
      
 } catch (error) {
    res.status(404).json({
        success:false,
        message:error
      })
 }

}
const updateUser=async(req:Request,res:Response)=>{
  const{name,email}=req.body;
  const id=Number(req.params.id);
  try {
     const result= await userService.updateUser(name,email,id);

       if(result.rows.length===0){
            res.status(404).json({
            success:false,
            message:"data not found"
          })
       } else{
        res.status(200).json({
          success:true,
          message:"update a single data",
          data:result.rows[0]
        })
       }
  } catch (error) {
     res.status(404).json({
        success:false,
        message:error
      })
  }
}
const removeUser=async(req:Request,res:Response)=>{
 try {
    const id=Number(req.params.id);
    const result=await userService.removeUser(id)
      if(result.rowCount===0){
        res.status(404).json({
        success:false,
        message:"data not found"
      })
      }else{
        res.status(200).json({
        success:true,
        message:"data deleted successfully",
        data:null
      })
      }
      
 } catch (error) {
    res.status(404).json({
        success:false,
        message:error
      })
 }

}
export const userController={
    createUser,getUser,getSingleUser,updateUser,removeUser
}