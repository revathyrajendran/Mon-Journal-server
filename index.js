//Begin from thsi step, import dotenv
require('dotenv').config()

//import cors and express , router, database
const cors = require('cors')
const express = require('express')
const router = require('./routing/router')
require('./Config/db')

//create server using express
const server = express()

//make server use cors and parse JSON , router
server.use(cors())
server.use(express.json())
server.use('/uploads',express.static('./uploads'))
server.use(router)



//create PORT
const PORT = 3000

//make server listen PORT
server.listen(PORT,()=>{
    console.log("Server Started For Mon-Journal! ");
    
})

//Server display in browser
server.get('/',(req,res)=>{
    res.status(200).send('<h1>Mon-Journal Server Started Its Working!</h1>')
})
