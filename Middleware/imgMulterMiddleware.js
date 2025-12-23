//import multer
const multer = require('multer')

//multer can be used to decide where the uploaded image per page must be present.diskstorage is a predefined method, destination is a predefined key.

//storage
const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./uploads')
    },
    filename:(req,file,cb)=>{
        cb(null,`image-${Date.now()}-${file.originalname}`)
    }
})
//filetype - png.jpg.jpeg
const fileFilter = (req,file,cb)=>{
  if(file.mimetype=='image/png' || file.mimetype=='image/jpg'|| file.mimetype=='image/jpeg' ){
        cb(null,true)
  }else{
       cb(null,false)
       return cb(new Error("Accept only png , jpg or jpeg"))
  }
}

//exporting
const multerConfig = multer({
    storage,
    fileFilter
})

module.exports = multerConfig