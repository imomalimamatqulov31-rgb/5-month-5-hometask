const Joi = require("joi");

const registerValidator = Joi.object({
    full_name: Joi.string().required().trim().messages({
        "stirng.base": "Full name must be a stirng",
        "stirng.empty": "Full name must not be empty",
        "any.required": "Full name is required"
        
    }),
    age: Joi.number().required(),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
    
        
   
});


const loginValidator = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
}); 

const profilevertificationValidator = Joi.object({
    email: Joi.string().email().required(),
    otp: Joi.string().max(6).required(),
});

const resendOtpValidator = Joi.object({
    email: Joi.string().email().required(),
});

const forgotPasswordValidator = Joi.object({
  email: Joi.string().email().required(),
});

const resetPasswordValidator = Joi.object({
  email: Joi.string().email().required(),
  otp: Joi.string().required(),
  newPassword: Joi.string().min(6).required(),
});




module.exports = { registerValidator, loginValidator, profilevertificationValidator, resendOtpValidator, forgotPasswordValidator, resetPasswordValidator };