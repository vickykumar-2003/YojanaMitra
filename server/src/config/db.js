import mongoose from 'mongoose';

/**
 * Connect to MongoDB Atlas using Mongoose.
 * @param {string} uri
 */
export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is not configured');
  }

  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
}
