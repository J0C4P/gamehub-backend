import mongoose from 'mongoose'
import { conectarDB } from '../config/db.js'
import Game from '../models/Game.js'

const juego = (titulo, genero, plataforma, desarrollador, anioSalida, puntuacion, multiplayer, esrb) => ({
  titulo,
  genero,
  plataforma,
  desarrollador,
  anioSalida,
  puntuacion,
  multiplayer,
  servidoresActivos: multiplayer,
  esrb,
})

const juegos = [
  juego('Mario Kart 8 Deluxe', 'Deportes', 'Switch', 'Nintendo', 2017, 9.2, true, 'everyone'),
  juego('Rocket League', 'Deportes', 'PC', 'Otro', 2015, 8.5, true, 'everyone'),
  juego('Minecraft', 'Simulación', 'PC', 'Otro', 2011, 9, true, 'everyone-10-plus'),
  juego('The Legend of Zelda: Breath of the Wild', 'Aventura', 'Switch', 'Nintendo', 2017, 9.7, false, 'everyone-10-plus'),
  juego('Fortnite', 'Acción', 'PC', 'Otro', 2017, 7.8, true, 'teen'),
  juego('The Witcher 3: Wild Hunt', 'RPG', 'PC', 'CD Projekt', 2015, 9.5, false, 'mature'),
  juego('Elden Ring', 'RPG', 'PlayStation', 'FromSoftware', 2022, 9.5, true, 'mature'),
  juego('Prototipo sin clasificar', 'Otro', 'PC', 'Otro', 2026, null, false, null),
]

await conectarDB()

let agregados = 0
for (const datos of juegos) {
  if (await Game.exists({ titulo: datos.titulo })) continue
  await Game.create(datos)
  agregados++
}

console.log(`Juegos agregados: ${agregados}. Ya existentes: ${juegos.length - agregados}`)
await mongoose.disconnect()
