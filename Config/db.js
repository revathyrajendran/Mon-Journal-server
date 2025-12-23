//import mongoose
const mongoose = require('mongoose')
//getting connection string from Mongo DB
connectionString = process.env.DBCONNECTION

mongoose.connect(connectionString).then(res=>{
    console.log("Database Connected Successfully!");
    
}).catch(err=>{
    console.log("Conncetion Unsuccessfull");
    console.log(err);
    
    
})

