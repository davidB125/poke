const express = require('express')
const app= express()
const mongoose = require('mongoose')
const passport = require('passport')
const session = require('express-session')
//just add .default for mongostore
const MongoStore = require('connect-mongo').default

const cors = require('cors')

app.use(cors({
  origin: 'http://localhost:5173',  // Or ['https://a.com', 'https://b.com']
  credentials: true,  // If you need cookies/auth headers
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

const connectDB = require('./config/db')

const mainRoutes = require('./routes/main')
const libRoutes = require('./routes/library')

//use .env file in config folder
require('dotenv').config({path: "./config/config.env"})

//connects to database
connectDB()
require('./config/passport')(passport)

app.use(express.static("public"))

app.use(express.urlencoded({extended: true}))
app.use(express.json())

// Setup Sessions - stored in MongoDB
app.use(
  session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    unset: 'destroy'
  })
);
app.use(passport.initialize())
app.use(passport.session())




app.use('/', mainRoutes)
app.use('/library', libRoutes)

app.listen(process.env.PORT, () => console.log("Server runnning on port: ", process.env.PORT))