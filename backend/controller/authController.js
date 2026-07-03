const User = require("../models/user");  // ✅ Renamed to 'User' (capital U)
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const sendToken = require("../utils/sendToken");
const cloudinary = require("../config/cloudinary");

exports.signup = catchAsyncErrors(async (req, res, next) => {  // ✅ 'res' not 'resizeBy'
    const { name, email, password, passwordConfirm, phoneNumber } = req.body;

    let avatar = {};  // ✅ Object, not array

    if (!req.body.avatar || req.body.avatar === "/images/images.png") {
        avatar = {
            public_id: "default",
            url: "/images/images.png"
        }
    } else {
        const result = await cloudinary.v2.uploader.upload(req.body.avatar, {
            folder: "avatars",
            width: 150,
            crop: "scale"
        });
        avatar = {
            public_id: result.public_id,
            url: result.url
        }
    }

    const user = await User.create({  // ✅ 'User.create' not 'user.create'
        name,
        email,
        password,
        passwordConfirm,
        phoneNumber,
        avatar
    });

    sendToken(user, 200, res);  // ✅ 'res' is now correctly defined
});

exports.login = catchAsyncErrors(async (req, res, next) => {
    const { email, password } = req.body;

    // Check if email and password are entered by the user
    if (!email || !password) {
        return next(new ErrorHandler("Please enter email & password", 400));
    }

    // Find user in the database
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        return next(new ErrorHandler("Invalid email or password", 401));
    }

    // Check if password is correct
    const isPasswordMatched = await user.correctPassword(password, user.password);

    if (!isPasswordMatched) {
        return next(new ErrorHandler("Invalid email or password", 401));
    }

    sendToken(user, 200, res);
}); 