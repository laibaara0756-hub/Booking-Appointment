const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://laibaara0756_db_user:laiba123456@cluster0.4td6h7q.mongodb.net/");
    console.log("MongoDB connected");
  } catch (err) {
    console.log(err.message);
  }
};

module.exports = connectDB;