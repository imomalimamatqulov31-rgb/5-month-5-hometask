const { Router } = require("express");
const authRouter = require("./auth.routes");

const  mianRouter = Router();

mianRouter.use("/auth", authRouter)


module.exports = mianRouter;