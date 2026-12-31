import { MongoClient } from 'mongodb';
const client = new MongoClient(process.env.URI);
export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}
export const connect =(collection)=>{
    const database =process.env.DB_NAME
    return client.db(database).collection(collection)
}
