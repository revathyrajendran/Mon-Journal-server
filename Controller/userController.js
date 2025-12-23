//import jwt
const jwt = require('jsonwebtoken')

//import model
const users = require('../Model/userModel')

//to add users or signup or registercontroller
exports.signUpController=async(req,res)=>{
    const{userName,userEmail,password} = req.body
    try{
        const excistingUser = await users.findOne({userEmail})
        if(excistingUser){
            res.status(409).json("Looks like you already have a diary 📔👀❗. Log in to create today’s page 📖.")
        }
        else{
            const newUser = new users({
                userName,
                userEmail,
                password
            })
            await newUser.save()
            res.status(200).json("User Registered successfully!")

        }

    }catch(err){
          res.status(500).json(err)
    }
}

//to login users
exports.loginController=async(req,res)=>{
    const{userEmail,password} = req.body
    try{
        const excistingUser = await users.findOne({userEmail})
    if(excistingUser){
        if(excistingUser.password == password){
            const token= jwt.sign({usermail:excistingUser.userEmail},process.env.JWTSECRET)
            res.status(200).json({user:excistingUser,token})
            //{
            //"user": {
                 // "_id": "6944ff85e1f53ddd8e47685a",
                //"userName": "Ananya H",
                //"userEmail": "ananya@gmail.com",
                //"password": "ananya123",
                //"__v": 0
            // },
              //"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybWFpbCI6ImFuYW55YUBnbWFpbC5jb20iLCJpYXQiOjE3NjYxNTIyNDB9.Bmeiypf6io9DCxik3gP0LT32Iu1C_6pTJ-OjPL8-DRA"
         //}
        }
        else{
               res.status(401).json("Oops! Inavlid Email or Password")
        }
       
    }
    else{
        res.status(404).json("Looks like you have not created a diary yet 👀❗. Create one to get started!")
    }

    }
    catch(err){
        res.status(500).json(err)
    }
}

//google login  - here fields : userName,userEmail,password must be same as in schema,userMail is not a part of schema.
exports.googleLoginController=async(req,res)=>{
    //extract most needed info
    const{userName,userEmail,password} = req.body
    console.log(userName,userEmail,password)
    try{
        const excistingUser = await users.findOne({userEmail})
        if(excistingUser){
            const token = jwt.sign({usermail:excistingUser.userEmail},process.env.JWTSECRET)
            res.status(200).json({user:excistingUser,token})
        }else{
            const newUser = new users({
                userName,userEmail,password
            })
             await newUser.save()
             const token = jwt.sign({usermail:newUser.userEmail},process.env.JWTSECRET)
            res.status(200).json({user:newUser,token})
        }

    }catch(err){
        res.status(500).json(err.message)
    }

}