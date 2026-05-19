import express from "express" ;
import dbconnect from "./config/dbconnection.js";
import authRoute from "./routes/auth.route.js"
const app = express() ;
dbconnect()
app.get("/hello",(req,res)=>{
    res.send("Done")
})
app.use(express.json()) ;

app.use("/api/auth" ,authRoute) ;
app.listen(3000, ()=>{
    console.log("Connected")
})
