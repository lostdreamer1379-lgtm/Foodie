const crypto = require('crypto');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const validator = require('validator');
const { match } = require('assert');
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter your name"],
        maxLength: [30, "Your name cannot exceed 30 characters"],
        minLength: [4, "Your name must have more than 4 characters"]
    },
    email: {
        type: String,
        required: [true, "Please enter your email"],
        unique: [true, "Email already exists"],
        validate: [validator.isEmail, "Please enter a valid email"]
    },
    password: {
    type: String,
    required: [true, "Please enter your password"]
    },
    passwordConfirm: {
        type: String,
        required: [true, "Please confirm your password"],
        validate: {
            validator:function(el){
            return el==this.password
            },
            message:"Password does not match"
        },
        minLength: [8, "Your password must have more than 8 characters"],
    },
    profileImage: {
        type: String,
        default: "https://res.cloudinary.com/dxjv0gq1f/image/upload/v1686780915/avatars/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg"
    },
    phoneNumber: {
        type: String,
        required: [true, "Please enter your phone number"],
        validate: [validator.isMobilePhone, "Please enter a valid phone number"],
        match: [/^\d{10}$/, "Please enter a valid 10-digit phone number"]
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
})
