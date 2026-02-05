require("dotenv").config();
const express = require("express");
const Dbconnection = require("./lib/db.service");
const mianRouter = require("./router/main.routes");

Dbconnection().catch(process.exit[1]);

const app = express();  
app.use(express.json());

app.use("/api", mianRouter);



const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));  

