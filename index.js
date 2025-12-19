const express=require("express");
const app=express();
const dosenRoute=require("./routes/dosenRoute");

app.use(express.json());
app.use("/api/dosen",dosenRoute);

app.listen(3000,()=>console.log("Server running on port 3000"));