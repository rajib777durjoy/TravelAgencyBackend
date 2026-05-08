import dotenv from 'dotenv';
import { MongoClient, ServerApiVersion } from "mongodb" ;
dotenv.config();

const uri = process.env.MONGO_URI;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
let db ;
const connectDB = async () => {
  try {
    await client.connect();

    db = await client.db("admin").command({ ping: 1 });

    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
  }
};
const getDB = () => {
  if (!db) {
    throw new Error("Database not initialized. Call connectDB first.");
  }
  return db;
};
export {connectDB,getDB} ;
