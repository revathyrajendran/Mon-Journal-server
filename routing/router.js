//import express to create router
const express = require('express')
const userController = require('../Controller/userController')
const pageController = require('../Controller/pageController')
const jwtMiddleware = require('../Middleware/jwtMiddleware')
const multerConfig = require('../Middleware/imgMulterMiddleware')

//create router using Router object
const router = new express.Router()
//register
router.post('/register',userController.signUpController)
//login
router.post('/login',userController.loginController)
//google login
router.post('/google-login',userController.googleLoginController)
//add a page -middleware must be used before controller for authorisation , uploadImg filed which is expecting image
router.post('/add-page',jwtMiddleware,multerConfig.single('uploadImg'),pageController.addPageController)
//view all pages of a user in their my diary component
router.get('/get-all-pages',jwtMiddleware,pageController.getAllPagesOfAUser)
//delete a page
router.delete('/delete-apage/:id',jwtMiddleware,pageController.deleteAPage)

module.exports = router