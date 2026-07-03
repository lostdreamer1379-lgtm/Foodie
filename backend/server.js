const app = require("./app");
const connectDatabase = require("./config/database.js");
const dotenv = require("dotenv");


dotenv.config({path: "./config/config.env"})

connectDatabase();
PORT = process.env.PORT
app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});