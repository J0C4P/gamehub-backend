import mongoose from 'mongoose'
import { ESTADOS } from '../utils/estados.js'

const librarySchema = new mongoose.Schema(
  {
    profile: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true },
    game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true, index: true },
    estado: { type: String, enum: ESTADOS, default: 'quiero' },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => ({
        id: ret._id,
        estado: ret.estado,
        agregado: ret.createdAt,
        juego: ret.game,
      }),
    },
  },
)

librarySchema.index({ profile: 1, game: 1 }, { unique: true })

export default mongoose.model('Library', librarySchema)
