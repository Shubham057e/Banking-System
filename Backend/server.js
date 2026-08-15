const http = require("http");
const dotenv = require("dotenv");
dotenv.config();
const app = require("./src/app");
const connectTOdb = require("./src/config/db.js");
connectTOdb();

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})