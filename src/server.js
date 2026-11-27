import app from './app.js'
import { env } from './config/env.js'
import { conectarDB } from './config/db.js'

// Primero la base: si no conecta, el servidor no arranca
try {
  await conectarDB()
  app.listen(env.port, (error) => {
    if (error) throw error
    console.log(`Servidor en http://localhost:${env.port}`)
  })
} catch (error) {
  console.error('No se pudo iniciar:', error.message)
  process.exit(1)
}
