import  express from "express";
import {router} from "./routes/urlRoutes.js";


const app = express()
app.use(express.json())
app.use(router);




app.get("/",()=>{
    console.log("app is ready");
})
export default app

