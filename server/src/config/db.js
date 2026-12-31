import dns from 'dns';
import mongoose from 'mongoose';

/**
 * Connect to MongoDB Atlas using Mongoose.
 * @param {string} uri
 */
export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is not configured');
  }

  // Use public DNS servers for SRV lookups on Windows networks where local DNS refuses querySrv
  if (uri.startsWith('mongodb+srv://')) {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
  }

  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
}
