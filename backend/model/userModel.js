const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        sparse: true, // to allow null value
        trim: true
    },
    phonenumber: {
        type: String,
        unique: true,
        sparse: true,
        trim: true
    },
    password: {
        type: String,
        unique: true,
        trim: true
    },
    otp: {
        type: String
    },
    otpexpires: {
        type: Date
    }
}, {
    timestamps: true
})

userSchema.pre('save', async function (next) {
    if(!this.isModified('password')){
        return next()
    }

    try {
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(this.password, salt)
        this.password = hashedPassword
        next()
    } catch (err) {
        next(err)
    }
})

const User = mongoose.model('User', UserSchema)

module.exports = User