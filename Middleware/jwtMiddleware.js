//import jsonwebtoken 
const jwt = require('jsonwebtoken')

//create a middleware :next() iscalled only after token verification.
const jwtMiddleware = (req,res,next)=>{
      console.log("Inside jwtMiddleware! ");
      if (!req.headers.authorization) {
  return res.status(401).json("Authorization header missing")
}

      const token = req.headers.authorization.split(" ")[1]
    try {
      console.log(token);
      //verifying token
      const tokenverifiedresponse = jwt.verify(token,process.env.JWTSECRET)
      //will have usermail and iat: issued at time
      console.log(tokenverifiedresponse);
      //in jwt token inside payload , user informations will be stored, so which user is adding page must be know, here payload is not predefined,req and res are objects, to insert a value so there must be key and value , req.paylod, payload is given by me.
      req.payload = tokenverifiedresponse.usermail //iat not needed
      next()
    }catch (err) {
  console.error("JWT ERROR:", err.message)
  return res.status(401).json({
    message: "Invalid Token",
    error: err.message
  })
}

}
module.exports = jwtMiddleware