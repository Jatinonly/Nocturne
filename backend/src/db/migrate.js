
import { closeDb, connectDb } from './mongo.js'
import { Order, Product, User } from '../models/index.js'

try {
  await connectDb()
  for (const model of [User, Product, Order]) {
    await model.createCollection()
    await model.syncIndexes()
  }
  console.log('✓ Indexes applied')
} catch (error) {
  console.error('✗ Migration failed:', error.message)
  process.exitCode = 1
} finally {
  await closeDb()
}
