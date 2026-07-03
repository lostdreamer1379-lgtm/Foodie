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
    },
    avatar: {
        public_id:String,
        url:String
    },
    createdAt: {
        type: Date,
        default: Date.now
    },

    passwordResetToken: String,
    passwordResetExpire: Date,
    passwordChangedAt: Date
},
    {timestamps: true}
);
userSchema.pre("save", async function(){
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 12);
    this.passwordConfirm = undefined;
})

userSchema.methods.correctPassword = async function(enteredPassword, userPassword){
    return await bcrypt.compare(enteredPassword, userPassword);
}

userSchema.methods.changePasswordAfter = function(JWTTimestamp){
    if(this.passwordChangedAt){
        const changedTimestamp = parseInt(this.passwordChangedAt.getTime()/1000, 10);
        return JWTTimestamp < changedTimestamp;
    }
    return false;
}

userSchema.methods.getJWTToken = function(){
    return jwt.sign({id:this._id}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    });
}

module.exports = mongoose.model("User", userSchema);

