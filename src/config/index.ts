import dotenv from "dotenv";
import path from "path";
dotenv.config({path:path.join(process.cwd(),".env")})
export const config={
    connection_str: process.env.Connection_String,
    port:process.env.PORT,
    jwtSecret:process.env.JWT_SECRET
}