//import model
const pages = require('../Model/pageModel')

//to add a page 
exports.addPageController=async(req,res)=>{
      console.log("Inside addPageController");
      const{content} = req.body
      //console.log(req.body)
      //userEmail is declared in schema
      const userEmail = req.payload //email was kept in req payload in jwtMiddleware
      
      //file because only one image
      //console.log(req.file)
     // {
  //fieldname: 'uploadImg',
  //originalname: '3ppl.jpeg',
  //encoding: '7bit',
  //mimetype: 'image/jpeg',
  //destination: './uploads',
  //filename: 'image-1766251623519-3ppl.jpeg',
  //path: 'uploads\\image-1766251623519-3ppl.jpeg',
  //size: 342328
//}
      const uploadImg = req.file.filename
      console.log(uploadImg,content,userEmail);
      try{
            //user can add any number of pages , but a page can have only one image.
            if(!uploadImg || !content){
                  res.status(400).json("Image and Content is mandatory!!")
            }else{
                  const newPage = new pages({
                        uploadImg,
                        content,
                        userEmail
                  })
                  await newPage.save()
                  res.status(200).json(newPage)
                  //{
    //"uploadImg": "image-1766254171531-3ppl.jpeg",
   // "content": "After a long gap, I spent happy moments with my close ones. The conversations and laughter gave me the much-needed warmth after a very long time",
    //"userEmail": "ananya@gmail.com",
    //"_id": "6946e65b55e23b57379414b1",
    //"__v": 0
                   //}
            }

      }catch(err){
           res.status(500).json(err)
      }
      
}

//To see all particular to a user
exports.getAllPagesOfAUser = async(req,res)=>{
    const userEmail = req.payload 
      try{
            //to diaplay pages from recently added to old ones
            const pageList = await pages.find({userEmail}).sort({_id:-1})
            res.status(200).json(pageList)
      }catch(err){
            res.status(500).json(err)
      }
}

//to delete a page
exports.deleteAPage=async(req,res)=>{
      const {id} = req.params
      try{
           const remove =  await pages.findByIdAndDelete({_id:id})
            res.status(200).json(remove)

      }catch(err){
            res.status(500).json(err)
      }
}



