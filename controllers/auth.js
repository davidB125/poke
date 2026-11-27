const passport = require('passport')
const bcrypt = require('bcrypt')
const User = require('../models/User')
const Poke = require('../models/Poke')



// router.get("/login", authController.getIsLogin);
exports.getIsLogin = (req, res) => {
    const test = req.isAuthenticated()
    return res.json({loggedIn: test})
},
exports.getUser = async (req, res) => {
    const numArr = await Poke.find({user: req.user.id}).exec()
    if(numArr)
    {
        const randNum = Math.floor(Math.random()*numArr.length)
    const randomPoke = numArr[randNum]
    res.json({username: req.user.userName, numOfPokes: numArr.length, randomPoke: randomPoke})
    }
    
}
// router.post("/login", authController.postLogin);
exports.postLogin = (req, res, next) => {
    try{
        passport.authenticate("local", (err, user, info) => {
        if (err) {
        return next(err);
        }
        if (!user) {
        res.json({"error": info});
        }
        req.logIn(user, (err) => {
        if (err) {
            return next(err);
        }
        res.json({msg: 'Successfully logged in'});
        });
    })(req, res, next)
    }catch(err){
        console.log('Error in posting log in: ', err)
    }

    
}
// router.get("/logout", authController.logout);
exports.postLogout = (req, res, next) => {
   
    res.clearCookie('connect.sid');  // clear the session cookie
	req.logout(function(err) {  // logout of passport
		req.session.destroy(function (err) { // destroy the session
			res.json({msg:'Logged out successfully'}); // send to the client
		});
	});
}
// router.post("/signup", authController.postSignup);
exports.postSignup = async (req, res, next) => {
    try{
        const findUser = await User.findOne({ userName: req.body.username }).exec()
  
  if(findUser){
    res.json({error:"User already exists"})
  }else{
    const user = new User({
    userName: req.body.username,
    password: req.body.password
  });

  if(user.userName.length < 8) return res.json({'error': 'Username must be at least 8 characters long.'})

    if(user.password.length < 8) return res.json({'error': 'Password must be at least 8 characters long'})

  const hash = await bcrypt.hash(req.body.password, 10)
  user.password = hash

    const saveUser = await user.save()
    const data = await saveUser

    res.json({msg: 'New user added'})
    }
    
  }catch(err){
    console.log('Error in posting sign up: ', err)
  }

  
}