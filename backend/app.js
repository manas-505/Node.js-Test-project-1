const express=require('express');
const app=express();
app.use(express.json());

const cors=require("cors");
app.use(cors());


const itemRoutes=require("./routes/itemRoutes");
app.use("/items",itemRoutes);


const sequelize=require("./config/db");
sequelize.sync().then(()=>{
    app.listen((3000,()=>{
        console.log("Server is running on http://localhost:3000");
    }));
});