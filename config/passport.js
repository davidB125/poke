const LocalStrategy = require("passport-local")
const passport = require('passport')
const mongoose = require("mongoose");
const User = require("../models/User");

module.exports = function (passport) {
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      const findUser = await User.findOne({ userName: username }).exec()
        if (!findUser) {
          return done(null, false, { msg: `Email ${username} not found.` });
        }
        findUser.comparePassword(password, (err, isMatch) => {
          if (err) {
            return done(err);
          }
          if (isMatch) {
            return done(null, findUser);
          }
          return done(null, false, { msg: "Invalid email or password." });
        });

    })
  );

  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id, done) => {
    const findUser = await User.findById(id)

    done(null, findUser)
  });
};
