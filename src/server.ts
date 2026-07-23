import app from "./app.js"
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { connectDB } from "./config/db.js";



const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({
  path: path.join(__dirname, "../.env")
});


const PORT = process.env.PORT || 3000;
const startServer=async():Promise<void>=>{
  try{
    await connectDB();
    console.log("database connected");
    
    app.listen(PORT,()=>{
      console.log(`Server is Running on PORT: ${PORT}`);
    })
    }catch(error){
      console.log("connection failed");
      process.exit(1)
    }
  }
  startServer();