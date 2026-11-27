import mongoose from 'mongoose'
import { ESRB } from '../utils/esrb.js'

const gameSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    genero: { type: String, required: true, trim: true },
    plataforma: { type: String, required: true, trim: true },
    desarrollador: { type: String, default: '', trim: true },
    anioSalida: { type: Number, default: null },
    puntuacion: { type: Number, default: null, min: 0, max: 10 },
    imagen: { type: String, default: '' },
    descripcion: { type: String, default: '', trim: true },
    multiplayer: { type: Boolean, default: false },
    servidoresActivos: { type: Boolean, default: false },
    esrb: { type: String, enum: [...ESRB, null], default: null },
    externalId: { type: Number, unique: true, sparse: true },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, { _id, __v, createdAt, updatedAt, ...resto }) => ({ id: _id, ...resto }),
    },
  },
)

gameSchema.pre('validate', function () {
  if (!this.multiplayer) this.servidoresActivos = false
})

export default mongoose.model('Game', gameSchema)
