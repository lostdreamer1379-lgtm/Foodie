const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter restaurant name"],
        trim: true,
        maxLength: [100, "Restaurant name cannot exceed 100 characters"]
    },
    isVeg:{
        type: Boolean,
        default: false
    },
    address: {
        type: String,
        required: [true, "Please enter restaurant address"]
    },
    ratings: {
        type: Number,
        default: 0
    },
    numberOfReviews: {
        type: Number,
        default: 0
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    reviews: [
        {
            user: {
                type: String,
                required: true
            },
            comment: {
                type: String,
                required: [true, "Please enter a comment"]
            },
            rating: {
                type: Number,
                min: 1,
                max: 5
            }
        }
    ],
    image: {
        public_id: {
            type: String,
            required: true
        },
        url: {
            type: String,
            required: true
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
restaurantSchema.index({ location: '2dsphere' });
restaurantSchema.index({ address: 'text' });
module.exports = mongoose.model("Restaurant", restaurantSchema);