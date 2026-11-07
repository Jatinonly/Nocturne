import mongoose from 'mongoose'
import { config } from '../config.js'
import { HttpError } from '../lib/httpError.js'

// Fail fast instead of queueing queries forever when the connection is down.
mongoose.set('bufferCommands', false)
mongoose.connection.on('error', (error) => console.error('MongoDB error:', error.message))

let connecting = null

export function connectDb() {
  if (connecting) return connecting
  if (!process.env.MONGODB_URI) {
    throw new HttpError(503, 'Database not configured: set MONGODB_URI in backend/.env')
  }
  connecting = mongoose
    .connect(config.db.uri, {
      maxPoolSize: 10, // maximum number of database connections in the pool.
      serverSelectionTimeoutMS: 10000,
    })
    .catch((error) => {
      connecting = null // let the next request try again
      throw error
    })
  return connecting
}

export async function closeDb() {
  if (connecting) await mongoose.disconnect()
  connecting = null
}

/** Pings the server; used by the health check. */
export async function pingDb() {
  await connectDb()
  await mongoose.connection.db.admin().ping()
}

/*
This runs the function fn inside a MongoDB transaction.
- If fn completes successfully, the transaction is committed and its changes are saved.
- If fn throws an error, the transaction is aborted and its changes are rolled back.
 */
export async function withTransaction(fn) {
  await connectDb()
  return mongoose.connection.transaction(fn)
}
