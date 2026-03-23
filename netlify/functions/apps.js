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
  try {
    const collection = await connectDB();

    const params = event.queryStringParameters || {};
    const search = params.search || "";
    const type = params.type || "";
    const limit = parseInt(params.limit) || 50;

    let query = {};

    // 🔍 Search by name (case-insensitive)
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    // 🎯 Filter by service type
    if (type) {
      query.service = type;
    }

    // 📦 Fetch data
    const apps = await collection
      .find(query, { projection: { _id: 0 } })
      .sort({ time: -1 })
      .limit(limit)
      .toArray();

    return {
      statusCode: 200,
      body: JSON.stringify({
        status: "success",
        total: apps.length,
        data: apps
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        status: "error",
        message: error.message
      })
    };
  }
};
