const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { holdings, positions } = require("./sampleData");

// Data is kept in backend/.local-db, so it survives restarts.
const connectLocalDb = async () => {
  const dbPath = path.join(__dirname, ".local-db");
  fs.mkdirSync(dbPath, { recursive: true });

  const server = await MongoMemoryServer.create({
    instance: { dbPath, dbName: "equityx", storageEngine: "wiredTiger" },
  });
  await mongoose.connect(server.getUri("equityx"));

  if ((await HoldingsModel.countDocuments()) === 0) {
    await HoldingsModel.insertMany(holdings);
  }
  if ((await PositionsModel.countDocuments()) === 0) {
    await PositionsModel.insertMany(positions);
  }
};

module.exports = { connectLocalDb };
