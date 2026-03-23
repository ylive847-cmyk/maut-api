const { MongoClient } = require("mongodb");

const MONGO_URL = "mongodb+srv://mshsh:shshzhdh@cluster0.xwkck07.mongodb.net/?appName=Cluster0";

exports.handler = async (event) => {
  try {
    const client = new MongoClient(MONGO_URL);
    await client.connect();

    const db = client.db("mautstore");
    const collection = db.collection("apps");

    const apps = await collection.find({}, { projection: { _id: 0 } }).toArray();

    await client.close();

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
      body: JSON.stringify({ error: error.message })
    };
  }
};
