const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: [3, 'Username must be atleast of 3 characters'],
        lowercase: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: [3, 'Email must be atleast of 3 characters'],
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: [3, 'Password must be atleast of 3 characters']
    }
})

const user = mongoose.model('user', userSchema)

module.exports = user