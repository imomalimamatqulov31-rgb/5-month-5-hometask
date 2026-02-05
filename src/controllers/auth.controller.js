const { globalError, ClientError } = require("shokhijakhon-error-handler");
const UserModel = require("../models/User.model");
const { registerValidator, profilevertificationValidator, resendOtpValidator, forgotPasswordValidator, resetPasswordValidator, loginValidator } = require("../utils/validator/auth.validator");
const { hash, compare } = require("bcrypt");
const { otpGenerator } = require("../utils/validator/generators/otp.generator");
const emailService = require("../lib/mail.service");

module.exports = {
    async REGISTER(req, res) {
        try {
            let newUser = req.body
            await registerValidator.validateAsync(newUser);
        let findUser = await UserModel.findOne({email: newUser.email})
       if(findUser) throw new ClientError("User already exists", 400)
        newUser.password = await hash(newUser.password, 10)
            let { otp, otpTime } = await otpGenerator()
         await emailService(newUser.email, otp)
          await UserModel.create({
             ...newUser,
             otp,
             otpTime
         });
         return res.status(201).json({ message: "User registered successfully", status: 201 });

        } catch (err) {
            return globalError(err, res);
            
        }
        
    },
    async VERIFY(req, res){
        try {
            let profileData= req.body;
            await profilevertificationValidator.validateAsync(profileData);
            let findUser = await UserModel.findOne({email: profileData.email})
            if(!findUser) throw new ClientError("User not found", 404)
            let currentDate = Date.now();
        if(currentDate > findUser.otpTime) throw new ClientError("OTP expired", 400);

        if(profileData.otp !== findUser.otp) throw new ClientError("Invalid OTP", 400);

        await UserModel.findOneAndUpdate({email: profileData.email}, {is_Verified: true})
        return res.status(200).json({ message: "User verified successfully", status: 200 });
     
        } catch (err) {
            return globalError(err, res);
            
        }

    },
    async RESEND_OTP(req, res){
        try {
            let profileData= req.body;
            await resendOtpValidator.validateAsync(profileData);
            let findUser = await UserModel.findOne({email: profileData.email})
            if(!findUser || !findUser.is_Verified) throw new ClientError("User not found or user already verified", 404)
            let { otp, otpTime } = await otpGenerator()
            await emailService(profileData.email, otp)
            await UserModel.findOneAndUpdate({email: profileData.email}, {otp, otpTime})
            return res.status(200).json({ message: "OTP resent successfully", status: 200 });
            
        } catch (err) {
            return globalError(err, res);
            
        }

    },
    async FORGOT_PASSWORD(req, res) {
    try {
      const profileData= req.body;
      await forgotPasswordValidator.validateAsync(profileData);

      const user = await UserModel.findOne({ email: profileData.email });
      if (!user) throw new ClientError("User not found", 404);

     
      if (!user.is_Verified) throw new ClientError("User is not verified", 400);

      const { otp, otpTime } = await otpGenerator();

      await emailService(profileData.email, otp);

      await UserModel.findOneAndUpdate(
        { email: profileData.email },
        { resetOtp: otp, resetOtpTime: otpTime }
      );

      return res.status(200).json({ message: "Reset OTP sent", status: 200 });
    } catch (err) {
      return globalError(err, res);
    }
  },
  async RESET_PASSWORD(req, res) {
    try {
      const profileData= req.body;
      await resetPasswordValidator.validateAsync(data);

      const user = await UserModel.findOne({ email: profileData.email });
      if (!user) throw new ClientError("User not found", 404);

      if (!user.resetOtp || !user.resetOtpTime)
        throw new ClientError("Reset OTP not requested", 400);

      const expires = new Date(user.resetOtpTime).getTime();
      if (Date.now() > expires) throw new ClientError("OTP expired", 400);

      if (String(profileData.otp) !== String(user.resetOtp))
        throw new ClientError("Invalid OTP", 400);

      const secondHashed = await hash(profileData.newPassword, 10);

      await UserModel.findOneAndUpdate(
        { email: profileData.email },
        { password: secondHashed, resetOtp: null, resetOtpTime: null }
      );

      return res.status(200).json({ message: "Password updated", status: 200 });
    } catch (err) {
      return globalError(err, res);
    }
  },
  
  async LOGIN(req, res) {
  try {
    const profileData= req.body;
    await loginValidator.validateAsync(profileData);

    const user = await UserModel.findOne({ email: profileData.email });
    if (!user) throw new ClientError("Invalid email or password", 400);

 
    if (!user.is_Verified) throw new ClientError("Please verify your account", 400);

    const comparsion = await compare(profileData.password, user.password);
    if (!comparsion) throw new ClientError("Invalid email or password", 400);


    return res.status(200).json({
      message: "Login successful",
      status: 200,
    });
  } catch (err) {
    return globalError(err, res);
  }
}
};
    
