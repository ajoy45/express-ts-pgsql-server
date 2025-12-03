import express from "express"
import { userController } from "./user.controller";
import auth from "../../middleware/auth";
const router=express.Router();
// app.use("/users",userRouter)

router.post("/", userController.createUser)
router.get("/",auth("admin"),userController.getUser)
router.get("/",userController.getSingleUser)
router.put("/",userController.updateUser)
router.delete("/",userController.removeUser)


export const userRouter=router;