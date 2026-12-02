const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(
    "mongodb+srv://sachinprasad1998mav_db_user:1gBhEy4xXWawPhEi@devtinder.kdvggnv.mongodb.net/devTinder",
  );
}

module.exports = { connectDB };
