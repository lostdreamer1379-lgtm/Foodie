const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");

const mongoose = require("mongoose");

const connectDatabase = async () => {
  try {
    console.log(process.env.DB_URI);
    const con = await mongoose.connect(process.env.DB_URI);
    console.log(`MongoDB connected: ${con.connection.host}`);
  } catch (err) {
    console.error(err);
  }
};

module.exports = connectDatabase;