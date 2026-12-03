import express from "express";

const app = express();

const port =  process.env.PORT ||8000;
import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
let groupCollection;

// ডাটাবেস কানেকশন ফাংশন
async function connectToMongoDB() {
  try {
    if (!groupCollection) {
      await client.connect();
      console.log("You successfully connected to MongoDB!");
      const db = client.db("studycircle");
      groupCollection = db.collection("groups");
    }
    return groupCollection;
  } catch (err) {
    console.error("MongoDB Connection Error:", err);
    throw err;
  }
}

app.use(async (req, res, next) => {
  try {
    await connectToMongoDB();
    next();
  } catch (error) {
    res.status(500).json({ error: "Database connection failed" });
  }
});

app.get("/", (req, res) => {
  res.send("Hello World from PH..");
});

if (process.env.NODE_ENV !== "production") {
  app.listen(port, () => {
    console.log(`This is my server ${port}`);
  });
}

// Vercel-কে সার্ভার রিকোয়েস্ট হ্যান্ডেল করার জন্য app এক্সপোর্ট করা আবশ্যক
export default app;