import dotenv from "dotenv";
import { MongoClient, ServerApiVersion } from "mongodb";
dotenv.config();

const uri = process.env.MONGODB_URI;
console.log("MONGODB_URI:", JSON.stringify(uri));
if (!uri) {
  throw new Error("MONGODB_URI environment variable is not set");
}
if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
  throw new Error(
    `MONGODB_URI must start with "mongodb://" or "mongodb+srv://", but got: ${uri}`
  );
}
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let db;
const mongo = async () => {
  try {
    if (db) return db;
    /* await client.connect(); */
    db = client.db("contestHUB");
    // Ensure the collection is created
    // Optional: Create index
    // await db.collection('users').createIndex({ email: 1 }, { unique: true });
    console.log("✅ MongoDB connected");
    return db;
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
};
export default mongo;
