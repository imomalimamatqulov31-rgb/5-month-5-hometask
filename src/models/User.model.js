const { Schema, model } = require("mongoose");

const UserSchema = new Schema({
    full_name: {
        type: String,
        required: true,
        trim: true,
    },
    age: {
        type: Number,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
    
    },
    otp: {
        type: String,
        required: true,
    }, 
    otpTime: {
        type: Date,
       
    },
    resetOtp: { type: String, default: null },
  resetOtpTime: { type: Date, default: null },
    is_Verified: {
        type: Boolean,
        default: false
    } 
},{
    versionKey: false,
    timestamps: true
});

module.exports = model("users", UserSchema);