const express = require("express");
const app = express();
const cookieParser = require("cookie-parser")


// Routes Required
const authRouter = require("./routes/authUser.js")
const accountRouter = require("./routes/accountroute.js")
const transactionRouter = require("./routes/transactionroute.js")


app.use(express.json());
app.use(cookieParser());


// use Routes
app.use('/api/auth',authRouter)
app.use('/api/account',accountRouter)
app.use('/api/transaction',transactionRouter)
module.exports = app;