require('dotenv').config()

const createError = require('http-errors')
const path = require('path')
const logger = require('morgan')

const express = require('express')
const cookieParser = require('cookie-parser')
const session = require('express-session')
const passport = require('passport')
const mongoStore = require('connect-mongo')
const connectDB = require('./config/database')


const authenticationModule = require('./routes/authenticationModule')

connectDB()

const app = express()

// view engine setup
app.use(logger('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static(path.join(__dirname, 'public')))

app.use(session({
    secret: process.env.SESSION_SECRET, //secret to sign in
    resave: false,  // do not have if not modified
    saveUninitialized: false, // do not save uninitialized session
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URL}), // store the session in MongoDB
    cookie: {
        maxAge: 1000*60*60*24 // cookie expires in one day (millisecondds)
    } // Configure the session cookie
}))

// imports and runs Passport configuration
require('./config/passportConfig')(passport)
// initialize passport config
require(passport.initialize())
// allow passport to use Express session
require(passport,session())

app.use('/auth', authenticationModule)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost: ${PORT}`)
})
