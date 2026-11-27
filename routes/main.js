const express = require('express')
const router = express.Router()

const authController = require('../controllers/auth')



router.get("/login", authController.getIsLogin);
router.get('/user', authController.getUser)
router.post("/login", authController.postLogin);
router.post("/logout", authController.postLogout);
router.post("/signup", authController.postSignup);

module.exports = router;