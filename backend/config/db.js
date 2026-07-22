const mongoose = require("mongoose");

async function initMongoDB(MongoURI) {    
  try {
    const mongoConnect = await mongoose.connect(MongoURI);
    console.log("MongoDB Connected Successfully:", MongoURI);
    return mongoConnect;
  } catch (error) {
    console.log("MongoDB Connection Failed:", error.message);
  }
}

module.exports = { initMongoDB };