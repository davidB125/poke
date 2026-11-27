const express = require('express')
const path = require('path')
const app= express()
const mongoose = require('mongoose')
const passport = require('passport')
const session = require('express-session')
//just add .default for mongostore
const MongoStore = require('connect-mongo').default

const connectDB = require('./config/db')

const mainRoutes = require('./routes/main')
const libRoutes = require('./routes/library')

const cors = require('cors')

app.use(cors({
  origin: 'http://localhost:5173',  // Or ['https://a.com', 'https://b.com']
  credentials: true,  // If you need cookies/auth headers
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

//use .env file in config folder
require('dotenv').config({path: "./config/config.env"})

//connects to database
connectDB()
require('./config/passport')(passport)

// app.use(express.static(path.join(__dirname, 'build')));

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




app.use('/main/', mainRoutes)
app.use('/lib/library', libRoutes)
// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'build/server/', 'index.js'));
// });

app.listen(process.env.PORT, () => console.log("Server runnning on port: ", process.env.PORT))