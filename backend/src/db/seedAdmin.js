/**
 * One-time admin seeding script.
 * 1. Checks whether an admin account already exists.
 * 2. If not, creates an admin account.
 * 3. Stores the password as a hash (bcrypt).
 * 4. Assigns the admin role.
 *
 * Usage: npm run seed:admin
 */
import bcrypt from 'bcryptjs'
import { User } from '../models/index.js'
import { closeDb, connectDb } from './mongo.js'

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL ?? 'admin@nocturne.in').trim().toLowerCase()
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'admin@123'
const ADMIN_NAME = process.env.ADMIN_NAME ?? 'Store Administrator'
const ADMIN_PHONE = process.env.ADMIN_PHONE ?? '1231231234'
const BCRYPT_ROUNDS = 12

try {
  await connectDb()

  // 1. Check whether an admin account already exists
  const existingAdmin = await User.findOne({
    $or: [{ role: 'admin' }, { email: ADMIN_EMAIL }],
  })

  if (existingAdmin) {
    if (existingAdmin.role === 'admin') {
      console.log(`ℹ Admin account already exists (${existingAdmin.email}). No changes made.`)
    } else {
      // If the email exists but role wasn't admin, upgrade it to admin
      existingAdmin.role = 'admin'
      await existingAdmin.save()
      console.log(`✓ Existing account (${existingAdmin.email}) upgraded to admin role.`)
    }
  } else {
    // 2 & 3. Hash password
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, BCRYPT_ROUNDS)

    // 4. Assign the admin role and create account
    const adminUser = await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      passwordHash,
      role: 'admin',
      phone: ADMIN_PHONE,
    })

    console.log(`✓ Successfully created admin account:`)
    console.log(`  Email:    ${adminUser.email}`)
    console.log(`  Role:     ${adminUser.role}`)
    console.log(`  Password: ${ADMIN_PASSWORD} (stored as hash)`)
  }
} catch (error) {
  console.error('✗ Admin seed failed:', error.message)
  process.exitCode = 1
} finally {
  await closeDb()
}

