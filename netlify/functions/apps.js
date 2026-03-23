const { MongoClient } = require("mongodb");

const MONGO_URL = "mongodb+srv://mshsh:shshzhdh@cluster0.xwkck07.mongodb.net/?appName=Cluster0";

let client;

async function connectDB() {
  if (!client) {
    client = new MongoClient(MONGO_URL);
    await client.connect();
  }
  return client.db("mautstore").collection("apps");
}

exports.handler = async (event) => {

  // ✅ CORS FIX
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "GET, OPTIONS"
      },
      body: ""
    };
  }

  try {
    const collection = await connectDB();

    const apps = await collection
      .find({}, { projection: { _id: 0 } })
      .sort({ time: -1 })
      .toArray();

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        status: "success",
        total: apps.length,
        data: apps
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        status: "error",
        message: error.message
      })
    };
  }
};
