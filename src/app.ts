
import express, { Request, Response } from "express";
import initDb from "./config/db";
import logger from "./middleware/logger";
import { userRouter } from "./modules/user/user.routes";
import { todoRouter } from "./modules/todo/toto.routes";
import { authRouter } from "./modules/auth/auth.routes";

const app = express();


// Middleware (Body Parser)
app.use(express.json())
// form theke data asle
// app.use(express.urlencoded({ extended: true }));

//db initialize 
initDb()

app.get('/',logger, (req:Request, res:Response) => {
  res.send('Hello World! check')
})

// users curd
app.use("/users",userRouter)
// todos curd
app.use("/todos",todoRouter)
// auth router
app.use("/auth",authRouter)

// not fount
app.use((req:Request,res:Response)=>{
    res.status(404).json({
      success:false,
      message:"Route Not Found!!!",
      path:req.path
    })
})
export default app;





