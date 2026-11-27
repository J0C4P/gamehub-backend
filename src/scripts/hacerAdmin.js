// Convierte en admin una cuenta ya registrada: pnpm hacer-admin correo@ejemplo.com
import mongoose from 'mongoose'
import { conectarDB } from '../config/db.js'
import User from '../models/User.js'

const email = process.argv[2]?.trim().toLowerCase()

if (!email) {
  console.error('Uso: pnpm hacer-admin correo@ejemplo.com')
  process.exit(1)
}

await conectarDB()
const { matchedCount } = await User.updateOne({ email }, { role: 'admin' })

if (matchedCount === 0) {
  console.error(`No existe una cuenta con el email ${email}`)
  process.exitCode = 1
} else {
  console.log(`${email} ahora es admin`)
}

await mongoose.disconnect()
